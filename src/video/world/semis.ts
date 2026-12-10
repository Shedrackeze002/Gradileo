/**
 * The 3D world of two semis meeting head on (a `world` element with scene 'semis'), drawn with
 * three.js in the video stage. Everything that moves comes from crash.ts: each truck's position
 * and speed, the force between the trucks and how far their fronts crush. The debris and dust are
 * thrown with gravity from the crash and are worked out ahead of time, so any frame can be drawn
 * on its own (the build may draw them in any order).
 *
 * One WebGL renderer draws every world element in turn and each element copies the picture into
 * its own canvas, then draws its parts (speed tags, force labels, graph, bars) over it in 2D.
 * Detailed truck models are loaded from video/assets/models/ when they are there (see
 * video/assets/README.md); without them the trucks are built from simple shapes.
 */
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { WorldCam, WorldEl, WorldShot, WorldTruck } from '../script.ts';
import { pairModel, type PairModel, type PairState } from './crash.ts';
import { MODELS, type ModelSpec } from './models.ts';

const PAPER = { ink: '#1C1A24', ink2: '#4A465A', page: 'rgba(245, 242, 234, 0.94)', brand: '#6D4AFF' };
const TONE: Record<string, string> = { adj: '#2F6FEB', opp: '#E0592A', good: '#0E9468', bad: '#D64545', brand: '#6D4AFF', theta: '#C27C0E', hyp: '#D23F86' };
const PAINT: Record<string, number> = { adj: 0x1d4fb8, opp: 0xc4441c, good: 0x1f7a52, bad: 0xa82a2a, brand: 0x5a3fd0, theta: 0xb57a12, hyp: 0xb0336f };
const SERIF = "'Fraunces Variable', Georgia, serif";
const SANS = "'Inter Variable', Inter, system-ui, sans-serif";
const LANE_Z = [-1.8, 1.8];
/** The front this many metres of a tractor crushes (squeezed into less as the crash goes on). */
const CRUSH_ZONE = 2.7;

// ---------- seeded randomness ----------
function mulberry(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- the shared renderer and the world around the road ----------
interface World {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  sun: THREE.DirectionalLight;
  sunDir: THREE.Vector3;
  arrows: THREE.Group[];
  brakeArrows: THREE.Group[];
  models: Map<string, THREE.Group | null>;
}
let world: World | null = null;
let loading: Promise<void> | null = null;

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, repeat?: [number, number]) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

function buildWorld(): World {
  const rnd = mulberry(20261206);
  const R = (a: number, b: number) => a + (b - a) * rnd();
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.42;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 3000);

  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 32), THREE.MathUtils.degToRad(35));
  const makeSky = () => {
    const sky = new Sky();
    sky.scale.setScalar(5000);
    const u = sky.material.uniforms;
    u.turbidity.value = 6;
    u.rayleigh.value = 1.6;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.85;
    u.sunPosition.value.copy(sunDir);
    return sky;
  };
  scene.add(makeSky());
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(makeSky());
  const envGround = new THREE.Mesh(new THREE.CircleGeometry(4000, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4a5a3a }));
  envGround.position.y = -1;
  envScene.add(envGround);
  scene.environment = pmrem.fromScene(envScene, 0.02).texture;
  scene.environmentIntensity = 0.7;
  scene.fog = new THREE.Fog(0xb4c6d6, 260, 1800);

  const sun = new THREE.DirectionalLight(0xfff1dd, 3.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x5a5040, 0.35));

  // textures
  const speckle = (g: CanvasRenderingContext2D, w: number, h: number, base: string, n: number, spread: number, size: number) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      const v = (rnd() - 0.5) * spread;
      const c = v > 0 ? 255 : 0;
      g.fillStyle = `rgba(${c},${c},${c},${Math.abs(v)})`;
      g.fillRect(rnd() * w, rnd() * h, size * rnd() + 1, size * rnd() + 1);
    }
  };
  const asphalt = canvasTex(1024, 1024, (g, w, h) => {
    speckle(g, w, h, '#3d3e40', 90000, 0.22, 2);
    for (let i = 0; i < 40; i++) {
      g.fillStyle = `rgba(0,0,0,${R(0.02, 0.07)})`;
      g.fillRect(0, R(0, h), w, R(10, 60));
    }
    for (let i = 0; i < 12; i++) {
      g.fillStyle = `rgba(20,20,22,${R(0.08, 0.2)})`;
      g.beginPath();
      g.ellipse(R(0, w), R(0, h), R(20, 90), R(10, 40), R(0, 3), 0, 7);
      g.fill();
    }
  }, [250, 1]);
  const grass = canvasTex(1024, 1024, (g, w, h) => {
    speckle(g, w, h, '#5c6a37', 160000, 0.28, 3);
    for (let i = 0; i < 160; i++) {
      g.fillStyle = `rgba(${R(70, 150)},${R(80, 125)},${R(30, 60)},${R(0.12, 0.3)})`;
      g.beginPath();
      g.ellipse(R(0, w), R(0, h), R(40, 220), R(30, 160), R(0, 3), 0, 7);
      g.fill();
    }
    for (let i = 0; i < 9000; i++) {
      g.strokeStyle = `rgba(${R(30, 90)},${R(60, 100)},${R(20, 40)},0.35)`;
      const x = R(0, w);
      const y = R(0, h);
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + R(-2, 2), y - R(3, 9));
      g.stroke();
    }
  }, [600, 600]);

  // the road: two lanes, a dashed centre line, shoulders and verges
  const ROAD_W = 7.4;
  const road = new THREE.Mesh(new THREE.PlaneGeometry(3000, ROAD_W).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.92 }));
  road.receiveShadow = true;
  scene.add(road);
  const shoulder = new THREE.MeshStandardMaterial({ color: 0x77736a, roughness: 1 });
  for (const z of [-ROAD_W / 2 - 1.2, ROAD_W / 2 + 1.2]) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(3000, 2.4).rotateX(-Math.PI / 2), shoulder);
    s.position.set(0, -0.01, z);
    s.receiveShadow = true;
    scene.add(s);
  }
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 }));
  ground.position.y = -0.03;
  ground.receiveShadow = true;
  scene.add(ground);
  const lineMat = (c: number) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const z of [-ROAD_W / 2 + 0.25, ROAD_W / 2 - 0.25]) {
    const l = new THREE.Mesh(new THREE.PlaneGeometry(3000, 0.15).rotateX(-Math.PI / 2), lineMat(0xf2f2ee));
    l.position.set(0, 0.002, z);
    l.receiveShadow = true;
    scene.add(l);
  }
  {
    const dash = new THREE.PlaneGeometry(3, 0.14).rotateX(-Math.PI / 2);
    const geos: THREE.BufferGeometry[] = [];
    for (let x = -1500; x < 1500; x += 12) geos.push(dash.clone().translate(x, 0.002, 0));
    const m = new THREE.Mesh(mergeGeometries(geos), lineMat(0xe8b923));
    m.receiveShadow = true;
    scene.add(m);
  }
  // roadside posts, poles, trees and hills
  {
    const posts: THREE.BufferGeometry[] = [];
    const tops: THREE.BufferGeometry[] = [];
    for (let x = -1500; x < 1500; x += 30)
      for (const z of [-ROAD_W / 2 - 2.6, ROAD_W / 2 + 2.6]) {
        posts.push(new THREE.BoxGeometry(0.1, 1.1, 0.1).translate(x, 0.55, z));
        tops.push(new THREE.BoxGeometry(0.11, 0.18, 0.11).translate(x, 0.95, z));
      }
    const pm = new THREE.Mesh(mergeGeometries(posts), new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.5 }));
    pm.castShadow = true;
    scene.add(pm, new THREE.Mesh(mergeGeometries(tops), new THREE.MeshStandardMaterial({ color: 0xffb000, emissive: 0x553300, roughness: 0.3 })));
    const wood = new THREE.MeshStandardMaterial({ color: 0x6b5440, roughness: 0.95 });
    const pg: THREE.BufferGeometry[] = [];
    for (let x = -1500 + 21; x < 1500; x += 48) {
      if (Math.abs(x) < 80) continue;
      pg.push(new THREE.CylinderGeometry(0.14, 0.18, 10, 8).translate(x, 5, 11));
      pg.push(new THREE.BoxGeometry(0.15, 0.15, 2.6).translate(x, 9.2, 11));
    }
    const poles = new THREE.Mesh(mergeGeometries(pg), wood);
    poles.castShadow = true;
    scene.add(poles);
    const N = 900;
    const fir = mergeGeometries([0, 1, 2].map((k) => new THREE.ConeGeometry(1 - k * 0.24, 0.55, 10).translate(0, -0.25 + k * 0.27, 0)));
    const crown = new THREE.IcosahedronGeometry(1, 2);
    {
      const p = crown.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const v = new THREE.Vector3().fromBufferAttribute(p, i);
        const n = 1 + 0.14 * Math.sin(v.x * 5.1) * Math.cos(v.y * 4.3 + v.z * 3.7);
        p.setXYZ(i, v.x * n, v.y * n * 0.85, v.z * n);
      }
      crown.computeVertexNormals();
    }
    const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
    const firs = new THREE.InstancedMesh(fir, leafMat, N);
    const crowns = new THREE.InstancedMesh(crown, leafMat, N);
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.12, 0.18, 1, 6), wood, N);
    const m = new THREE.Matrix4();
    const hide = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let k = 0; k < N; k++) {
      const x = R(-900, 900);
      const side = rnd() < 0.5 ? -1 : 1;
      const z = side * R(Math.abs(x) < 120 ? 55 : 18, 260);
      const h = R(6, 14);
      const w = h * R(0.28, 0.4);
      const broad = rnd() < 0.45;
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(R(-0.05, 0.05), R(0, 6.3), R(-0.05, 0.05)));
      const col = broad ? new THREE.Color().setHSL(R(0.2, 0.28), R(0.35, 0.5), R(0.2, 0.3)) : new THREE.Color().setHSL(R(0.28, 0.36), R(0.3, 0.45), R(0.12, 0.2));
      if (broad) {
        crowns.setMatrixAt(k, m.compose(new THREE.Vector3(x, h * 0.6, z), q, new THREE.Vector3(w * 1.6, h * 0.45, w * 1.6)));
        firs.setMatrixAt(k, hide);
      } else {
        firs.setMatrixAt(k, m.compose(new THREE.Vector3(x, h * 0.55, z), q, new THREE.Vector3(w, h * 0.95, w)));
        crowns.setMatrixAt(k, hide);
      }
      firs.setColorAt(k, col);
      crowns.setColorAt(k, col);
      trunks.setMatrixAt(k, m.compose(new THREE.Vector3(x, h * 0.15, z), new THREE.Quaternion(), new THREE.Vector3(1, h * 0.3, 1)));
    }
    firs.castShadow = crowns.castShadow = trunks.castShadow = true;
    scene.add(firs, crowns, trunks);
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x5d6f5a, roughness: 1, flatShading: true });
    for (let i = 0; i < 30; i++) {
      const h = new THREE.Mesh(new THREE.SphereGeometry(R(150, 380), 16, 8), hillMat);
      h.scale.y = R(0.18, 0.4);
      const a = R(0, Math.PI * 2);
      h.position.set(Math.cos(a) * R(800, 1300), -10, Math.sin(a) * R(800, 1300));
      scene.add(h);
    }
  }

  const arrow = (color: number) => {
    const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35, roughness: 0.4 });
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 20).rotateZ(-Math.PI / 2).translate(0.5, 0, 0), mat);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 24).rotateZ(-Math.PI / 2), mat);
    shaft.castShadow = head.castShadow = true;
    g.add(shaft, head);
    g.userData = { shaft, head };
    g.visible = false;
    scene.add(g);
    return g;
  };
  return {
    renderer,
    scene,
    camera,
    sun,
    sunDir,
    arrows: [0, 1, 2, 3].map(() => arrow(0xffffff)),
    brakeArrows: [0, 1, 2, 3].map(() => arrow(0xd64545)),
    models: new Map(),
  };
}

function setArrow(a: THREE.Group, x: number, y: number, z: number, dir: number, len: number, color?: string) {
  a.visible = len > 0.05;
  const L = Math.max(0.05, len);
  (a.userData.shaft as THREE.Mesh).scale.x = Math.max(0.01, L - 0.9);
  (a.userData.head as THREE.Mesh).position.x = Math.max(0.45, L - 0.45);
  a.scale.x = dir;
  a.position.set(x, y, z);
  if (color) for (const m of [a.userData.shaft, a.userData.head] as THREE.Mesh[]) {
    const mat = m.material as THREE.MeshStandardMaterial;
    mat.color.set(color);
    mat.emissive.set(color);
  }
}

// ---------- a truck ----------
interface Truck {
  spec: WorldTruck;
  group: THREE.Group;
  tractor: THREE.Group;
  deformables: THREE.Mesh[];
  front: THREE.Object3D[];
  wheels: THREE.Object3D[];
  lamps: THREE.MeshStandardMaterial[];
}

const trailerTex = (name: string, color: string, sub: string) =>
  canvasTex(2048, 512, (g, w, h) => {
    const rnd = mulberry(name.length * 7 + 3);
    g.fillStyle = '#eef0f2';
    g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 24) {
      g.fillStyle = 'rgba(0,0,0,0.07)';
      g.fillRect(x, 0, 3, h);
      g.fillStyle = 'rgba(255,255,255,0.6)';
      g.fillRect(x + 3, 0, 2, h);
    }
    for (let i = 0; i < 30; i++) {
      g.fillStyle = `rgba(90,80,60,${0.01 + rnd() * 0.03})`;
      g.fillRect(rnd() * w, h * 0.6, 40 + rnd() * 260, h * 0.4);
    }
    g.fillStyle = color;
    g.fillRect(0, h - 60, w, 26);
    g.font = `600 150px ${SERIF}`;
    g.textBaseline = 'middle';
    g.fillText(name, 120, h * 0.45);
    g.font = `600 46px ${SANS}`;
    g.fillStyle = PAPER.ink2;
    g.fillText(sub, 130, h * 0.72);
  });

/** A semi built from simple shapes, in its own frame: +x forward, front bumper at x = 0. */
function simpleTractor(tr: WorldTruck, t: Truck) {
  const paint = new THREE.MeshPhysicalMaterial({ color: PAINT[tr.tone] ?? 0x1d4fb8, metalness: 0.15, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.06 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.12 });
  const alu = new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: 0.9, roughness: 0.3 });
  const black = new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: 0.7 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0c1218, metalness: 0.2, roughness: 0.05, clearcoat: 1 });
  const lamp = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 2.2, roughness: 0.1 });
  const grilleTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#111';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#d9dde3';
    for (let y = 6; y < h; y += 18) g.fillRect(0, y, w, 7);
  });
  const grille = new THREE.MeshStandardMaterial({ map: grilleTex, metalness: 0.8, roughness: 0.25 });
  t.lamps.push(lamp);
  const part = (geo: THREE.BufferGeometry, mat: THREE.Material, deform = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = m.receiveShadow = true;
    t.tractor.add(m);
    if (deform) {
      m.userData.orig = (geo.attributes.position.array as Float32Array).slice();
      t.deformables.push(m);
    }
    return m;
  };
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, seg = 1) =>
    new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0, seg, Math.max(1, seg >> 2), Math.max(1, seg >> 2)).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const rbox = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, r = 0.12) => new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 4, r).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const hood = rbox(-2.5, -0.25, 0.85, 1.9, -1.05, 1.05, 0.22);
  {
    const p = hood.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 1.3) p.setY(i, p.getY(i) - Math.max(0, (p.getX(i) + 1.6) / 1.35) * 0.22);
    hood.computeVertexNormals();
  }
  part(hood, paint);
  part(box(-0.32, 0, 0.42, 0.82, -1.28, 1.28, 12), chrome);
  part(box(-0.3, -0.22, 0.9, 1.62, -0.62, 0.62, 10), grille);
  for (const z of [-0.88, 0.88]) part(box(-0.4, -0.2, 1.0, 1.2, z - 0.16, z + 0.16, 4), lamp);
  for (const s of [-1, 1]) part(rbox(-2.1, -0.55, 0.78, 1.38, s > 0 ? 0.98 : -1.3, s > 0 ? 1.3 : -0.98, 0.1), paint);
  {
    const cab = rbox(-4.7, -2.45, 1.15, 3.35, -1.25, 1.25, 0.18);
    const p = cab.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 2.2 && p.getX(i) > -3.2) p.setX(i, p.getX(i) - (p.getY(i) - 2.2) * 0.33);
    cab.computeVertexNormals();
    part(cab, paint);
  }
  part(box(-2.75, -2.35, 3.2, 3.32, -1.2, 1.2, 4), paint);
  part(rbox(-6.5, -4.6, 1.15, 3.95, -1.25, 1.25, 0.16), paint, false);
  part(rbox(-4.6, -2.9, 3.3, 3.95, -1.2, 1.2, 0.2), paint, false);
  part(new THREE.BoxGeometry(0.06, 0.95, 2.2, 1, 4, 4).rotateZ(Math.atan(0.33)).translate(-2.62, 2.72, 0), glass);
  part(box(-2.48, -2.42, 2.2, 2.28, -1.15, 1.15, 4), chrome);
  for (const s of [-1, 1]) part(box(-4.2, -2.75, 2.2, 3.05, s * 1.255 - 0.01, s * 1.255 + 0.01, 4), glass);
  for (const s of [-1, 1]) {
    part(box(-2.42, -2.3, 2.5, 3.0, s * 1.3, s * 1.5, 2), black);
    part(box(-2.4, -2.3, 2.3, 2.5, s * 1.4, s * 1.42, 1), chrome);
  }
  part(box(-8.8, -0.35, 0.62, 0.95, -0.5, 0.5, 14), black);
  for (const s of [-1, 1]) {
    part(new THREE.CylinderGeometry(0.34, 0.34, 1.5, 20, 1).rotateZ(Math.PI / 2).translate(-3.8, 0.78, s * 1.0), chrome, false);
    part(new THREE.CylinderGeometry(0.1, 0.1, 3.3, 14).translate(-4.68, 2.55, s * 1.33), chrome, false);
    part(box(-8.9, -8.85, 0.25, 1.0, s * 0.75, s * 1.3), black, false);
  }
  part(box(-8.2, -6.6, 0.95, 1.08, -1.05, 1.05, 2), black, false);
  const wheelOf = (x: number, z: number, parent: THREE.Object3D, rim: THREE.Material, front = false) => {
    const w = simpleWheel(rim, black, chrome);
    w.position.set(x, 0.52, z);
    parent.add(w);
    t.wheels.push(w);
    if (front) t.front.push(w);
  };
  wheelOf(-1.3, -1.12, t.tractor, chrome, true);
  wheelOf(-1.3, 1.12, t.tractor, chrome, true);
  for (const x of [-6.7, -8.0]) for (const z of [-1.12, -0.8, 0.8, 1.12]) wheelOf(x, z, t.tractor, alu);
}

const tyreGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.3, 28).rotateX(Math.PI / 2);
const hubGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.31, 20).rotateX(Math.PI / 2);
const lugGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.34, 6).rotateX(Math.PI / 2);
const rubber = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.85 });
function simpleWheel(rim: THREE.Material, black: THREE.Material, chrome: THREE.Material) {
  const w = new THREE.Group();
  const t = new THREE.Mesh(tyreGeo, rubber);
  const h = new THREE.Mesh(hubGeo, rim);
  t.castShadow = h.castShadow = true;
  w.add(t, h);
  for (let j = 0; j < 10; j++) {
    const a = (j / 10) * Math.PI * 2;
    const l = new THREE.Mesh(lugGeo, chrome);
    l.position.set(Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0);
    w.add(l);
  }
  const v = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.335), black);
  v.position.set(0.24, 0, 0);
  w.add(v);
  return w;
}

/** A 53 ft dry van behind the tractor (front at x = -6.8). */
function trailer(tr: WorldTruck, t: Truck) {
  const tone = TONE[tr.tone] ?? TONE.adj;
  const black = new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: 0.7 });
  const alu = new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: 0.9, roughness: 0.3 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.12 });
  const g = new THREE.Group();
  const side = new THREE.MeshStandardMaterial({ map: trailerTex(tr.label.toUpperCase(), tone, tr.trailer ?? `${(tr.mass).toLocaleString('en-US')} kg`), roughness: 0.45, metalness: 0.15 });
  const plain = new THREE.MeshStandardMaterial({ color: 0xe6e8ea, roughness: 0.45, metalness: 0.15 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(16.1, 2.85, 2.6), [plain, plain, plain, plain, side, side]);
  body.position.set(-14.9, 2.7, 0);
  body.castShadow = body.receiveShadow = true;
  g.add(body);
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    g.add(m);
  };
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  add(box(-22.9, -6.9, 1.12, 1.28, -1.2, 1.2), black);
  for (const s of [-1, 1]) add(box(-9.4, -9.25, 0, 1.15, s * 0.95 - 0.07, s * 0.95 + 0.07), alu);
  add(box(-23.0, -22.85, 0.45, 0.62, -1.2, 1.2), alu);
  for (const z of [-1.1, 1.1]) add(box(-23.0, -22.95, 1.4, 1.6, z - 0.12, z + 0.12), new THREE.MeshStandardMaterial({ color: 0xaa0000, emissive: 0x550000 }));
  for (const x of [-20.6, -21.9])
    for (const z of [-1.12, -0.8, 0.8, 1.12]) {
      const w = simpleWheel(alu, black, chrome);
      w.position.set(x, 0.52, z);
      g.add(w);
      t.wheels.push(w);
    }
  t.group.add(g);
}

/**
 * Turns, scales and moves a loaded model into the truck's frame (+x forward, front bumper at
 * x = 0, wheels on y = 0, middle on z = 0).
 */
function placeModel(scene: THREE.Object3D, spec: ModelSpec) {
  const turn = new THREE.Group();
  turn.add(scene);
  turn.rotation.y = spec.yaw;
  turn.scale.setScalar(spec.scale);
  const root = new THREE.Group();
  root.add(turn);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  turn.position.set(-box.max.x, -box.min.y, -(box.min.z + box.max.z) / 2);
  root.updateMatrixWorld(true);
  return root;
}

/** A wheel part: low, short and round enough (in metres, in the truck's frame). */
function isWheel(b: THREE.Box3) {
  const h = b.max.y - b.min.y;
  const cy = (b.min.y + b.max.y) / 2;
  return h > 0.27 && h < 1.15 && cy > 0.35 && cy < 0.7 && b.min.y < 0.45 && b.max.x - b.min.x < 1.15;
}

/** A detailed tractor from a model file, set in the truck's frame and painted in its tone. */
function modelTractor(src: THREE.Group, spec: ModelSpec, tr: WorldTruck, t: Truck) {
  src.updateMatrixWorld(true);
  src.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const names = (Array.isArray(m.material) ? m.material : [m.material]).map((x) => x.name);
    if (spec.hide?.some((h) => h.test(m.name) || names.some((n) => h.test(n)))) return;
    const geo = m.geometry.clone().applyMatrix4(m.matrixWorld);
    const mats = (Array.isArray(m.material) ? m.material : [m.material]).map((mat) => {
      const c = mat.clone() as THREE.MeshStandardMaterial;
      if (spec.paint?.some((p) => p.test(mat.name))) {
        c.color.set(PAINT[tr.tone] ?? 0x1d4fb8);
        c.map = null;
      }
      if (spec.lamps?.some((p) => p.test(mat.name))) {
        c.emissive = new THREE.Color(0xfff3d6);
        c.emissiveIntensity = 2;
        t.lamps.push(c);
      }
      return c;
    });
    const mesh = new THREE.Mesh(geo, mats.length === 1 ? mats[0] : mats);
    mesh.castShadow = mesh.receiveShadow = true;
    geo.computeBoundingBox();
    const b = geo.boundingBox!;
    if (spec.spin && isWheel(b)) {
      // a wheel part rolls about its own axle, so it hangs from a pivot at its middle
      const mid = b.getCenter(new THREE.Vector3());
      geo.translate(-mid.x, -mid.y, -mid.z);
      const pivot = new THREE.Group();
      pivot.position.copy(mid);
      pivot.userData.x = mid.x;
      pivot.add(mesh);
      t.tractor.add(pivot);
      t.wheels.push(pivot);
      if (mid.x > -CRUSH_ZONE) t.front.push(pivot);
      return;
    }
    mesh.userData.orig = (geo.attributes.position.array as Float32Array).slice();
    t.tractor.add(mesh);
    t.deformables.push(mesh);
  });
}

function makeTruck(w: World, tr: WorldTruck): Truck {
  const group = new THREE.Group();
  const tractor = new THREE.Group();
  group.add(tractor);
  const t: Truck = { spec: tr, group, tractor, deformables: [], front: [], wheels: [], lamps: [] };
  const spec = MODELS[tr.model];
  const src = w.models.get(tr.model);
  if (src && spec) modelTractor(src, spec, tr, t);
  else simpleTractor(tr, t);
  trailer(tr, t);
  w.scene.add(group);
  return t;
}

/** Squeeze the front CRUSH_ZONE metres of a tractor into CRUSH_ZONE − c, buckling the panels. */
function deform(t: Truck, c: number, seed: number) {
  if (t.tractor.userData.crush === c) return;
  t.tractor.userData.crush = c;
  for (const m of t.deformables) {
    const p = m.geometry.attributes.position as THREE.BufferAttribute;
    const o = m.userData.orig as Float32Array;
    let touched = false;
    for (let i = 0; i < p.count; i++) {
      let x = o[3 * i];
      let y = o[3 * i + 1];
      let z = o[3 * i + 2];
      if (x > -CRUSH_ZONE && c > 0) {
        const u = (x + CRUSH_ZONE) / CRUSH_ZONE;
        const bump = Math.sin(u * Math.PI);
        const n = Math.sin(x * 7.1 + seed) * Math.cos(z * 5.3 + y * 3.7 + seed) + 0.6 * Math.sin(y * 9.7 - x * 4.3 + seed * 2);
        x = -CRUSH_ZONE + u * (CRUSH_ZONE - c) + n * c * 0.05;
        y = y + (y > 1.3 ? 0.28 : -0.05) * c * bump + n * c * 0.06;
        z = z * (1 + 0.1 * c * bump) + n * c * 0.05;
        touched = true;
      }
      p.setXYZ(i, x, y, z);
    }
    if (touched || m.userData.wasTouched) {
      p.needsUpdate = true;
      m.geometry.computeVertexNormals();
    }
    m.userData.wasTouched = touched;
  }
  const squeeze = (x: number) => (x > -CRUSH_ZONE ? -CRUSH_ZONE + ((x + CRUSH_ZONE) / CRUSH_ZONE) * (CRUSH_ZONE - c) : x);
  for (const f of t.front) {
    f.position.x = squeeze(f.userData.x ?? -1.3);
    f.rotation.y = (f.position.z > 0 ? 1 : -1) * c * 0.12;
  }
  for (const l of t.lamps) l.emissiveIntensity = c > 0.25 ? 0 : 2.2;
}

// ---------- debris and dust, worked out ahead for each pair ----------
interface Flying {
  meshes: THREE.Mesh[];
  puffs: THREE.Sprite[];
  /** Positions (x, y, z) every STEP seconds after contact, for each piece; spins likewise. */
  path: Float32Array[];
  born: number[];
  puff: Array<{ born: number; p0: THREE.Vector3; v: THREE.Vector3; life: number }>;
}
const STEP = 0.002;
const SPAN = 8;

function makeFlying(w: World, lane: number, seed: number, paints: THREE.Material[]): Flying {
  const rnd = mulberry(seed);
  const R = (a: number, b: number) => a + (b - a) * rnd();
  const z0 = LANE_Z[lane];
  const mats = [
    new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.7 }),
    new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.15 }),
    new THREE.MeshPhysicalMaterial({ color: 0xcfe8f0, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.7 }),
    ...paints,
  ];
  const f: Flying = { meshes: [], puffs: [], path: [], born: [], puff: [] };
  const steps = Math.round(SPAN / STEP);
  for (let i = 0; i < 260; i++) {
    const r = rnd();
    const kind = r < 0.45 ? 0 : r < 0.6 ? 1 : r < 0.85 ? 2 : r < 0.93 ? 3 : 3 + (paints.length > 1 ? 1 : 0);
    const s = kind === 2 ? R(0.02, 0.09) : R(0.04, 0.22);
    const m = new THREE.Mesh(new THREE.BoxGeometry(s, s * R(0.15, 0.6), s * R(0.5, 1.4)), mats[Math.min(kind, mats.length - 1)]);
    m.castShadow = true;
    m.visible = false;
    w.scene.add(m);
    f.meshes.push(m);
    const born = R(0.004, 0.085);
    f.born.push(born);
    const p = new THREE.Vector3(R(-0.6, 0.6), R(0.6, 2.2), z0 + R(-1.1, 1.1));
    const v = new THREE.Vector3(R(-6, 6), R(1.5, 10), (rnd() < 0.5 ? -1 : 1) * R(3, 16));
    const spin = new THREE.Vector3(R(-30, 30), R(-30, 30), R(-30, 30));
    const rot = new THREE.Vector3();
    const path = new Float32Array(steps * 6);
    let rest = false;
    for (let k = 0; k < steps; k++) {
      const t = k * STEP;
      if (t > born && !rest) {
        v.y -= 9.81 * STEP;
        p.addScaledVector(v, STEP);
        rot.addScaledVector(spin, STEP);
        if (p.y < 0.03) {
          p.y = 0.03;
          v.y *= -0.3;
          v.x *= 0.6;
          v.z *= 0.6;
          spin.multiplyScalar(0.6);
          if (Math.abs(v.y) < 0.4) {
            v.y = 0;
            if (v.length() < 0.3) rest = true;
          }
        }
      }
      path.set([p.x, p.y, p.z, rot.x, rot.y, rot.z], k * 6);
    }
    f.path.push(path);
  }
  const puffTex = canvasTex(128, 128, (g, w2, h) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,255,255,0.9)');
    r.addColorStop(0.5, 'rgba(255,255,255,0.35)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, w2, h);
  });
  for (let i = 0; i < 70; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: new THREE.Color().setHSL(0.09, 0.12, R(0.72, 0.88)), transparent: true, depthWrite: false, opacity: 0 }));
    s.visible = false;
    w.scene.add(s);
    f.puffs.push(s);
    f.puff.push({ born: R(0.01, 0.12), p0: new THREE.Vector3(R(-0.8, 0.8), R(0.8, 2.4), z0 + R(-1.2, 1.2)), v: new THREE.Vector3(R(-3, 3), R(0.5, 3), R(-5, 5)), life: R(2.5, 5) });
  }
  return f;
}

function placeFlying(f: Flying, t: number, x0: number) {
  const k = Math.max(0, Math.min(f.path[0].length / 6 - 1, Math.round(t / STEP)));
  f.meshes.forEach((m, i) => {
    m.visible = t > f.born[i];
    if (!m.visible) return;
    const p = f.path[i];
    m.position.set(p[k * 6] + x0, p[k * 6 + 1], p[k * 6 + 2]);
    m.rotation.set(p[k * 6 + 3], p[k * 6 + 4], p[k * 6 + 5]);
  });
  f.puffs.forEach((s, i) => {
    const q = f.puff[i];
    const a = t - q.born;
    s.visible = a > 0;
    if (a <= 0) return;
    const k2 = 1 - Math.exp(-a * 1.2);
    s.position.set(q.p0.x + x0 + q.v.x * k2, q.p0.y + q.v.y * k2, q.p0.z + q.v.z * k2);
    s.scale.setScalar(1 + 7 * (1 - Math.exp(-a * 0.9)));
    (s.material as THREE.SpriteMaterial).opacity = Math.max(0, 0.32 * Math.min(1, a * 12) * (1 - a / q.life));
  });
}

// ---------- one element's setup: its trucks, pairs and flying pieces ----------
interface Setup {
  trucks: Truck[];
  pairs: Array<{ a: Truck; b: Truck; model: PairModel; lane: number; flying: Flying }>;
}
const setups = new Map<string, Setup>();

function setupOf(w: World, el: WorldEl): Setup {
  const key = JSON.stringify([el.trucks, el.squeeze]);
  let s = setups.get(key);
  if (s) return s;
  const trucks = el.trucks.map((tr) => makeTruck(w, tr));
  const lanes = [...new Set(el.trucks.map((t) => t.lane ?? 0))];
  const pairs = lanes.map((lane) => {
    const [a, b] = trucks.filter((t) => (t.spec.lane ?? 0) === lane);
    b.group.rotation.y = Math.PI;
    a.group.position.z = b.group.position.z = LANE_Z[lane];
    const paints = [a, b].map((t) => (t.deformables.find((m) => !Array.isArray(m.material))?.material as THREE.Material) ?? new THREE.MeshStandardMaterial());
    return { a, b, model: pairModel(a.spec, b.spec, el.squeeze), lane, flying: makeFlying(w, lane, 77 + lane * 13, paints) };
  });
  s = { trucks, pairs };
  setups.set(key, s);
  return s;
}

// ---------- time and camera within a clip ----------
const ease = (x: number) => x * x * (3 - 2 * x);
function shotAt(shots: WorldShot[], seconds: number): { shot: WorldShot; k: number; model: number; speed: number } {
  let model = 0;
  let left = Math.max(0, seconds);
  for (let i = 0; i < shots.length; i++) {
    const s = shots[i];
    const a = s.speed ?? 1;
    const b = s.speedTo ?? a;
    const last = i === shots.length - 1;
    if (left <= s.dur || last) {
      const tau = Math.min(left, s.dur);
      model += a * tau + ((b - a) * tau * tau) / (2 * s.dur);
      return { shot: s, k: tau / s.dur, model, speed: a + ((b - a) * tau) / s.dur };
    }
    model += (s.dur * (a + b)) / 2;
    left -= s.dur;
  }
  throw new Error('A clip needs shots.');
}

function camAt(shot: WorldShot, k: number, followX: number) {
  const e = ease(k);
  const to: WorldCam = shot.camTo ?? shot.cam;
  const mix = (a: number[], b: number[]) => a.map((v, i) => v + (b[i] - v) * e) as [number, number, number];
  const at = mix(shot.cam.at, to.at);
  const look = mix(shot.cam.look, to.look);
  at[0] += followX;
  look[0] += followX;
  return { at, look, fov: (shot.cam.fov ?? 40) + ((to.fov ?? shot.cam.fov ?? 40) - (shot.cam.fov ?? 40)) * e };
}

// ---------- drawing ----------
export interface WorldParts {
  [part: string]: number;
}

/** Loads the truck models, if they are there. */
export function prepareWorld(): Promise<void> {
  loading ??= (async () => {
    world = buildWorld();
    const loader = new GLTFLoader();
    for (const [name, spec] of Object.entries(MODELS)) {
      try {
        const res = await fetch(spec.url, { method: 'HEAD' });
        if (!res.ok) throw new Error(`${spec.url}: ${res.status}`);
        const g = await loader.loadAsync(spec.url);
        world.models.set(name, placeModel(g.scene, spec));
      } catch {
        world.models.set(name, null);
      }
    }
  })();
  return loading;
}

interface Frame {
  t: number;
  speed: number;
  /** The slowest pace of the clip (above 0): what its slow motion is called. */
  slowest: number;
  states: PairState[];
}

function pose(s: Setup, t: number) {
  const states: PairState[] = [];
  for (const pr of s.pairs) {
    const st = pr.model.at(t);
    states.push(st);
    pr.a.group.position.x = st.a.x;
    pr.b.group.position.x = st.b.x;
    deform(pr.a, st.a.crush, 1.3 + pr.lane);
    deform(pr.b, st.b.crush, 4.1 + pr.lane);
    // The rigs nod forward as they are stopped, then settle.
    const s0 = t;
    const nod = s0 > 0 ? 0.025 * Math.sin(Math.min(1, s0 / 0.12) * Math.PI) * Math.exp(-Math.max(0, s0 - 0.12) * 3) + (s0 > 0.12 ? 0.006 * Math.sin((s0 - 0.12) * 14) * Math.exp(-(s0 - 0.12) * 2.5) : 0) : 0;
    pr.a.tractor.rotation.z = -nod;
    pr.b.tractor.rotation.z = -nod;
    for (const [tr, x] of [[pr.a, st.a.x], [pr.b, -st.b.x]] as const) for (const wh of tr.wheels) wh.rotation.z = -x / 0.52;
    placeFlying(pr.flying, t, (st.a.x - st.a.crush + st.b.x + st.b.crush) / 2);
  }
  // only this element's trucks show
  for (const other of setups.values()) {
    const on = other === s;
    for (const tr of other.trucks) tr.group.visible = on;
    for (const pr of other.pairs) {
      if (!on) for (const m of [...pr.flying.meshes, ...pr.flying.puffs]) m.visible = false;
      else if (t <= 0) for (const m of [...pr.flying.meshes, ...pr.flying.puffs]) m.visible = false;
    }
  }
  return states;
}

function render3d(w: World, s: Setup, shots: WorldShot[], seconds: number, from: number, parts: WorldParts): Frame {
  const at = shotAt(shots, seconds);
  const t = from + at.model;
  const states = pose(s, t);
  const followed = at.shot.follow ? s.trucks.find((tr) => tr.spec.id === at.shot.follow) : undefined;
  const followX = followed ? followed.group.position.x - (followed.group.rotation.y ? -1 : 1) * 0 : 0;
  const cam = camAt(at.shot, at.k, followX);
  w.camera.position.set(...cam.at);
  w.camera.lookAt(new THREE.Vector3(...cam.look));
  w.camera.fov = cam.fov;
  w.camera.updateProjectionMatrix();
  // The sun's shadow box follows what the camera looks at.
  const focus = new THREE.Vector3(cam.look[0], 0, cam.look[2]);
  const wide = Math.min(220, Math.max(45, new THREE.Vector3(...cam.at).distanceTo(focus) * 1.3));
  const sc = w.sun.shadow.camera;
  sc.left = sc.bottom = -wide;
  sc.right = sc.top = wide;
  sc.near = 1;
  sc.far = 600;
  sc.updateProjectionMatrix();
  w.sun.position.copy(focus).addScaledVector(w.sunDir, 250);
  w.sun.target.position.copy(focus);
  w.sun.target.updateMatrixWorld();
  // force arrows over the point of contact, and braking forces
  const forces = parts.forces ?? 0;
  s.pairs.forEach((pr, i) => {
    const st = states[i];
    const mid = (st.a.x - st.a.crush + st.b.x + st.b.crush) / 2;
    const max = Math.max(...s.pairs.map((p) => p.model.peak));
    const len = forces > 0 ? (st.force / max) * 6.5 : 0;
    setArrow(w.arrows[i * 2], mid + 0.35, 5.6, LANE_Z[pr.lane], 1, len, TONE[pr.b.spec.tone]);
    setArrow(w.arrows[i * 2 + 1], mid - 0.35, 5.6, LANE_Z[pr.lane], -1, len, TONE[pr.a.spec.tone]);
    const ba = st.a.brake > 0 && forces > 0;
    setArrow(w.brakeArrows[i * 2], st.a.x - 1.5, 4.4, LANE_Z[pr.lane], -1, ba ? 3.5 : 0);
    const bb = st.b.brake > 0 && forces > 0;
    setArrow(w.brakeArrows[i * 2 + 1], st.b.x + 1.5, 4.4, LANE_Z[pr.lane], 1, bb ? 3.5 : 0);
  });
  for (let i = s.pairs.length * 2; i < 4; i++) {
    w.arrows[i].visible = false;
    w.brakeArrows[i].visible = false;
  }
  w.renderer.render(w.scene, w.camera);
  const slowest = Math.min(...shots.flatMap((sh) => [sh.speed ?? 1, sh.speedTo ?? sh.speed ?? 1]).filter((v) => v > 0));
  return { t, speed: at.speed, slowest, states };
}

/** Draws the element's world at `seconds` into `clip` (or its poster) onto the canvas, with its parts. */
export function drawWorld(canvas: HTMLCanvasElement, el: WorldEl, clip: string, seconds: number, parts: WorldParts) {
  if (!world) throw new Error('The 3D world is not loaded yet (prepareWorld).');
  const w = world;
  const W = canvas.width;
  const H = canvas.height;
  const size = w.renderer.getSize(new THREE.Vector2());
  if (size.x !== W || size.y !== H) w.renderer.setSize(W, H, false);
  w.camera.aspect = W / H;
  const s = setupOf(w, el);
  const c = el.clips[clip];
  const g = canvas.getContext('2d')!;
  // Motion blur (a half-frame shutter) where the trucks move fast on screen.
  const at = shotAt(c.phases, seconds);
  const moving = at.speed > 0.3 && s.pairs.some((p) => Math.abs(p.model.at(c.from + at.model).a.v) > 3 || Math.abs(p.model.at(c.from + at.model).b.v) > 3);
  const n = moving ? 4 : 1;
  let frame: Frame | null = null;
  for (let k = 0; k < n; k++) {
    const sec = n === 1 ? seconds : Math.max(0, seconds - (0.5 / 30) * (1 - k / (n - 1)));
    frame = render3d(w, s, c.phases, sec, c.from, parts);
    g.globalAlpha = 1 / (k + 1);
    g.drawImage(w.renderer.domElement, 0, 0);
  }
  g.globalAlpha = 1;
  overlays(g, W, H, w, s, el, frame!, parts);
}

// ---------- 2D parts over the picture ----------
function card(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, op: number) {
  g.save();
  g.globalAlpha = op;
  g.shadowColor = 'rgba(0,0,0,0.25)';
  g.shadowBlur = 24;
  g.shadowOffsetY = 6;
  g.fillStyle = PAPER.page;
  g.beginPath();
  g.roundRect(x, y, w, h, 18);
  g.fill();
  g.restore();
}

const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
const signed = (v: number, d = 1) => `${v < -1e-9 ? '−' : v > 1e-9 ? '+' : ''}${Math.abs(v).toFixed(d)}`;

function project(w: World, x: number, y: number, z: number, W: number, H: number) {
  const v = new THREE.Vector3(x, y, z).project(w.camera);
  return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, front: v.z < 1 };
}

/** Tags placed so far in this frame, so a new one moves up clear of them. */
let placed: Array<{ x0: number; x1: number; y0: number; y1: number }> = [];

function tag(g: CanvasRenderingContext2D, x: number, y0: number, text: string, color: string, op: number, size: number) {
  g.save();
  g.font = `700 ${size}px ${SANS}`;
  const half = g.measureText(text).width / 2 + size * 0.45;
  let y = y0;
  for (let k = 0; k < 8; k++) {
    const hit = placed.find((r) => x - half < r.x1 && x + half > r.x0 && y - size * 1.45 < r.y1 && y > r.y0);
    if (!hit) break;
    y = hit.y0 - size * 0.25;
  }
  placed.push({ x0: x - half, x1: x + half, y0: y - size * 1.45, y1: y });
  g.globalAlpha = op;
  g.font = `700 ${size}px ${SANS}`;
  const tw = g.measureText(text).width;
  const pad = size * 0.45;
  g.fillStyle = PAPER.page;
  g.beginPath();
  g.roundRect(x - tw / 2 - pad, y - size * 1.45, tw + pad * 2, size * 1.45, size * 0.35);
  g.fill();
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.fillText(text, x, y - size * 0.42);
  g.restore();
}

function overlays(g: CanvasRenderingContext2D, W: number, H: number, w: World, s: Setup, el: WorldEl, f: Frame, parts: WorldParts) {
  placed = [];
  const u = (W / 1704) * 1.35; // overlay scale: about 1.35 at full width
  const pad = 28 * u;
  // the pace of time
  if (f.speed > 0 && f.speed < 0.2) {
    const label = `${Math.round(1 / f.slowest)}× slower`;
    card(g, W - pad - 250 * u, pad, 250 * u, 64 * u, 1);
    g.font = `700 ${34 * u}px ${SERIF}`;
    g.fillStyle = PAPER.brand;
    g.textAlign = 'center';
    g.fillText(label, W - pad - 125 * u, pad + 44 * u);
    g.textAlign = 'left';
  }
  // the clock, from first contact
  const clock = parts.clock ?? 0;
  if (clock > 0) {
    const t = f.t;
    const text = Math.abs(t) >= 0.995 ? `t = ${signed(t, 1)} s` : `t = ${signed(t * 1000, 0)} ms`;
    card(g, pad, pad, 300 * u, 64 * u, clock);
    g.save();
    g.globalAlpha = clock;
    g.font = `600 ${32 * u}px ${SANS}`;
    g.fillStyle = PAPER.ink;
    g.fillText(text, pad + 22 * u, pad + 43 * u);
    g.restore();
  }
  // speed tags over the trucks
  const vel = parts.velocity ?? 0;
  if (vel > 0)
    s.pairs.forEach((pr, i) => {
      const st = f.states[i];
      for (const [tr, ts, x] of [
        [pr.a, st.a, st.a.x - 5.6],
        [pr.b, st.b, st.b.x + 5.6],
      ] as const) {
        const p = project(w, x, 4.15, LANE_Z[pr.lane], W, H);
        if (!p.front || p.x < -200 || p.x > W + 200) continue;
        tag(g, p.x, p.y, `${tr.spec.label}  ${signed(ts.v)} m/s`, TONE[tr.spec.tone], vel, 26 * u);
      }
    });
  // force labels over the arrows
  const forces = parts.forces ?? 0;
  if (forces > 0)
    s.pairs.forEach((pr, i) => {
      const st = f.states[i];
      if (st.force < pr.model.peak * 0.06) return;
      const mid = (st.a.x - st.a.crush + st.b.x + st.b.crush) / 2;
      const mn = `${(st.force / 1e6).toFixed(1)} MN`;
      const ab = project(w, mid + 2.4, 6.5, LANE_Z[pr.lane], W, H);
      const ba = project(w, mid - 2.4, 6.5, LANE_Z[pr.lane], W, H);
      if (pr.a.spec.label === pr.b.spec.label) {
        const c = project(w, mid, 6.6, LANE_Z[pr.lane], W, H);
        tag(g, c.x, c.y, `${pr.a.spec.label}: ${mn} each way`, TONE[pr.a.spec.tone], forces, 24 * u);
        return;
      }
      const sideBy = Math.abs(ab.x - ba.x) < 260 * u;
      tag(g, ab.x + (sideBy ? 120 * u : 0), ab.y, `${pr.a.spec.label.replace('Truck ', '')} on ${pr.b.spec.label.replace('Truck ', '')}  ${mn}`, TONE[pr.b.spec.tone], forces, 24 * u);
      tag(g, ba.x - (sideBy ? 120 * u : 0), ba.y + (sideBy ? 48 * u : 0), `${pr.b.spec.label.replace('Truck ', '')} on ${pr.a.spec.label.replace('Truck ', '')}  ${mn}`, TONE[pr.a.spec.tone], forces, 24 * u);
    });
  // braking forces
  if (forces > 0)
    s.pairs.forEach((pr, i) => {
      const st = f.states[i];
      for (const [tr, ts, x] of [
        [pr.a, st.a, st.a.x - 3.3],
        [pr.b, st.b, st.b.x + 3.3],
      ] as const) {
        if (ts.brake <= 0) continue;
        const p = project(w, x, 5.3, LANE_Z[pr.lane], W, H);
        tag(g, p.x, p.y, `Brakes ${fmt(ts.brake)} N`, TONE.bad, forces, 22 * u);
        void tr;
      }
    });
  // the force on the second truck against time
  const graph = parts.graph ?? 0;
  if (graph > 0) {
    const pr = s.pairs[0];
    const T = pr.model.T;
    const peak = pr.model.peak;
    const gw = 460 * u;
    const gh = 270 * u;
    const x0 = W - pad - gw;
    const y0 = pad + (f.speed > 0 && f.speed < 0.2 ? 80 * u : 0);
    card(g, x0, y0, gw, gh, graph);
    g.save();
    g.globalAlpha = graph;
    const L = x0 + 56 * u;
    const Rr = x0 + gw - 18 * u;
    const top = y0 + 50 * u;
    const bot = y0 + gh - 46 * u;
    const top10 = Math.ceil(peak / 1e6 / 3) * 3;
    g.font = `600 ${19 * u}px ${SANS}`;
    g.fillStyle = PAPER.ink;
    g.fillText(`Force on ${pr.b.spec.label} (MN)`, x0 + 18 * u, y0 + 30 * u);
    g.strokeStyle = 'rgba(28,26,36,0.16)';
    g.lineWidth = 1;
    g.font = `${16 * u}px ${SANS}`;
    g.fillStyle = PAPER.ink2;
    for (let v = 0; v <= top10; v += top10 / 3) {
      const y = bot - (v / top10) * (bot - top);
      g.beginPath();
      g.moveTo(L, y);
      g.lineTo(Rr, y);
      g.stroke();
      g.fillText(String(Math.round(v)), L - 28 * u, y + 6 * u);
    }
    const msMax = Math.round(T * 1000);
    for (let i = 0; i <= 4; i++) {
      const ms = (msMax * i) / 4;
      g.fillText(String(Math.round(ms)), L + ((Rr - L) * i) / 4 - 10 * u, bot + 22 * u);
    }
    g.fillText('ms after first contact', L + (Rr - L) / 2 - 80 * u, bot + 42 * u);
    g.strokeStyle = PAPER.ink;
    g.lineWidth = 2 * u;
    g.beginPath();
    g.moveTo(L, top - 6 * u);
    g.lineTo(L, bot);
    g.lineTo(Rr, bot);
    g.stroke();
    const X = (t: number) => L + (t / T) * (Rr - L);
    const Y = (F: number) => bot - (F / 1e6 / top10) * (bot - top);
    const end = Math.min(T, Math.max(0, f.t));
    if (end > 0) {
      const tone = TONE[pr.b.spec.tone];
      g.beginPath();
      g.moveTo(X(0), Y(0));
      for (let i = 0; i <= 80; i++) g.lineTo(X((end * i) / 80), Y(pr.model.forceAt((end * i) / 80)));
      g.lineTo(X(end), Y(0));
      g.closePath();
      g.fillStyle = tone + '2e';
      g.fill();
      g.beginPath();
      for (let i = 0; i <= 80; i++) {
        const t = (end * i) / 80;
        if (i) g.lineTo(X(t), Y(pr.model.forceAt(t)));
        else g.moveTo(X(t), Y(pr.model.forceAt(t)));
      }
      g.strokeStyle = tone;
      g.lineWidth = 4 * u;
      g.stroke();
      g.beginPath();
      g.arc(X(end), Y(pr.model.forceAt(end)), 6 * u, 0, 7);
      g.fillStyle = tone;
      g.fill();
      const imp = Math.min(pr.model.J, Math.abs(f.states[0].b.p - pr.b.spec.mass * pr.model.ub));
      g.font = `600 ${17 * u}px ${SANS}`;
      g.fillStyle = PAPER.ink;
      g.textAlign = 'right';
      g.fillText(`impulse ${fmt(imp)} N·s`, Rr, y0 + 30 * u);
      g.textAlign = 'left';
    }
    g.restore();
  }
  // momentum or energy bars along the bottom
  const bars = parts.bars ?? 0;
  const energy = parts.energy ?? 0;
  const total = parts.total ?? 0;
  if (bars > 0 || energy > 0) {
    const pr = s.pairs[0];
    const st = f.states[0];
    const rows: Array<{ label: string; value: number; tone: string; text: string; centred: boolean; op: number }> = [];
    if (bars > 0) {
      const max = el.momentumMax ?? 1;
      rows.push({ label: pr.a.spec.label, value: st.a.p / max, tone: TONE[pr.a.spec.tone], text: `${signed(st.a.p, 0).replace(/\d+/, (d) => fmt(+d))} kg·m/s`, centred: true, op: bars });
      rows.push({ label: pr.b.spec.label, value: st.b.p / max, tone: TONE[pr.b.spec.tone], text: `${signed(st.b.p, 0).replace(/\d+/, (d) => fmt(+d))} kg·m/s`, centred: true, op: bars });
      if (total > 0) {
        const p = st.a.p + st.b.p;
        rows.push({ label: 'Total', value: p / max, tone: PAPER.brand, text: `${Math.abs(p) < 1 ? '0' : signed(p, 0).replace(/\d+/, (d) => fmt(+d))} kg·m/s`, centred: true, op: total });
      }
    } else {
      const max = el.energyMax ?? 1;
      rows.push({ label: pr.a.spec.label, value: st.a.ke / max, tone: TONE[pr.a.spec.tone], text: `${(st.a.ke / 1e6).toFixed(1)} MJ`, centred: false, op: energy });
      rows.push({ label: pr.b.spec.label, value: st.b.ke / max, tone: TONE[pr.b.spec.tone], text: `${(st.b.ke / 1e6).toFixed(1)} MJ`, centred: false, op: energy });
      if (total > 0) rows.push({ label: 'Into the wreck', value: st.lost / max, tone: PAPER.brand, text: `${(st.lost / 1e6).toFixed(1)} MJ`, centred: false, op: total });
    }
    const rh = 44 * u;
    const bw = 1000 * u;
    const bh = rows.length * rh + 26 * u;
    const bx = (W - bw) / 2;
    const by = H - pad - bh;
    card(g, bx, by, bw, bh, Math.max(...rows.map((r) => r.op)));
    rows.forEach((r, i) => {
      g.save();
      g.globalAlpha = r.op;
      const y = by + 13 * u + i * rh;
      g.font = `700 ${22 * u}px ${SANS}`;
      g.fillStyle = r.tone;
      g.fillText(r.label, bx + 24 * u, y + 29 * u);
      const tx = bx + 220 * u;
      const tw = 520 * u;
      g.fillStyle = 'rgba(28,26,36,0.06)';
      g.fillRect(tx, y + 10 * u, tw, 24 * u);
      g.fillStyle = r.tone;
      const v = Math.max(-1, Math.min(1, r.value));
      if (r.centred) {
        const mid = tx + tw / 2;
        g.fillRect(Math.min(mid, mid + (v * tw) / 2), y + 10 * u, Math.abs((v * tw) / 2), 24 * u);
        g.fillStyle = PAPER.ink;
        g.fillRect(mid - 1, y + 4 * u, 2, 36 * u);
      } else g.fillRect(tx, y + 10 * u, Math.max(0, v) * tw, 24 * u);
      g.font = `600 ${22 * u}px ${SANS}`;
      g.fillStyle = PAPER.ink;
      g.fillText(r.text, tx + tw + 24 * u, y + 29 * u);
      g.restore();
    });
  }
  // lane names, for two pairs side by side
  const labels = parts.labels ?? 0;
  if (labels > 0)
    s.pairs.forEach((pr) => {
      const p = project(w, -16, 0.2, LANE_Z[pr.lane] + (pr.lane ? 3.2 : -3.2), W, H);
      tag(g, p.x, p.y, pr.a.spec.trailer ?? pr.a.spec.label, PAPER.ink, labels, 24 * u);
    });
}
