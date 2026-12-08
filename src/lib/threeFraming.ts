import * as THREE from "three";

/**
 * Computes the exact camera distance required to fit a 3D bounding box
 * inside the perspective camera frustum with safe margins on all sides.
 */
export function computeFitDistance(
  boxSize: THREE.Vector3,
  fovDeg: number,
  aspect: number,
  paddingFactor = 1.45
): number {
  const vFov = THREE.MathUtils.degToRad(fovDeg);
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * Math.max(aspect, 0.35));

  const distV = (boxSize.y * paddingFactor) / (2 * Math.tan(vFov / 2));
  const distH = (boxSize.x * paddingFactor) / (2 * Math.tan(hFov / 2));

  return Math.max(distV, distH) + boxSize.z * 0.5;
}

/**
 * Standard bounding dimensions of the EELA Serena Solitaire Ring model
 * (comfort-fit shank + 4-prong basket + brilliant-cut diamond crown).
 */
export const RING_BOUNDING_SIZE = new THREE.Vector3(2.14, 2.58, 0.58);
