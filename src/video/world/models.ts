/**
 * Detailed truck models a 3D world can use, from video/assets/models/ (they are not in the
 * repository; video/assets/README.md says where each comes from and how to fetch it). Without the
 * file the world builds the truck from simple shapes instead.
 *
 * The world turns each model by `yaw` (about the vertical) so its front points along +x, scales it
 * by `scale` metres per model unit, then moves it so the front bumper is at x = 0, the wheels stand
 * on the ground (y = 0) and its middle is on z = 0. `paint` picks the materials painted in the
 * truck's colour, `lamps` the headlights (they go dark when the front crushes) and `hide` the parts
 * left out. With `spin`, the wheels are separate parts that roll as the truck moves.
 */
export interface ModelSpec {
  url: string;
  yaw: number;
  scale: number;
  paint?: RegExp[];
  lamps?: RegExp[];
  hide?: RegExp[];
  spin?: boolean;
}

const deg = Math.PI / 180;

export const MODELS: Record<string, ModelSpec> = {
  // "Semi Truck 1980" by Brian Trepanier (CMBC), CC BY 4.0: one textured mesh, wheels included.
  classic: { url: '/video/assets/models/semi_truck_1980.glb', yaw: 46 * deg, scale: 4.2 },
  // "Freightliner Cascadia 2020" by liebherr996litronic, CC BY 4.0: in metres, front towards +z.
  modern: { url: '/video/assets/models/freightliner_cascadia_2020.glb', yaw: 90 * deg, scale: 1, paint: [/^AZUL$/], spin: true },
};
