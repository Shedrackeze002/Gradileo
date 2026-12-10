# 3D models for lesson videos

The `world` video element (src/video/world/) can draw detailed truck models instead of the simple
shapes it builds on its own. The model files are not kept in the repository, so a new working copy
has to fetch them by hand before rendering a video that should use them. Without the files the
video still renders, with the simple trucks.

## Getting the files

Each model below is free on Sketchfab under the Creative Commons Attribution licence (CC BY 4.0).
Downloading needs a free Sketchfab account: open the link, click **Download 3D Model**, choose
**GLB**, and save the file in `video/assets/models/` under the name in the table, which is the
name Sketchfab gives it. `src/video/world/models.ts` says how each model is turned and scaled.

| File | Model | Author | Used as |
|---|---|---|---|
| `semi_truck_1980.glb` (2048 textures) | [Semi Truck 1980](https://sketchfab.com/3d-models/semi-truck-1980-5f6db10ac12645b8938a4b76942d9133) | Brian Trepanier (CMBC) | the classic tractor |
| `freightliner_cascadia_2020.glb` (2048 textures) | [Freightliner Cascadia 2020](https://sketchfab.com/3d-models/freightliner-cascadia-2020-2dd8eb87823c4eacabfb9d145eff5450) | liebherr996litronic | the modern tractor |
| `truck_trailer_free.glb` (not used yet) | [Truck Trailer FREE](https://sketchfab.com/3d-models/truck-trailer-free-575958a53e3d4e9f8bcfb1ee2cef67bf) | NLM-Group | the 53 ft van trailer |

## Credit

CC BY needs the author named wherever the video is shown, so a video that uses these models must
carry this line in its YouTube description:

> 3D truck models: "Semi Truck 1980" by Brian Trepanier (CMBC), "Freightliner Cascadia 2020" by
> liebherr996litronic and "Truck Trailer FREE" by NLM-Group, from Sketchfab, licensed CC BY 4.0.
