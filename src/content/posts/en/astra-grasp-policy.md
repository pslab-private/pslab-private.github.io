---
title: "Teaching Astra How to Grasp an Object"
description: "We compare attempts across 30 Astra cube sessions, then follow how Astra used contact and force readings to revise its own grasps for a drink can, a water-filled bowl, and a cordless drill tilted through 45° in simulation."
coverImage: "/media/astra-grasp-policy/wrist-frames.webp"
pubDatetime: 2026-11-27T07:19:30.036Z
tags: ["로보틱스", "물리 시뮬레이션", "MuJoCo"]
draft: false
---

## Moving a red cube onto a blue tray

A red cube, 47 mm on a side, sits on a table. The center of a blue tray is about 27 cm away horizontally. We asked Astra to write the *code policy* that would move the cube with the five-fingered Wuji hand of an RB-Y1 M robot. After each run, Astra could read which parts had touched and how much force they had exerted, then revise the code for the next attempt.

<figure>
<img src="/media/astra-grasp-policy/scene.webp" width="800" height="600" loading="lazy" decoding="async" alt="The RB-Y1 M reaches its left hand toward the red cube. A blue tray sits beside it on the table.">
<figcaption>The approach in the left-hand experiment. The policy has to choose where the thumb and opposing fingers will meet the cube and how high to carry it.</figcaption>
</figure>

The evaluator required a **4 cm lift** while the hand was touching the cube, placement **within 4 cm** of the tray center in the horizontal plane, and at least **0.30 seconds** of stable tray support after the hand let go. The evaluator placed no limit on how far the cube could rotate in the hand during transport.

## How many attempts did a wrist camera save?

Thirty independent Astra sessions each started with a blank controller, the same robot posture, and the same object positions. Each session could choose which hand to use. Each of ten blocks included one session per condition. All three conditions provided numerical position, velocity, and contact data. Sessions with cameras could open frames from the start and end of an attempt and from checkpoints requested in code, then use them to prepare the next attempt.

The attempts to first verified placement come from our earlier article. Using the same 30 sessions, we also counted how many attempts it took to lift the cube 4 cm for the first time. [Does a wrist camera help a robot hold on to a cube?](/en/posts/rby1-wuji-grasp-study/#more-pictures-didnt-bring-the-attempt-count-down)

| Information available | Median to first 4 cm lift | Median to first placement | Mean to first placement | Total attempts / successful sessions |
|---|---:|---:|---:|---:|
| Numeric only | 3 | 5 | 7.3 | 73 / 10 |
| Numeric + overview | 4 | 5 | 5.8 | 58 / 10 |
| Numeric + overview and wrist | 4 | 7 | 7.1 | 71 / 10 |

<figure>
<img src="/media/astra-grasp-policy/attempts-en.webp" width="1178" height="623" loading="lazy" decoding="async" alt="Attempts to first placement ranged from 3 to 22 with numeric data, 3 to 10 with the overview, and 3 to 11 with both cameras.">
<figcaption>Each dot is one session. Dots stack when sessions finish on the same attempt. All ten sessions in each condition eventually succeeded.</figcaption>
</figure>

**The median attempt number went from 3 to 4 to 4 for the first lift, and from 5 to 5 to 7 for placement.** Adding views produced no consistent reduction in either count in this scene. The overview group did finish 1.5 attempts sooner on average than the numeric group, which included one session that took 22 attempts. The overview-and-wrist sessions opened their paired images 74 times in total.

In **24 of the 30 sessions**, the first attempt to lift the cube 4 cm under hand contact still ended without a verified placement. **84 of the 202 attempts** came *after* the session’s first qualifying lift. The placement count therefore includes work on transport and release as well as the search for a grasp.

> Each controller launch or probe that advanced the simulation counted as one attempt, including launches that stopped at a code error. A placement had to succeed again on replay. The replay was excluded from the count.

## Knowing where the fingers pressed still left several attempts before placement

Astra could see which finger touched which face of the cube, the direction of contact, and how hard it pressed. The tactile pads also reported the load on the sensing area of each finger.

<figure>
<img src="/media/astra-grasp-policy/contact-views.webp" width="964" height="360" loading="lazy" decoding="async" alt="Yellow contact points cluster low on one face of the cube at left. At right, colored markers show contact locations and directions on several fingertips.">
<figcaption>Two contact views Astra opened during the left-hand session. The left image shows where the thumb touched the cube on attempt 2. The right image shows which fingertips touched on attempt 5.</figcaption>
</figure>

<figure>
<img src="/media/astra-grasp-policy/pad-pressure-en.webp" width="850" height="386" loading="lazy" decoding="async" alt="Pressure on three right-hand pads during transport. Only the thumb shows a bright patch. The index and middle finger pads stay dark.">
<figcaption>A tactile viewer renders one instant during a right-hand carry. Brighter cells indicate higher pressure. The thumb, index, and middle fingers all touched the cube, but only the thumb pad registered pressure.</figcaption>
</figure>

**Four of the five sessions that used these signals took 7–16 attempts to complete the placement. The fifth had no verified placement in ten attempts.**

| Observations and instructions | First 4 cm lift | First placement |
|---|---:|---:|
| Right hand · overview and wrist images, plus tactile readings | 4 | 10 |
| Right hand · same inputs, with added guidance for moving the arm | 5 | 7 |
| Left hand · contact positions, directions, and forces | 9 | 16 |
| Left hand · numerical contacts and contact-point images | 8 | 10 |
| Left hand · choose grasp faces in advance and check contact-point images | Unverified | No success in 10 |

Each row is one session. The hand and control instructions also varied, so the counts cannot establish how many attempts tactile readings or images saved on average.

## The cube turned even with three fingers in contact

<figure>
<img src="/media/astra-grasp-policy/cube-contact-forces.webp" width="1160" height="638" loading="lazy" decoding="async" alt="Top view of the same cube. Arrows on the left show horizontal forces from the thumb, index, and middle fingers. Arrows on the right show horizontal forces from the table.">
<figcaption>The thumb (green), index (orange), and middle finger (purple) push on the cube at left. The right panel shows friction from the table at the same instant. Each arrow starts at a contact point. Longer arrows indicate larger forces.</figcaption>
</figure>

The green thumb and the opposing fingers push at different points. When their lines of force are offset, the cube can turn even while all three fingers touch it. In this attempt, the cube turned about 10° on the table.

<figure>
<video controls playsinline preload="metadata" width="1600" height="600" poster="/media/astra-grasp-policy/poster.webp" aria-label="The left Wuji hand carries the cube. The wrist view shows it turning between the fingers before release." src="/media/astra-grasp-policy/success.mp4"></video>
<figcaption>Attempt 10, at the recorded speed. The left panel shows the whole task. Watch the cube’s upper face in the right panel from 7 to 13 seconds.</figcaption>
</figure>

The video shows a **separate, successful left-hand placement**. Measured relative to the wrist from liftoff, the cube had turned **58.4° by first tray support** and **89.6° by the time the fingers began to open**.

<figure>
<img src="/media/astra-grasp-policy/wrist-frames.webp" width="960" height="326" loading="lazy" decoding="async" alt="The same wrist view at 7.00, 10.57, and 13.10 seconds. The cube turns between the fingers as it reaches the tray and the hand begins to open.">
<figcaption>Identical crops from the original recording, near liftoff, first support from the tray, and the command to open the fingers.</figcaption>
</figure>

The cube settled inside the target, so the placement passed. It had already turned more than 58° in the hand before the tray took its weight. **We would exclude this motion from demonstrations of a stable grasp and would not deploy the policy on a physical robot on the strength of this success.**

## First we searched for a hand pose outside Astra

If the cube turned in the hand, could we find a usable hand shape before picking it up? We sampled candidates by varying the wrist’s approach and where the fingers would touch. An optimizer then adjusted the joint angles of each candidate to fit the fingers to the object’s surface.

<figure>
<img src="/media/astra-grasp-policy/early-grasps.webp" width="820" height="362" loading="lazy" decoding="async" alt="Two early search results. On the left, fingertips reach opposite sides of a small cube. On the right, the fingers wrap around the torso of a cat figurine.">
<figcaption>Two poses proposed by the early search and refined by the optimizer. The teal dots mark candidate contact sites on the hand.</figcaption>
</figure>

For a drink can, the search chose an unusual hand shape. All five fingers made contact, and the hand could carry the can to the plate. But the fingers were spread along the height of the can. The tip of the thumb barely pressed against it, while the tip of the ring finger pressed hardest. The weakness of that grasp showed up at release.

<figure>
<img src="/media/astra-grasp-policy/can-grasp-release.webp" width="646" height="302" loading="lazy" decoding="async" alt="Two frames from the same run. On the left, the fingers are spread along the height of the lifted can. On the right, the fingers have opened and the can has tipped off the black plate.">
<figcaption>On the first run, the hand set the can upright on the plate. Opening the fingers straight out knocked it off. The second run used the same grasp and left the can standing by changing how the fingers opened and how the hand withdrew.</figcaption>
</figure>

Across experiments we kept finding physically feasible grasps that looked unlike an ordinary grip and became unstable later in the task. **We decided to stop using optimizers and candidate search to choose grasp poses.** In the experiments that followed, Astra chose where to place its fingers for the object and the task, then revised its pose after the first contact.

## What tools would let Astra choose a pose?

Astra could build its own tools. But designing a way to take measurements for each new object meant a long series of trials before the hand even moved. For a drill that had to tilt after pickup, choosing what to measure was itself a hard problem. We designed the basic tools and gave Astra the job of choosing the grasp. Watching which readings it used to choose its next pose helped us trim and refine the tools.

<figure>
<img src="/media/astra-grasp-policy/grasp-tools-en.webp" width="840" height="878" loading="lazy" decoding="async" alt="Inputs on the left and readings on the right. Mass distribution locates the drill’s center of mass. Gravity and the grip point indicate which way it tends to turn. At two contacts on a slipping can, friction acts upward.">
<figcaption>Three questions behind a grasp. Where is the drill’s weight centered? Which way will gravity turn it about this grip? If the can slips downward, which way does friction act at each finger? Arrows show direction only.</figcaption>
</figure>

In a separate drink-can experiment, Astra chose its own grasp. Its first pose lifted the can, but the can turned about 17° in the hand during transport. Astra **moved the thumb’s support point higher and repositioned the three opposing fingers**. During lift and carry with the revised grasp, the maximum rotation relative to the wrist was **2.31°**. The same grasp was tested through setting the can upright at the target and withdrawing the hand.

## What could the hands hold?

These ten views show the hand after pickup in simulation. All ten objects passed a commanded 20 cm lift, a carry to either side, and a one-second hold. Only the hand supported the objects during the airborne holds and transport.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:0.9rem 0.65rem;margin:1.25em 0">
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-cube.webp" width="520" height="442" loading="lazy" decoding="async" alt="The thumb presses one face of the cube, with two fingers on the other side."><figcaption style="margin-top:0.2em">Small cube</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-cat.webp" width="520" height="442" loading="lazy" decoding="async" alt="The fingers wrap around the figurine’s torso."><figcaption style="margin-top:0.2em">Cat figurine</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-energy-can.webp" width="520" height="442" loading="lazy" decoding="async" alt="The thumb and opposing fingers wrap around the blue can."><figcaption style="margin-top:0.2em">Energy drink can</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-tin.webp" width="520" height="442" loading="lazy" decoding="async" alt="Four digits wrap around the middle of the tin."><figcaption style="margin-top:0.2em">Painted tin</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-cereal-box.webp" width="520" height="442" loading="lazy" decoding="async" alt="The hand grasps opposing faces near the top of the cereal box."><figcaption style="margin-top:0.2em">Cereal box</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-juice-carton.webp" width="520" height="442" loading="lazy" decoding="async" alt="The fingers grasp opposite sides of the upper carton."><figcaption style="margin-top:0.2em">Juice carton</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-rocket.webp" width="520" height="442" loading="lazy" decoding="async" alt="The thumb and opposing fingers support the rocket body."><figcaption style="margin-top:0.2em">Toy rocket</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-truck.webp" width="520" height="442" loading="lazy" decoding="async" alt="The thumb presses the hood while the other fingers support it from below."><figcaption style="margin-top:0.2em">Toy truck</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-apple.webp" width="520" height="442" loading="lazy" decoding="async" alt="The thumb and opposing fingers cup the apple."><figcaption style="margin-top:0.2em">Apple</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-pepper.webp" width="520" height="442" loading="lazy" decoding="async" alt="Several digits make contact around the uneven sides of the pepper."><figcaption style="margin-top:0.2em">Bell pepper</figcaption></figure>
</div>

For the toy truck, the starting position mattered. A grasp on the sides slipped during the lift. For the grasp pictured here, the front of the truck extended past the table edge. The thumb pressed the hood and the other fingers reached underneath.

<figure>
<img src="/media/astra-grasp-policy/bowl-two-hands.webp" width="1080" height="459" loading="lazy" decoding="async" alt="Two views of a water-filled blue bowl at the same instant. Both hands stay clear of the water in the higher view. The lower view shows the fingers supporting the curved exterior from below.">
<figcaption>The bowl took two hands. A few fingertips carried the weight in the first pose. Changing the wrist angles and finger bends together brought the pads of all four fingers on each hand under the lower curve of the bowl.</figcaption>
</figure>

For three objects, the records show both how many poses were compared and which task they had to pass.

| Object | Task checked | Recorded candidates |
|---|---|---|
| Water-filled bowl | Lift with both hands and hold for one second | All three wrist positions in the final comparison passed |
| Cat figurine | Grasp the torso and carry to either side | Of 25 new poses, the 22nd was the first to pass. Poses 23–25 passed too |
| Cordless drill | Tilt and return in the air, carry, and set upright | 31 of 56 candidates passed the final task |

The bowl’s three trials came after we had established how to support its outer wall with both hands. This table counts pose candidates. The earlier cube study counted executions per session up to the first success.

## When the drill tilts 45°, how far does it turn in the hand?

Picking up the drill tested only part of the grasp. The index fingertip had to stay on the trigger while the wrist tipped the nose down **45°** and brought it back to level. The motor stayed off.

<figure>
<video controls playsinline preload="metadata" width="1280" height="608" poster="/media/astra-grasp-policy/drill-poster.webp" aria-label="Full robot on the left and grasp close-up on the right. The hand lifts the cordless drill, tips its nose down, and returns it to level while the index finger stays on the trigger." src="/media/astra-grasp-policy/drill-tilt-return.mp4"></video>
<figcaption>The 15-second video covers the lift, tilt, and return. Around ten seconds in, watch the fingers and handle move together in the right-hand view as the nose tips down. The same grasp then passed the 10 cm carry and set-down.</figcaption>
</figure>

From the end of the squeeze through the return to level, the **maximum rotation of the drill relative to the wrist** was **6.07°** for the first passing candidate and **2.60°** for the one we selected. In the earlier cube task, the cube turned 58° in the hand and still passed the placement test. With the drill, we could also choose among the successful grasps by measuring **how closely the tool followed the wrist**.

## Conclusion

Astra could work out how to pick up simple objects such as cubes and cylinders without a dedicated grasp tool. One cube still passed the placement test after turning 58° in the hand. When we gave Astra a tool that combined sampling and optimization and chose the grasp for it, the quality of the candidates largely determined the outcome, and Astra had little room to improve them. Over more than 100 trials, we reviewed execution logs and refined both the tools and the instructions. With tools to read contact positions and forces, and instructions to revise its pose after the first contact and test it through the final motion, Astra could develop more stable grasps on its own. The tools will need to evolve as Astra does, but the tools, instructions, and results from this study give us a baseline that should help us find the next improvement faster.

### Follow-up research

Adding an overview and close-up views of the hand did not consistently reduce the number of attempts it took to move the cube. How much tactile images of finger pressure helped Astra revise its grasp is also unclear. We may have shown the images at the wrong moment or given too little guidance on how to use them. Astra may also have been able to read contact positions and forces more precisely from the physics engine’s numerical output. In the final experiment, we gave Astra no image input. The model responded faster and used fewer tokens. In follow-up work, we need to keep the task and numerical inputs fixed and test which images, shown at which moments, help Astra choose where to place its fingers and how much force to apply.
