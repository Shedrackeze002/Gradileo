/**
 * Detailed truck models a 3D world can use, from video/assets/models/ (they are not in the
 * repository; video/assets/README.md says where each comes from and how to fetch it). Without the
 * file the world builds the truck from simple shapes instead.
 *
 * `place` turns and scales the model so the tractor drives along +x with its front bumper at
 * x = 0, its wheels on the ground (y = 0) and its middle on z = 0. `paint` picks the materials
 * painted in the truck's colour, `lamps` the headlights (they go dark when the front crushes) and
 * `hide` the parts left out (makers' badges).
 */
import type * as THREE from 'three';

export interface ModelSpec {
  url: string;
  place(root: THREE.Group): void;
  paint?: RegExp[];
  lamps?: RegExp[];
  hide?: RegExp[];
}

export const MODELS: Record<string, ModelSpec> = {};
