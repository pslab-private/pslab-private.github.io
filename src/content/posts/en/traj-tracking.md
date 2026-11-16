---
title: "traj + tracking: From Path Planning to Motion"
description: "Finding a collision-free path and following it are different problems. Robot motion videos and a payload experiment connect planning, tracking compensation, and release."
pubDatetime: 2026-11-16T08:05:36.127Z
coverImage: "/media/traj-tracking/lifecycle.jpg"
tags: ["로보틱스", "물리 시뮬레이션", "MuJoCo"]
draft: false
---

A collision-free path does not make a robot follow it. Picking up an object changes both the moving geometry and the forces needed to overcome gravity and inertia. **traj creates the motion reference; tracking turns it into a control input using the current state and payload.** An approach–carry–release sequence shows how the two fit together.

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/lifecycle.jpg" aria-label="RBY1 and Wuji hand reference replay: approach, close, carry, open, and retreat" src="/media/traj-tracking/lifecycle.mp4"></video>
<figcaption><strong>Reference replay · the complete sequence.</strong> About 30 seconds using RBY1 and Wuji hand models. The object follows a fixed pose relative to the hand. This does not validate grasp forces, friction, or physical tracking dynamics. <a href="/media/traj-tracking/lifecycle.mp4" download>Download MP4</a></figcaption>
</figure>

Robot videos in this article are **reference replays**. Platform videos are **physics simulations** with contact and gravity. Expand the supplementary sections for more carry examples and measurement details.

## 1. Separate the path from the force needed to follow it

Planning asks where the robot can move. Tracking control asks how to produce that motion. An execution loop connects them by applying commands and observing the next state and contacts.

| Role                       | Inputs                                     | Output                                                          |
| -------------------------- | ------------------------------------------ | --------------------------------------------------------------- |
| traj · trajectory planning | Scene, start and goal poses, motion limits | Joint position, velocity, and acceleration references over time |
| tracking · compensation    | Current joint state, reference, payload    | Compensated control input and saturation information            |
| Execution loop             | Control input, grasp and release decisions | Next state and tracking error                                   |

<figure>
<img src="/media/traj-tracking/roles-diagram-en.svg" width="1120" height="490" loading="lazy" decoding="async" alt="traj provides a reference, tracking computes a command, and the observed execution state feeds the next calculation">
<figcaption>Planning uses a captured scene. Compensation uses the latest committed state when called. The execution loop reflects grasp, release, and obstacle changes in the scene.</figcaption>
</figure>

## 2. Check the arm and object, not just the fingertips

Safe endpoints can still hide an elbow collision between them. traj searches joint configuration space, refines the path into a timed curve, and checks collisions and motion limits over the intervals. A path that has not passed final verification is not accepted as an execution reference.

<figure>
<video controls="" playsinline="" preload="metadata" width="1280" height="640" poster="/media/traj-tracking/obstacle-avoidance.jpg" aria-label="Reference replay of the arm and hand moving around orange obstacles" src="/media/traj-tracking/obstacle-avoidance.mp4"></video>
<figcaption><strong>Reference replay · arm and hand avoidance.</strong> Orange shapes are obstacles; the cyan line traces the wrist path. This plays back stored joint trajectories and does not demonstrate successful physical tracking. <a href="/media/traj-tracking/obstacle-avoidance.mp4" download>Download MP4</a></figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/continuous-validation-en.svg" width="1120" height="360" loading="lazy" decoding="async" alt="Diagram showing a collision missed by endpoint checks and a detour checked over its interval">
<figcaption>Conceptual illustration of endpoint and interval checks. The drawn curve is not measured data from a particular experiment.</figcaption>
</figure>

The reference is a **C²-continuous cubic spline**: position, velocity, and acceleration remain continuous. Velocity, acceleration, and jerk—the rate of change of acceleration—are bounded by checks. Jerk itself is not guaranteed to be continuous at the knots.

A carried object adds moving geometry. Collision checks include object–environment, object–robot, and attached-object pairs. Only explicitly permitted contacts, such as intended finger contact, are allowed.

<figure>
<video controls="" playsinline="" preload="metadata" width="800" height="608" poster="/media/traj-tracking/dense-carry.jpg" aria-label="Reference replay of an object carried through ten obstacles" src="/media/traj-tracking/dense-carry.mp4"></video>
<figcaption><strong>Reference replay · a dense scene.</strong> An 8-second carry reference among 10 obstacles, requesting 2 mm clearance for forbidden object–robot–environment pairs. The continuous reference was verified, with an additional 60 Hz distance check using the original geometry. This clearance excludes physical tracking error. <a href="/media/traj-tracking/dense-carry.mp4" download>Download MP4</a></figcaption>
</figure>

<details>
<summary>Four more object and obstacle combinations</summary>

These early geometry stress tests requested zero clearance. Some cases have object–environment gaps below 1 mm, so they do not establish a practical execution margin. All assume a fixed object pose relative to the hand.

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/bottle-pillars.jpg" aria-label="Reference replay of a bottle-shaped object passing pillars and a spherical obstacle" src="/media/traj-tracking/bottle-pillars.mp4"></video>
<figcaption><strong>Bottle and pillars.</strong> Watch the sides and ends of the object pass the obstacles. An 8-second reference plays in about 4 seconds. <a href="/media/traj-tracking/bottle-pillars.mp4" download>Download MP4</a></figcaption>
</figure>

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/rod-gate.jpg" aria-label="Reference replay of a long rod passing through a gate" src="/media/traj-tracking/rod-gate.mp4"></video>
<figcaption><strong>Rod and gate.</strong> An object longer than the hand increases the sweep radius of its ends. An 8-second reference plays in about 4 seconds. <a href="/media/traj-tracking/rod-gate.mp4" download>Download MP4</a></figcaption>
</figure>

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/bottle-mixed.jpg" aria-label="Reference replay of a bottle-shaped object carried among mixed obstacle shapes" src="/media/traj-tracking/bottle-mixed.mp4"></video>
<figcaption><strong>Mixed obstacle shapes.</strong> The same object–robot–environment relationships are checked. An 8-second reference plays in about 4 seconds. <a href="/media/traj-tracking/bottle-mixed.mp4" download>Download MP4</a></figcaption>
</figure>

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/parcel-shelf.jpg" aria-label="Reference replay of an object carried around a shelf and supports" src="/media/traj-tracking/parcel-shelf.mp4"></video>
<figcaption><strong>Carry segments around a shelf.</strong> Several segments are joined. About 24 seconds of reference motion plays in about 12 seconds. <a href="/media/traj-tracking/parcel-shelf.mp4" download>Download MP4</a></figcaption>
</figure>

</details>

## 3. The same trajectory behaves differently with payload compensation

A position servo generates force from the difference between commanded and measured position. Feeding it the reference position alone can therefore leave an error while supporting gravity. tracking combines robot dynamics with the payload’s mass, center of mass, and inertia, then converts the required effort into a position-command offset.

To isolate this effect, we placed a **0.2 kg box on a 0.5 kg vertical platform** and executed the same verified 30 mm upward reference three ways. The box was supported by physical contact rather than rigidly attached.

<figure>
<video controls="" playsinline="" preload="metadata" width="1200" height="720" poster="/media/traj-tracking/tracking-comparison.jpg" aria-label="Physical tracking comparison: reference position only, robot compensation, and robot plus payload compensation" src="/media/traj-tracking/tracking-comparison.mp4"></video>
<figcaption><strong>Physics simulation · left to right: position only, robot compensation, robot plus payload.</strong> White lines are references; colored lines are measured positions. Settle 1 s → rise 2 s → hold 1 s → descend 2 s → hold 1 s. MuJoCo 4.0.1 CPU, 2 ms physics timestep, 25 fps real-time playback. <a href="/media/traj-tracking/tracking-comparison.mp4" download>Download MP4</a></figcaption>
</figure>

<table style="min-width:0">
<thead><tr><th scope="col">Input method</th><th scope="col">Upward RMS error</th></tr></thead>
<tbody>
<tr><td>Reference position only</td><td style="text-align:right">7.632 mm</td></tr>
<tr><td>Robot dynamics compensation</td><td style="text-align:right">1.932 mm</td></tr>
<tr><td>Robot + payload compensation</td><td style="text-align:right">0.036 mm</td></tr>
</tbody>
</table>

RMS is the square root of the mean squared position error during the 1–3 s upward segment. In this single experiment, with the same model, reference, and servo gains, including the payload produced the smallest error. These numbers do not establish equivalent accuracy for multi-joint grasping or physical hardware.

<details>
<summary>Full position and error traces, plus the RMS chart</summary>

<figure>
<img src="/media/traj-tracking/tracking-errors.png" width="1980" height="1224" loading="lazy" decoding="async" alt="Measured positions and tracking errors over the full seven seconds for all three input methods">
<figcaption>Position above, error relative to the reference below. The traces include settling, rise and descent transitions, and holds.</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/tracking-rms.png" width="1800" height="720" loading="lazy" decoding="async" alt="Upward-segment RMS position errors of 7.632 mm, 1.932 mm, and 0.036 mm">
<figcaption>A comparison from one fixed-base, single-axis contact experiment. It does not validate finger grasping, slip resistance, or whole-body balance.</figcaption>
</figure>

</details>

**Read planned clearance together with measured tracking error.** A 2 mm reference clearance does not provide the same margin if physical motion deviates farther. Also check how joint errors translate into position errors at the object’s surface.

## 4. Why the target position differs from the command

Consider a scalar position servo. q and v are measured position and velocity; u is the position command; Kp and Kd are position and damping gains; b is an additional servo force bias. Effort τ means torque for a rotary joint and force for a sliding joint.

> τ = Kp(u − q) − Kd·v + b

Given the required robot and payload efforts, τ_robot and τ_load, the following command adds compensation while tracking reference position q_ref and velocity v_ref. Kp is positive; this describes the scalar servo before saturation.

> u = q_ref + (τ_robot + τ_load + Kd·v_ref − b) / Kp

The stationary platform and box total 0.7 kg, requiring about 6.867 N of support. With Kp = 1000 N/m, the required command offset is about **6.867 mm**. Acceleration and velocity terms change during motion.

<figure>
<video controls="" playsinline="" preload="metadata" width="1200" height="720" poster="/media/traj-tracking/control-inspection.jpg" aria-label="Physics log showing reference, compensated position command, measured position, and force components" src="/media/traj-tracking/control-inspection.mp4"></video>
<figcaption><strong>Physics simulation · log from the payload-compensated run.</strong> White is reference, orange is command, and green is measured position. Robot and payload efforts are calculated components, not measured actuator outputs. Units are N for this sliding joint; rotary joints use N·m. <a href="/media/traj-tracking/control-inspection.mp4" download>Download MP4</a></figcaption>
</figure>

Inspect the reference-to-command offset, command clipping, and observation timestamp together. **Command limits and force limits are separate**: an accepted command can still fail to produce the reference motion because output is limited. See [MuJoCo’s actuation model](https://mujoco.readthedocs.io/en/stable/computation/index.html#actuation-model) for the servo background.

## 5. Release changes both the scene and the load

During transport, the object moves with the hand. After release, it remains in the environment. Planning must include its observed world pose as an obstacle, while the next compensation calculation must exclude that payload. Contact permissions used during transport must also be updated for the new scene once contact has ended.

<figure>
<img src="/media/traj-tracking/load-lifecycle-en.svg" width="1120" height="450" loading="lazy" decoding="async" alt="Geometry informs planning, mass and inertia inform compensation, and both representations are updated at release">
<figcaption>One object has separate geometric and dynamic representations. This payload model assumes a rigid body with a fixed pose relative to one carrier frame. Finger-force distribution and frictional stability require separate evaluation.</figcaption>
</figure>

<figure>
<video controls="" playsinline="" preload="metadata" width="1200" height="720" poster="/media/traj-tracking/load-release.jpg" aria-label="Physics experiment recording the box state and removing payload compensation after it leaves the platform" src="/media/traj-tracking/load-release.mp4"></video>
<figcaption><strong>Physics simulation · contact loss and payload removal.</strong> A 5 N horizontal force acts on the box from 3.0–3.1 s. At 3.2 s, pose and velocity are recorded, and the payload is excluded from the next calculation. Recording does not overwrite the object’s state. This does not validate finger grasping or opening. <a href="/media/traj-tracking/load-release.mp4" download>Download MP4</a></figcaption>
</figure>

<details>
<summary>Five still frames from the complete sequence</summary>

Reference poses extracted from the opening video. Following the hand and remaining after release are prescribed reference states, not contact-dynamics results. Carry and opening segments were checked with 2 mm clearance outside explicit contacts and a 60 Hz original-geometry check; the same margin is not guaranteed throughout approach and retreat.

<div class="grid gap-4 sm:grid-cols-2">

<figure>
<img src="/media/traj-tracking/stage-approach.png" width="960" height="640" loading="lazy" decoding="async" alt="Open hand approaching the object">
<figcaption>① Approach</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/stage-close.png" width="960" height="640" loading="lazy" decoding="async" alt="Reference pose with the hand closing around the object">
<figcaption>② Close hand</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/stage-carry.png" width="960" height="640" loading="lazy" decoding="async" alt="Carry pose with the hand and object moving together">
<figcaption>③ Carry</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/stage-open.png" width="960" height="640" loading="lazy" decoding="async" alt="Reference pose with the hand opening to release">
<figcaption>④ Open hand</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/stage-retreat.png" width="960" height="640" loading="lazy" decoding="async" alt="Hand retreating while the object remains">
<figcaption>⑤ Retreat</figcaption>
</figure>

</div>

</details>

The execution order is straightforward: **read the next interval’s reference position and velocity → compensate using the current state and payload → apply the command → observe error and contacts.** Update reference history only after the interval succeeds. The caller applies commands and advances time; tracking reads the latest state when called. After release or scene reset, replan affected segments from the new state.

## 6. Distinguish planning time from motion time

The time needed to generate a reference differs from the time needed to move. The following records cover **15 planning tasks**: approach, carry, and retreat for a seven-joint arm across five seeds. Reusing checked geometry, rejecting blocked search branches, and feeding intermediate curve collisions back into optimization reduced total generation time.

| Measurement                                        |   Before |   After |
| -------------------------------------------------- | -------: | ------: |
| Completed tasks                                    |  15 / 15 | 15 / 15 |
| Planning attempts                                  |       17 |      15 |
| Total generation time, including setup and loading | 192.02 s | 48.92 s |
| Sum of reference motion durations                  |    128 s |   120 s |

Total generation time fell **74.5% for this batch**. It includes failed attempts, but excludes rendering, independent distance checks, interpreter startup, and physical execution. Some cases took longer detours, so faster computation does not imply shorter paths.

<details>
<summary>Before-and-after reference motion video</summary>

<figure>
<video controls="" playsinline="" preload="metadata" width="1280" height="480" poster="/media/traj-tracking/trajectory-comparison.jpg" aria-label="Before-and-after reference motion comparison for one approach and two retreat cases" src="/media/traj-tracking/trajectory-comparison.mp4"></video>
<figcaption><strong>Reference replay · a shared clock.</strong> One approach and two retreat cases play at their actual reference times. A shorter reference holds its final pose once finished. CANDIDATE is the accepted improved curve. This is not a comparison of physical control or grasp execution. <a href="/media/traj-tracking/trajectory-comparison.mp4" download>Download MP4</a></figcaption>
</figure>

</details>

To judge a carry motion, check **reference validity, physical tracking error, and state transitions at grasp and release** together. Separating planning from compensation makes it clearer whether a failure calls for a different path, a force correction, or a scene update.

## Experiment data and references

Videos and measurements come from experiments dated November 16, 2026. This article organizes saved results; the physics experiments were not rerun for this write-up. Official documents below explain the physics and servo models. Observed values come from the attached measurements.

- [Tracking and release measurements, JSON](/media/traj-tracking/measurements.json) — conditions, RMS and maximum errors, and release observations.
- [MuJoCo 4.0.1 public release](https://github.com/google-deepmind/mujoco/releases/tag/4.0.1) — version used for the physics comparison and release experiment.
- [MuJoCo actuation model](https://mujoco.readthedocs.io/en/stable/computation/index.html#actuation-model) · [Position servos and limit settings](https://mujoco.readthedocs.io/en/4.0.0/XMLreference.html#actuator-position) — public documentation. The latter is version 4.0.0, distinct from the experiment version.
