# EELA 3D Jewellery Asset Directory

Place Blender-authored, Draco-compressed `.glb` jewellery assets in the category folders below:

- `public/models/rings/serena-solitaire.glb`
- `public/models/earrings/oxidised-jhumka.glb`
- `public/models/necklaces/sapphire-twist.glb`
- `public/models/bracelets/infinity-cuff.glb`

## Blender Export Guidelines
1. Apply all transforms (`Ctrl+A`) and center the mesh pivot at its bounding box center.
2. Name gemstone meshes containing `gem`, `diamond`, `stone`, or `pearl` so the EELA PBR Material Engine (`src/lib/jewelleryMaterials.ts`) can apply physically calibrated transmission and IOR presets automatically.
3. Export as `.glb` with Draco compression enabled and PBR textures embedded (or place external maps in `public/textures/`).
4. Once a `.glb` file is added, set `hasVerified3DModel: true` and `isProceduralRing: false` in `src/data/heroShowcase.ts`.
