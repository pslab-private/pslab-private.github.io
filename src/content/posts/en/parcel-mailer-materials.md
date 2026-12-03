---
title: "A Study of Plastic Mailers for Parcel Shipping"
description: "We measured how an empty mailer drapes in Newton and MuJoCo, then pressed three packages containing an air cushion, a rigid carton, or a thin sheet of cloth under the same load."
coverImage: "/media/parcel-mailer-materials/contents-under-load.png"
pubDatetime: 2026-12-03T02:23:13.733Z
tags: ["물리 시뮬레이션", "MuJoCo", "Newton"]
draft: false
---

We pressed three mailers containing an air cushion, a carton, and a single sheet of cloth. On the left the cushion dips and springs back. In the middle, the carton supports a flat patch of film. On the right, the cloth settles to the floor before the platen even starts to descend.

<figure><video width="1248" height="548" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/press-cycle.png" aria-label="Three mailers as the same load is applied and reduced"><source src="/media/parcel-mailer-materials/press-cycle.mp4" type="video/mp4"></video><figcaption>From left to right the inserts are an air cushion, a carton, and cloth. The grey disc is the platen. The traces below show each package in centre section. Two simulated seconds play at quarter speed.</figcaption></figure>

## How far does an empty mailer fold under its own weight?

<figure><video width="1380" height="472" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/gravity-comparison.png" aria-label="Empty mailers folding under gravity in Newton and two MuJoCo configurations"><source src="/media/parcel-mailer-materials/gravity-comparison.mp4" type="video/mp4"></video><figcaption>The video compares shapes and volumes at equal simulation times. The panels show Newton VBD, initial MuJoCo, and drape-fitted MuJoCo from left to right. Watch the gap between the two sides as well as the direction of the free end to distinguish folding from rotation.</figcaption></figure>

Hold a plastic mailer at one end and its free end drops. The tip alone tells us little about whether the film has folded like cloth or the whole package has rotated while keeping its shape. We compared two simulations at the instant the **tip had fallen 10 cm**. The film enclosed **2.06 L in Newton and 4.55 L in the initial MuJoCo configuration**. Both started at 3.88 L.

We held one end of a 16.50 g empty mailer in the same pose and let gravity (9.81 m/s²) act clear of the floor. The reported volume is the space enclosed by the film. This test has no internal gas pressure. We explicitly selected VBD in Newton 1.8 as the reference solver. The solver used when the original material was authored remains unconfirmed. The comparison used MuJoCo 4.0.1 Flex with IPC disabled. Newton ran at a 0.5 ms timestep and MuJoCo at 5 ms, so the comparison includes differences in both the material models and time integration. [Newton VBD documentation](https://newton-physics.github.io/newton/1.8.0/solvers/vbd.html) · [Vertex Block Descent, Chen et al., 2024](https://doi.org/10.1145/3658179)

| Configuration | Tip drop at 0.45 s | Enclosed volume at 0.45 s |
| --- | ---: | ---: |
| Newton VBD reference | 14.3 cm | 1.65 L |
| Initial MuJoCo · 390 MPa, 70 µm | 20.0 cm | 4.57 L |
| MuJoCo fitted to tensile and bending reactions · 572 MPa, 95.5 µm | 12.2 cm | 4.76 L |
| MuJoCo fitted to drape · 3 MPa, 70 µm | 26.1 cm | 1.48 L |

![Side views of the Newton, initial MuJoCo, and drape-fitted MuJoCo mailers at the same 10 cm tip drop](/media/parcel-mailer-materials/equal-drop.png)

From left to right, the tip reached 10 cm at 0.313 s, 0.229 s, and 0.134 s. The drape-fitted mailer on the right still enclosed 3.05 L at that instant. Matching the volume near the end of a run leaves room for substantial differences in folding speed and intermediate shape.

## Choosing shell thickness and stiffness in MuJoCo

At a fixed Poisson ratio, the in-plane stiffness of a thin isotropic shell scales with Young’s modulus times thickness, E·h, and its bending stiffness scales with E·h³. At the same modulus, halving the thickness halves resistance to stretching and reduces bending resistance to about one eighth. This thickness enters the elasticity calculation. Collision distance and film mass can be set independently. [MuJoCo Flex elasticity reference](https://mujoco.readthedocs.io/en/4.0.1/XMLreference.html#flex-elasticity)

The Newton reference used independent coefficients for in-plane deformation and bending. To find corresponding MuJoCo settings we first fitted small-sample reactions. At 1% extension, Newton and the fitted MuJoCo model produced **2.73 N and 2.77 N**. At a 10° bend, their moments were **8.34 µN·m and 8.35 µN·m**. The full MuJoCo mailer still held its inflated-looking shape under gravity. A second fit used **3 MPa, 70 µm, a Poisson ratio of 0.35, and 0.05 s damping**. A 9.5 cm horizontal cantilever then settled with a 9.29 cm tip drop, close to Newton’s 9.36 cm. The initial MuJoCo configuration reached 8.44 cm.

Here, 3 MPa is an **effective modulus fitted to gravitational drape**. We did not measure the modulus of shipping film. In a separate run with a 200 g carton, the median gap over the central part of its top face at 0.15 s was 0.45 mm in Newton, 8.01 mm in initial MuJoCo, and 5.50 mm in drape-fitted MuJoCo. Matching the bare film’s sag still left a measurable gap once an object supported it.

## One mailer, three different contents

We generated a separate 290 × 204 mm research mailer for this test. All cases used the 3 MPa outer film and a film mass of 16.50 g. The initial plan dimensions of each insert were 180 × 120 mm. A 64 mm diameter circular platen pressed the centre of the package against a flat floor. We used MuJoCo 4.1.0 with IPC disabled. Film-to-content contact transmitted normal force with zero tangential friction. The comparison holds the platen load constant. Insert masses reflect the different objects.

- **Air cushion.** A sealed pouch with a 24 mm initial central thickness and an 8 g membrane started at 0.70 kPa gauge pressure. We held absolute pressure times volume constant at every timestep. The outer mailer had no pressure model. [Isothermal pressure–volume relation](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/boyles-law/)
- **Carton.** A 24 mm thick, 200 g rigid body supported the film on its faces. The model does not simulate the crushing or buckling of corrugated board.
- **Cloth.** A single 8 g sheet started in a corrugated shape that preserved its material lengths. A thickness of 0.15 mm and effective modulus of 120 MPa let it bend readily while resisting in-plane stretch. The model omits directional differences in the weave and sliding between yarns. [Simulation of Clothing with Folds and Wrinkles, Bridson et al., 2003](https://www-graphics.stanford.edu/papers/cloth2003/)

![Cutaways at initial placement and under 2 N. The air cushion on the left dips in the centre, the carton in the middle keeps its flat top, and the cloth on the right spreads along the floor.](/media/parcel-mailer-materials/contents-under-load.png)

Pink shows the common outer film. The rendering hides its front half and the platen to reveal each insert. The complete mailer was present during simulation.

### How far does the cushion spring back?

<figure><video width="960" height="564" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/cushion-recovery.png" aria-label="Air cushion section and pressure trace as the load is reduced"><source src="/media/parcel-mailer-materials/cushion-recovery.mp4" type="video/mp4"></video><figcaption>Playback starts at 0.60 s with the platen already in contact and runs at one fifth speed. The section at the right is enlarged vertically. Watch the two traces move in opposite directions under load and reverse as the load eases.</figcaption></figure>

**The air cushion** yielded another 0.60 mm at the centre as the load doubled. Air volume fell slightly from 381.06 mL to 380.74 mL, while gauge pressure rose from 0.095 kPa to 0.182 kPa. The section shows the centre dipping and the shoulders rising beside the platen. Reducing the load brought the platen back to about 0.02 mm from its first 1 N reading.

### When does the carton start supporting the film?

<figure><video width="960" height="564" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/carton-support.png" aria-label="Film and platen settling onto the carton"><source src="/media/parcel-mailer-materials/carton-support.mp4" type="video/mp4"></video><figcaption>In the section on the right, watch the pink film lie down on the brown top face. After contact the platen height trace stays nearly level even as the applied load doubles. Playback is at quarter speed.</figcaption></figure>

The rigid carton retained its 24 mm thickness. Doubling the load from 1 N to 2 N changed the platen height by less than 0.01 mm.

### How does the cloth settle before pressing?

<figure><video width="960" height="564" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/cloth-settling.png" aria-label="Slow replay of the cloth during the first 0.10 seconds before platen contact"><source src="/media/parcel-mailer-materials/cloth-settling.mp4" type="video/mp4"></video><figcaption>The outer film is hidden to expose the cloth. Grey traces the initial section and violet traces the current section at the same location. The replay holds each of the eleven observations sampled at 10 ms intervals.</figcaption></figure>

![Three cloth shapes at 0, 60, and 100 ms, with wave heights of 20.00 mm, 13.42 mm, and 2.51 mm](/media/parcel-mailer-materials/cloth-before-contact.png)

Under gravity, the cloth’s initial 20.0 mm peak-to-trough height fell to 2.51 mm within 0.10 s. Its largest local tensile strain across the recorded frames was **0.061%**. By the time the load rose from 1 N to 2 N, the waves had largely flattened and platen height changed by less than 0.01 mm. The 5.10 mm reading includes several numerical contact separations. With a model contact radius of 0.85 mm, this reading cannot establish garment thickness.

### Platen height under load and after unloading

We measured the distance from the floor to the underside of the platen, first at 1 N, then at 2 N and finally back at 1 N. These readings include the contact distances between layers.

| Insert | 1 N at 0.65 s | 2 N at 1.30 s | Back to 1 N at 2.00 s |
| --- | ---: | ---: | ---: |
| Air cushion | 26.08 mm | 25.48 mm | 26.06 mm |
| Rigid carton | 27.40 mm | 27.40 mm | 27.40 mm |
| Single cloth sheet | 5.10 mm | 5.10 mm | 5.10 mm |

![Three centre sections on the same axes. The air cushion dips under the platen and rises to either side, the carton has a level top, and the cloth sits near the floor.](/media/parcel-mailer-materials/press-sections.png)

The dashed line traces the outer film at 1 N, the pink line shows it at 2 N, and the black bar marks the platen at 2 N. The teal, brown, and violet lines show sections through each insert.

The load tests used a 0.2 ms timestep. At the 2 N reading, platen reactions spanned 1.998–2.006 N across the three packages. We checked all 201 frames saved at 10 ms intervals in each case and detected no transverse intersections between the insert surface and outer film. Some contacts were lost in a preliminary 5 N trial, so we excluded those readings. The experiment measures **central deflection and recovery between 1 and 2 N**. Impact protection in a drop and the failure load of a physical package require separate tests.
