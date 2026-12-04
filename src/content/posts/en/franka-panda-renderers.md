---
title: "Runtime Renderer Comparison"
description: "Explore four views of a Franka Panda, an RB-Y1 M, a workbench and a set of material samples. Compare color, shadows and gloss to choose a viewer for your task."
coverImage: "/media/franka-panda-renderers/franka-renderers.webp"
pubDatetime: 2026-12-04T02:30:32.848Z
tags: ["로보틱스", "물리 시뮬레이션", "MuJoCo"]
draft: false
---

The two leftmost spheres in the material samples have the same red base color. One is matte and the other glossy. In Isaac Sim, a small white reflection singles out the glossy sphere. In TaskViewer, the pair have nearly identical highlights. That matters little when checking a robot pose. It matters a great deal when judging what a vision system might see on a polished part.

## Four views of the same scene

Choose a scene to compare the four renderers, or choose a renderer to browse its four scenes. Select any image to open the original 800 × 600 capture.

<link rel="stylesheet" href="/media/franka-panda-renderers/gallery.css">
<div class="renderer-gallery">
<label class="renderer-gallery-picker" hidden>Gallery view <select><optgroup label="Compare a scene across renderers"><option value="scene-rby1">RB-Y1 M dual-arm robot</option><option value="scene-workbench">Workbench and toolbox</option><option value="scene-materials">Material samples</option><option value="scene-panda">Franka Panda</option></optgroup><optgroup label="Browse all scenes by renderer"><option value="renderer-mujoco">MuJoCo</option><option value="renderer-nyx">Genesis Nyx</option><option value="renderer-task">TaskViewer</option><option value="renderer-isaac">Isaac Sim</option></optgroup></select></label>
<div class="renderer-gallery-images">
<figure data-scene="rby1" data-renderer="mujoco"><a href="/media/franka-panda-renderers/rby1-mujoco.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/rby1-mujoco.webp" alt="MuJoCo · Black-and-white mobile robot with both five-fingered hands in front of its body"></a><figcaption><strong>MuJoCo</strong> · RB-Y1 M dual-arm robot</figcaption></figure>
<figure data-scene="rby1" data-renderer="nyx"><a href="/media/franka-panda-renderers/rby1-nyx.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/rby1-nyx.webp" alt="Genesis Nyx · Black-and-white mobile robot with both five-fingered hands in front of its body"></a><figcaption><strong>Genesis Nyx</strong> · RB-Y1 M dual-arm robot</figcaption></figure>
<figure data-scene="rby1" data-renderer="task"><a href="/media/franka-panda-renderers/rby1-task.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/rby1-task.webp" alt="TaskViewer · Black-and-white mobile robot with both five-fingered hands in front of its body"></a><figcaption><strong>TaskViewer</strong> · RB-Y1 M dual-arm robot</figcaption></figure>
<figure data-scene="rby1" data-renderer="isaac"><a href="/media/franka-panda-renderers/rby1-isaac.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/rby1-isaac.webp" alt="Isaac Sim · Black-and-white mobile robot with both five-fingered hands in front of its body"></a><figcaption><strong>Isaac Sim</strong> · RB-Y1 M dual-arm robot</figcaption></figure>
<figure data-scene="workbench" data-renderer="mujoco"><a href="/media/franka-panda-renderers/workbench-mujoco.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/workbench-mujoco.webp" alt="MuJoCo · Three teal bins, a red toolbox and a yellow canister on a bench, with a sphere on the shelf"></a><figcaption><strong>MuJoCo</strong> · Workbench and toolbox</figcaption></figure>
<figure data-scene="workbench" data-renderer="nyx"><a href="/media/franka-panda-renderers/workbench-nyx.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/workbench-nyx.webp" alt="Genesis Nyx · Three teal bins, a red toolbox and a yellow canister on a bench, with a sphere on the shelf"></a><figcaption><strong>Genesis Nyx</strong> · Workbench and toolbox</figcaption></figure>
<figure data-scene="workbench" data-renderer="task"><a href="/media/franka-panda-renderers/workbench-task.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/workbench-task.webp" alt="TaskViewer · Three teal bins, a red toolbox and a yellow canister on a bench, with a sphere on the shelf"></a><figcaption><strong>TaskViewer</strong> · Workbench and toolbox</figcaption></figure>
<figure data-scene="workbench" data-renderer="isaac"><a href="/media/franka-panda-renderers/workbench-isaac.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/workbench-isaac.webp" alt="Isaac Sim · Three teal bins, a red toolbox and a yellow canister on a bench, with a sphere on the shelf"></a><figcaption><strong>Isaac Sim</strong> · Workbench and toolbox</figcaption></figure>
<figure data-scene="materials" data-renderer="mujoco"><a href="/media/franka-panda-renderers/materials-mujoco.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/materials-mujoco.webp" alt="MuJoCo · Four spheres on a plinth, from left to right matte red, glossy red, gold metal and blue"></a><figcaption><strong>MuJoCo</strong> · Material samples</figcaption></figure>
<figure data-scene="materials" data-renderer="nyx"><a href="/media/franka-panda-renderers/materials-nyx.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/materials-nyx.webp" alt="Genesis Nyx · Four spheres on a plinth, from left to right matte red, glossy red, gold metal and blue"></a><figcaption><strong>Genesis Nyx</strong> · Material samples</figcaption></figure>
<figure data-scene="materials" data-renderer="task"><a href="/media/franka-panda-renderers/materials-task.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/materials-task.webp" alt="TaskViewer · Four spheres on a plinth, from left to right matte red, glossy red, gold metal and blue"></a><figcaption><strong>TaskViewer</strong> · Material samples</figcaption></figure>
<figure data-scene="materials" data-renderer="isaac"><a href="/media/franka-panda-renderers/materials-isaac.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/materials-isaac.webp" alt="Isaac Sim · Four spheres on a plinth, from left to right matte red, glossy red, gold metal and blue"></a><figcaption><strong>Isaac Sim</strong> · Material samples</figcaption></figure>
<figure data-scene="panda" data-renderer="mujoco"><a href="/media/franka-panda-renderers/panda-mujoco.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/panda-mujoco.webp" alt="MuJoCo · White articulated robot arm with a bent wrist and open gripper"></a><figcaption><strong>MuJoCo</strong> · Franka Panda</figcaption></figure>
<figure data-scene="panda" data-renderer="nyx"><a href="/media/franka-panda-renderers/panda-nyx.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/panda-nyx.webp" alt="Genesis Nyx · White articulated robot arm with a bent wrist and open gripper"></a><figcaption><strong>Genesis Nyx</strong> · Franka Panda</figcaption></figure>
<figure data-scene="panda" data-renderer="task"><a href="/media/franka-panda-renderers/panda-task.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/panda-task.webp" alt="TaskViewer · White articulated robot arm with a bent wrist and open gripper"></a><figcaption><strong>TaskViewer</strong> · Franka Panda</figcaption></figure>
<figure data-scene="panda" data-renderer="isaac"><a href="/media/franka-panda-renderers/panda-isaac.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/panda-isaac.webp" alt="Isaac Sim · White articulated robot arm with a bent wrist and open gripper"></a><figcaption><strong>Isaac Sim</strong> · Franka Panda</figcaption></figure>
</div>
</div>
<script type="module" src="/media/franka-panda-renderers/gallery.js"></script>

[Open the full 16-image comparison](/media/franka-panda-renderers/renderer-gallery.webp)

- **RB-Y1 M.** This mobile robot carries two arms and a pair of Wuji Hand 2.1 hands. The black head sensor blends into a black backdrop. Against gray, even the gaps between the dark fingers are easier to see. All four views contain the same 159 visual geometries, including the floor. [Rainbow Robotics model](https://github.com/RainbowRobotics/rby1-sdk) · [Wuji hand models](https://github.com/wuji-technology/wuji-description)
- **Workbench.** Three teal bins, a toolbox, a yellow canister and a shelf with a sphere share the table. Look for the shadow the handle casts on the toolbox lid, then follow the edge of a bin past a shelf post. Both cues help locate one object relative to another.
- **Material samples.** From left to right, the spheres are matte red, glossy red, gold metal and blue. Roughness is 0.87 on the first red sphere and 0.13 on the second. Look for the neighboring spheres' colors in the sides of the gold one.
- **Franka Panda.** Follow the white shell from the wrist to the gripper. The change in brightness along the surface helps reveal where it curves. [Original MuJoCo Menagerie model](https://github.com/google-deepmind/mujoco_menagerie/blob/main/franka_emika_panda/panda.xml)

Within each scene we fixed the pose, object list and placement, camera position and 45° vertical field of view. Lighting and ground presentation vary by viewer. The original Isaac Sim Panda used a single dome light. The three new USD scenes use a directional key and a dome for fill. Measuring color accuracy against the physical objects would require a color reference.

## What changes color, shadows and gloss?

<figure>
<a href="/media/franka-panda-renderers/panda-wrist.webp"><img src="/media/franka-panda-renderers/panda-wrist.webp" width="578" height="466" loading="lazy" alt="The same white Panda wrist in four renders. MuJoCo shows a bright spot at the wrist, while the highlight spreads out in TaskViewer and nearly disappears in the Isaac Sim dome lighting."></a>
<figcaption>The same 285 × 190 pixels from each original Panda frame, with no color correction.</figcaption>
</figure>

**MuJoCo 4.1.0 · classic OpenGL.** A small bright spot marks the Panda's white wrist, and the gripper casts a distinct outline on the checkerboard floor. The model specifies a specular strength of 0.5 and a shininess setting of 0.25. The renderer uses those values for highlights and a depth map from the light's viewpoint for shadows. The gold sphere in the material samples catches a highlight, but its neighbors do not appear in it. This makes a useful reference when checking the lights and materials authored in MJCF. [MuJoCo rendering guide](https://mujoco.readthedocs.io/en/4.1.0/programming/rendering.html#opengl-rendering)

**Genesis Nyx 0.1.11 · FastPathTracer.** The gray background separates the RB-Y1's black fingers, and the workbench shows which way the shelf and canister cast their shadows. The same toolbox reads as a deeper red in MuJoCo and a lighter coral in Nyx. This viewer uses one white directional light, four samples per pixel and denoising. Its material conversion carries over base color and color textures. As a result the two red finishes look similar, and the metal sphere looks like yellow paint. Nyx itself supports roughness and metal. For material-sensitive imagery, check that these properties reach the renderer through the integration. [Nyx materials and cameras](https://genesis-embodied-ai.github.io/genesis-nyx/latest/user_guide/supported_features.html) · [GPU rendering path](https://genesis-embodied-ai.github.io/genesis-nyx/latest/user_guide/installation.html#requirements)

**TaskViewer · Three.js r170.** White panels stand out against dark joints and the dark backdrop. The two red spheres show highlights of similar width. All visual meshes share a roughness of 0.6 and metalness of 0.05, and output is sRGB. A camera-mounted directional light and a hemisphere light keep the visible side lit as the camera turns. With cast shadows disabled in this setup, it is easy to follow the arm's outline, but hard to tell from the shadow how far the handle sits above the box. [Three.js standard material](https://threejs.org/docs/pages/MeshStandardMaterial.html)

**Isaac Sim 6.2.0-rc.14 · RTX Real-Time 2.0.** The glossy red sphere catches a small white highlight, and neighboring colors reflect in the sides of the gold sphere. The result depends on roughness and metallic values in the USD material and on what surrounds it. The white Panda wrist has much less definition in the same renderer. Its USD stage has one dome light and gives the shell a roughness of 0.75 and a metallic value of 0. For a particular finish, inspect the imported material and the lighting together. [Omniverse real-time rendering](https://docs.omniverse.nvidia.com/materials-and-rendering/latest/rtx-renderer_rt_overview.html) · [OpenUSD surface materials](https://openusd.org/release/spec_usdpreviewsurface.html)

## Choosing a viewer

| What you need to check | Start with | GPU path on the RTX 5080 · RT cores |
| --- | --- | --- |
| Does the robot look as posed, colored and lit in the MJCF? | **MuJoCo** | OpenGL rasterization · unused |
| Are joint poses and object placement easy to follow in a task replay? | **TaskViewer** | WebGL 2 rasterization (ANGLE/D3D11) · unused |
| How do occlusion and directional shadows appear in RGB at a given rigid-body pose? | **Genesis Nyx** | Vulkan path tracing · accelerate ray intersections |
| How does a camera image change with surface roughness, metallic reflections and light placement? | **Isaac Sim** | Omniverse real-time path tracing · accelerate ray intersections |

These are still frames. If latency on a moving robot determines the choice, measure frame time at the intended resolution and camera count. We did not measure FPS or GPU utilization.
