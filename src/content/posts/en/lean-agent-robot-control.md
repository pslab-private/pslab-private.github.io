---
title: "An Attempt to Verify an Agent’s Robot Control with Lean"
description: "Two grasps on the same block, with the same squeeze. Why did only one tip too far? We used Lean to check a proposed grasp before moving, then tried the position the equations suggested."
coverImage: "/media/lean-agent-robot-control/s01.webp"
pubDatetime: 2026-12-14T09:18:21.749Z
tags: ["로보틱스", "물리 시뮬레이션", "Lean"]
draft: false
---

## Same block, same squeeze. Why did only one tip too far?

We picked up a 15 g block twice in simulation. Each time, the thumb pressed on one side and the index and middle fingers on the other. We kept the squeeze target and the friction coefficient of 0.80 fixed. We changed where we placed the hand and how we bent the fingers.

**1.454 seconds** into the lift, one grasp failed with all three fingers still touching the block. It had tilted past our limit of 15°. What changed? Look first at the left leg of the block in F01.

<figure>
<img src="/media/lean-agent-robot-control/g02.webp" alt="Front section of F01. The left leg of the tilted coral block hangs below the dashed starting outline. Yellow dots mark contacts and blue shapes show fingers." width="2160" height="1007" loading="eager" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.55;opacity:1">Both outlines show the same block relative to the hand. White dashes mark the position just after squeezing. The translucent fill shows the block during the lift. Yellow dots mark contacts at that later moment.</figcaption>
</figure>

Now compare the two grasps at their greatest tilt. Each image shows 3D views above matching sections, with the side view on the left and the front view on the right. In **S01**, the green leg stays near the dashed outline. In **F01**, the left leg hangs well below it. Fingers and contacts are projected onto the sections. Select an image to enlarge it.

The **Astra** line describes each test pose as an instruction to the hand. These instructions describe our comparison poses in our own words. The lift result comes from simulation.

<div class="stages" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,max(295px,50% - 9px)),1fr));gap:28px 16px">
<figure>
<img src="/media/lean-agent-robot-control/s01.webp" alt="S01 · Bridge · Successful lift. Side and front views in 3D with matching sections. Place the thumb just left of center, with index and middle opposite." width="1800" height="1548" loading="eager" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S01 · Bridge · Successful lift</strong><br><strong>Astra</strong>　Place the thumb just left of center, with index and middle opposite.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/f01.webp" alt="F01 · Bridge · Failed lift. Side and front views in 3D with matching sections. Place the thumb on the right, opposite index and middle." width="1800" height="1548" loading="eager" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>F01 · Bridge · Failed lift</strong><br><strong>Astra</strong>　Place the thumb on the right, opposite index and middle.</figcaption>
</figure>
</div>

**Could we tell the grasps apart before the hand moved?**

In the [previous post](/en/posts/astra-grasp-policy/), Astra tried picking up an object and used the result to adjust the next pose. This time we wanted to reverse the order. Given an object and a grasp proposed by Astra, could we work out the forces needed to lift it first? We used Lean to check whether the proposed forces met the conditions we had written down.

## Start with the block on the table

<div class="stages" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px">
<figure>
<img src="/media/lean-agent-robot-control/a01.webp" alt="Block on the table" width="1440" height="1080" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1"><strong>1 · Block on the table</strong></figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/a02.webp" alt="Approach with the hand open" width="1440" height="1080" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1"><strong>2 · Approach with the hand open</strong></figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/a03.webp" alt="Close to qpos" width="900" height="720" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1"><strong>3 · Close to qpos</strong></figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/a04.webp" alt="Squeeze with q_ctrl" width="900" height="720" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1"><strong>4 · Squeeze with q_ctrl</strong></figcaption>
</figure>
</div>

We distinguished **closing from squeezing**. The joint angles in `qpos` specify how far to close the fingers. The next command, `q_ctrl`, gives the angles the motors try to reach. The block stops the fingers short. The remaining angle difference produces torque, pressing the fingers against the sides so friction can support the weight.

The third and fourth frames look almost identical. In the third, the thumb had yet to make contact. In the fourth, we measured about 0.61 N of thumb pressure against the block. Location mattered too. We allowed the center and nearby sides of the rounded pads. A grasp that relied on the fingertip or the nail side failed.

**A lift counted as a success only if the grasp also withstood all six pulls.** Gravity always pointed down. The wrist rose 100 mm in 0.8 seconds and held for one second. We then pulled the block forward, backward, left, right, up and down. Before each pull, we restored the state at the end of the hold. We kept the wrist target fixed and applied the force at the center of mass for one second.

## How much upward force does the hand need?

Holding the 15 g block still in the air takes 0.147 N upward. To speed up on the way up, the hand has to support the weight and accelerate the block. Taking upward as positive gives us the following equation.

<div style="margin:1.25em 0;padding:.85em 1em;border-left:3px solid var(--accent);background:var(--surface-accent);font-variant-numeric:tabular-nums;line-height:1.85;overflow-wrap:anywhere">
<strong>Upward force from the hand</strong> = mass × (gravitational acceleration + upward acceleration) − upward component of the external force<br>At peak upward acceleration　0.015 × (9.81 + 0.902) ≈ <strong>0.161 N</strong>
</div>

<figure>
<img src="/media/lean-agent-robot-control/p09.webp" alt="The 15 g block needs up to 0.161 N during the rise, 0.147 N at rest and 0.154 N during a downward pull." width="1980" height="909" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1">The downward pull is one of six directions. Holding the block at the same height requires enough extra force to counter the pull.</figcaption>
</figure>

The hand briefly needs less force while slowing to a stop. A downward pull increases the load. We kept the wrist still and calculated the pull from the peak acceleration of a hypothetical smooth 50 mm move in 0.8 seconds. That gives 0.451 m/s², or about 0.0068 N for 15 g.

Could the thumb and the opposing fingers simply split the load in half?

## Why would the thumb push down during a lift?

Look at S01 from the side. The thumb presses higher up than the index and middle fingers. Try holding a book between your hands and pressing in from the sides, one hand higher than the other. Even if both hands press equally, the book wants to turn. The same thing happens here.

<figure>
<img src="/media/lean-agent-robot-control/p07.webp" alt="Side view of S01. The two sides are 27 mm apart and the presses differ in height by 6.71 mm. The index and middle fingers push up with 0.236 N and the thumb pushes down with 0.075 N." width="1980" height="1161" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1">One feasible distribution at the three planned contacts during peak upward acceleration. Yellow arrows show the squeeze and green arrows show vertical friction on the block.</figcaption>
</figure>

To keep the block from turning, we need a downward adjustment at the thumb and an upward one at the other fingers. Starting from an even split, how much force should we shift?

In this diagram each side presses with 0.626 N. The forces act at heights 6.71 mm apart, creating a turning effect, or moment. The vertical forces that counter it act on faces 27 mm apart.

<div style="margin:1.25em 0;padding:.85em 1em;border-left:3px solid var(--accent);background:var(--surface-accent);font-variant-numeric:tabular-nums;line-height:1.85;overflow-wrap:anywhere">
Moment from the squeeze ≈ 0.626 N × 6.71 mm<br>Load to shift between sides ≈ (0.626 × 6.71) / 27 ≈ <strong>0.156 N</strong><br>Upward force at the thumb ≈ 0.161 / 2 − (0.626 × 6.71) / 27 ≈ <strong>−0.075 N</strong>
</div>

The negative sign tells us the direction. In this distribution, **the thumb pushes down with 0.075 N while the other two fingers push up with 0.236 N**. Together they leave the 0.161 N we calculated earlier. These numbers describe possible forces during the rise. We measured the squeeze earlier, before the lift.

## How do we check an agent’s proposed grasp with Lean?

Given the object and hand pose, we locate the planned pad contacts. A numerical calculation finds a possible force vector at each point. Lean takes those numbers, recomputes the total force and moment, and checks the friction and joint torque limits.

We let vertical and sideways friction share a budget. Here’s what that looks like at the thumb in S01.

<div style="margin:1.25em 0;padding:.85em 1em;border-left:3px solid var(--accent);background:var(--surface-accent);font-variant-numeric:tabular-nums;line-height:1.85;overflow-wrap:anywhere">
Magnitude of vertical friction + magnitude of sideways friction ≤ friction coefficient × normal force<br>0.075 + 0.004 ≤ 0.80 × 0.626　<strong>About 0.079 N ≤ 0.501 N</strong>
</div>

Then came a surprise. **F01, the grasp that tipped too far, also had a force distribution that met all these conditions.** Finding forces the fingers could exert left a question open. When the table stopped supporting the block, how would the fingers actually share its weight?

## The difference appeared in the top view

We kept the squeeze and contact locations fixed and allowed each finger to **add only upward force**. Could the fingers take over the load that way without turning the block?

<figure id="contact-plan">
<img src="/media/lean-agent-robot-control/p02.webp" width="1980" height="1152" alt="Top view of the planned contacts. In S01 the two midpoints bracket the center of mass. In F01 both are on its right." loading="lazy" decoding="async" style="margin:0">
<figcaption>A simplified top view. Yellow dots mark planned contacts and the white cross marks the center of mass. The thick segment connects the midpoints of the two thumb and finger pairs.</figcaption>
</figure>

When the thumb and index finger lift equally, the pair acts as though it were lifting at the midpoint of its contacts. The same applies to the thumb and middle finger. The two faces of this block are equally far from the center of mass. Changing the share carried by each pair moves the effective support point between the midpoints.

In S01 the midpoints sit 9.59 mm to the left and 2.68 mm to the right of the center of mass. We can choose a split that supports the center. In F01 **even the nearer midpoint is 2.419 mm to the right, and the farther one is 13.721 mm to the right**. Both pairs tend to turn the block the same way.

Let `a` be the additional force per finger in the thumb–middle pair, and `b` the additional force per finger in the thumb–index pair. Each pair has two fingers, so we double the distance to its midpoint. With distances in μm, zero moment requires the following equation.

<div style="margin:1.25em 0;padding:.85em 1em;border-left:3px solid var(--accent);background:var(--surface-accent);font-variant-numeric:tabular-nums;line-height:1.85;overflow-wrap:anywhere">
<strong>4,838 × a + 27,442 × b = 0</strong><br>With a ≥ 0, b ≥ 0 and a + b &gt; 0
</div>

However we split a positive load, the left side stays positive. We wrote that claim in Lean using integer forces in μN.

```lean
theorem noBalance (a b : Int)
    (ha : 0 ≤ a) (hb : 0 ≤ b) (load : 0 < a + b) :
    4838 * a + 27442 * b ≠ 0 := by
  omega
```

The conclusion is specific. **At these contact locations, adding upward force alone cannot balance the block.** Fingers can flex, contacts can move and sideways forces can change. Other ways to balance the block may become available. We therefore deferred poses that failed this check.

Before motion, we checked the force distributions for eight loads covering peak acceleration, peak deceleration and the six pulls. We also wrote down what would count as one successful simulated lift. Here `ready` covers preparation and squeezing, `raised` covers the rise and hold, and `holds` says whether the grasp lasted through each pull.

```lean
def liftSuccess (ready raised : Prop)
    (holds : Fin 6 → Prop) : Prop :=
  ready ∧ raised ∧ ∀ direction, holds direction
```

We checked both examples in [Lean 4.35.0](https://github.com/leanprover/lean4/releases/tag/v4.35.0). The [integer arithmetic tactic `omega`](https://lean-lang.org/doc/reference/latest/Tactic-Proofs/Tactic-Reference/) proves that the first equation is inconsistent under its assumptions. Simulation supplies the observations in the second example.

<details style="margin:1.4em 0;padding:.9em 1em;border:1px solid var(--border);border-radius:.6em">
<summary style="cursor:pointer;font-weight:650">Contact positions, squeezing and the eight load calculations</summary>

- We took z₀ at the highest point of the rounded pad. With y pointing out from the inner face of the finger, a contact must satisfy y &gt; √(x² + (z − z₀)²). The contact normal must also point predominantly in that direction. This geometric approximation excludes the tip and nail side.
- The fingers opposite the thumb shared its 0.70 N squeeze target equally when setting the motor commands. Each target served as an upper bound when allocating forces. At each joint we compared stiffness K × (q_ctrl − qpos) with the sum of the torques needed to support the finger and apply contact forces.
- With distance D, duration T and progress u = t/T, we used position D(10u³ − 15u⁴ + 6u⁵). Velocity and acceleration vanish at both ends. Differentiating twice gives a peak acceleration magnitude of 10D/(√3 T²). The 100 mm lift and hypothetical 50 mm move give 0.902 and 0.451 m/s² respectively.
- The contact forces sum to Σfᵢ = m(a − g) − F<sub>ext</sub>, where a is the target acceleration and g points downward. If rᵢ runs from the center of mass to each contact, moment balance requires Σ(rᵢ × fᵢ) = 0. In the side view we used the contact heights of the index and middle fingers weighted by their respective normal forces.
- When the two faces are at different distances from the center of mass, let the thumb contact be (xₜ, yₜ) and an opposing contact (xᵢ, yᵢ). For yₜ &gt; 0 &gt; yᵢ, their connecting segment crosses y = 0 at cᵢ = (yₜ xᵢ − xₜ yᵢ) / (yₜ − yᵢ). Adding only upward forces requires min cᵢ ≤ 0 ≤ max cᵢ. For the equally spaced faces in these plans, this reduces to cᵢ = (xₜ + xᵢ) / 2.

</details>

## How did the predictions fare on 76 new grasps?

We varied wrist positions and finger angles to make **76 grasp poses across 12 objects**. Every object weighed 15 g and the friction coefficient stayed at 0.80. Before trying each pose, we recorded whether it passed the Lean checks or was deferred.

We simulated all 76 poses, including every one we deferred. Trying only the selected poses would hide **how many good grasps we missed**. This measures how well the check selected from a given set of poses. Measuring Astra’s own success rate would require poses generated by Astra.

<details style="margin:1.4em 0;padding:.9em 1em;border:1px solid var(--border);border-radius:.6em">
<summary style="cursor:pointer;font-weight:650">What counts as one successful lift in simulation?</summary>

The open hand must clear the block during approach and stay clear of the table. We allowed up to 0.025 rad of joint error at the end of closing. The block must stay on the table through the squeeze. After squeezing, we required a measured normal force above 0.01 N at the thumb and at least one opposing finger.

The wrist rises 100 mm, but the block can slip a little. The block must remain at least 90 mm above its starting height for one second and withstand all six pulls. More than 10 mm of relative motion or 15° of rotation since squeezing fails the lift. During each pull we allowed another 5 mm and 5° relative to the start of that pull, with at most 1 mm of wrist error. We checked for contacts outside the planned pads every 2 ms. These are the task limits we chose for this experiment.

</details>

In simulation, 40 lifts succeeded and 36 failed. With the midpoint check, we **selected 38 of the 40 successes** and **deferred 34 of the 36 failures**. The decisions matched the outcomes in **72 of 76 cases (94.7%)**.

| Question | Geometry and forces | With midpoint check |
| --- | ---: | ---: |
| Of the selected poses, how many worked? (precision) | 39/58 · 67.2% | **38/40 · 95.0%** |
| Of the 40 poses that worked, how many did we find? (recall) | 39/40 · 97.5% | **38/40 · 95.0%** |
| Selected but failed | 19 | **2** |
| Deferred but succeeded | 1 | **2** |

The two 95% figures start from different lists. Of the **40 poses we selected**, two failed. Of the **40 poses that worked**, two would have been missed. Adding the midpoint check screened out 17 more failures at the cost of missing one more success.

### Where did the two false approvals go wrong?

The two failures we selected were on an octagonal ring and a disc. In both cases the ring finger made good contact within the pad when we squeezed. The contact location shifted as the hand lifted and held the object.

<figure>
<img src="/media/lean-agent-robot-control/p05.webp" alt="The ring finger margin changed from +6.32 and +6.33 mm after squeezing to −0.61 and −4.07 mm on the ring and disc respectively." width="1980" height="900" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1">The margin is the pad-facing coordinate minus the radius from the central axis. A negative value puts the contact outside the allowed region. Arrows compare two instants.</figcaption>
</figure>

At the first crossing the contact normal still pointed in an acceptable direction. In both cases the issue was **which part of the ring finger was touching the object**.

Two deferred grasps worked. On the bottle, squeezing created a ring finger contact that the plan had missed. On the trapezoid, the planned interval missed the center by 0.11 mm. Recomputing the interval from the multiple contacts after squeezing put the center inside. We left the original predictions unchanged.

## How much CPU time does one precheck take?

For F01, the failed grasp in the opening comparison, deciding to defer took about **116 ms** of CPU time. Simulating the same pose directly took **1,125 ms** to confirm the failure. The 1.454 seconds earlier measured time passing in the simulated world as the block tipped.

Both columns use the same poses in each row. All times are **mean CPU time per pose**.

| Poses compared | Precheck alone | Direct simulation |
| --- | ---: | ---: |
| **36 deferred** | **113 ms** | **2,456 ms** |
| 40 selected | 120 ms | 3,216 ms |
| All 76 | 116 ms | 2,856 ms |

For deferred poses, we could stop after 113 ms on average, at the cost of missing two successes. Selected poses still need simulation, so screening adds about 120 ms each.

<details style="margin:1.4em 0;padding:.9em 1em;border:1px solid var(--border);border-radius:.6em">
<summary style="cursor:pointer;font-weight:650">Where did the time go?</summary>

We originally started Lean separately for the force and midpoint conditions and checked the same formulas again each time. Compiling the formulas and proofs ahead of time and keeping one checker running reduced Lean execution and data transfer from about 80 ms to 1.6 ms per pose on the same 76 inputs. Every decision stayed the same.

The table includes placing the hand and object, checking for collisions and finding contact forces. That preparation alone averaged 114 ms. Both methods built a fresh scene for each pose. We divided checker startup and shutdown evenly across 76 poses. Starting a fresh checker for each pose raised the mean precheck cost to 194 ms.

We excluded pose generation, image rendering and initial compilation. We timed the precheck three times per pose and direct simulation once. Timings depend on the machine and workload.

</details>

## Back to the first block

In F01 the middle finger clearly pressed on the left of the block. Why did the left leg still drop? We had to distinguish where one finger touched from where a pair of fingers supported the weight.

We went back to the **planned contacts before the fingers closed**. In the [top view](#contact-plan), take the white cross at the center of mass as zero. The middle finger sits 3.405 mm to the left, but the thumb sits 8.243 mm to the right. Equal upward forces from the pair act at **(−3.405 + 8.243) / 2 = +2.419 mm**. Even with the leftmost finger, the support point is already on the right.

The index finger lies farther right at +19.199 mm. Paired with the thumb, it gives a midpoint of +13.721 mm. Even shifting the entire share of the index finger to the middle finger would leave the support to the right of center. That suggested changing where the hand landed.

We **moved the whole hand about 8 mm to the left** to center the interval between those midpoints. Finger angles, squeeze command and friction stayed the same.

<div class="stages" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,max(295px,50% - 9px)),1fr));gap:28px 16px">
<figure>
<img src="/media/lean-agent-robot-control/f01.webp" alt="F01 · Bridge · Failed lift. Side and front views in 3D with matching sections. Place the thumb on the right, opposite index and middle." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>F01 · Bridge · Failed lift</strong><br><strong>Astra</strong>　Place the thumb on the right, opposite index and middle.<br><strong class="lean-deferred">Lean</strong>　Deferred. Both pairs support only the right side.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/r01.webp" alt="R01 · Retry · Successful lift. Side and front views in 3D with matching sections. Keep the finger angles and move the entire hand to the left." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>R01 · Retry · Successful lift</strong><br><strong>Astra</strong>　Keep the finger angles and move the entire hand to the left.<br><strong class="lean-pass">Lean</strong>　Pass. The midpoints are equally spaced on opposite sides of center.</figcaption>
</figure>
</div>

The new pose, R01, passed the midpoint check and all eight load checks. When we tried it, the block held through all six pulls. We ran this retry separately after scoring the 76 poses.

For Astra’s next attempt we can give a specific suggestion. If even the leftmost pair cannot support the center, try moving the hand left. A trial still has to show whether the contacts stay on the pads throughout the lift.

## 24 successful grasps

We picked two poses per object from the 40 successful simulated lifts. Compare what happens when we move the thumb or change the fingers opposite it. Look for **the bottle in S15 and the trapezoid in S24**. Both succeeded despite being deferred by the precheck.

<div class="stages" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,max(295px,50% - 9px)),1fr));gap:28px 16px">
<figure>
<img src="/media/lean-agent-robot-control/s01.webp" alt="S01 · Bridge · Successful lift. Side and front views in 3D with matching sections. Place the thumb just left of center, with index and middle opposite." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S01 · Bridge · Successful lift</strong><br><strong>Astra</strong>　Place the thumb just left of center, with index and middle opposite.<br><strong class="lean-pass">Lean</strong>　Pass. The two pairs support opposite sides of center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s13.webp" alt="S13 · Bridge · Successful lift. Side and front views in 3D with matching sections. Set the thumb right of center, with middle and ring opposite." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S13 · Bridge · Successful lift</strong><br><strong>Astra</strong>　Set the thumb right of center, with middle and ring opposite.<br><strong class="lean-pass">Lean</strong>　Pass. The thumb and ring finger support the left side.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s02.webp" alt="S02 · Brick · Successful lift. Side and front views in 3D with matching sections. Center the thumb and spread the index, middle and ring fingers." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S02 · Brick · Successful lift</strong><br><strong>Astra</strong>　Center the thumb and spread the index, middle and ring fingers.<br><strong class="lean-pass">Lean</strong>　Pass. The three midpoints span the center of mass.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s14.webp" alt="S14 · Brick · Successful lift. Side and front views in 3D with matching sections. Place thumb, index and middle at nearly the same height." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S14 · Brick · Successful lift</strong><br><strong>Astra</strong>　Place thumb, index and middle at nearly the same height.<br><strong class="lean-pass">Lean</strong>　Pass. Three fingers can balance all eight loads.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s03.webp" alt="S03 · Bottle · Successful lift. Side and front views in 3D with matching sections. Place the thumb a little higher than the middle and ring fingers." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S03 · Bottle · Successful lift</strong><br><strong>Astra</strong>　Place the thumb a little higher than the middle and ring fingers.<br><strong class="lean-pass">Lean</strong>　Pass. Sharing the load between middle and ring balances the bottle.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s15.webp" alt="S15 · Bottle · Successful lift. Side and front views in 3D with matching sections. Raise the thumb and place index, middle and ring opposite." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S15 · Bottle · Successful lift</strong><br><strong>Astra</strong>　Raise the thumb and place index, middle and ring opposite.<br><strong class="lean-deferred">Lean</strong>　Deferred. The planned ring finger contact was missing.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s04.webp" alt="S04 · Hexagonal prism · Successful lift. Side and front views in 3D with matching sections. Set the thumb high and press the opposite face with three fingers." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S04 · Hexagonal prism · Successful lift</strong><br><strong>Astra</strong>　Set the thumb high and press the opposite face with three fingers.<br><strong class="lean-pass">Lean</strong>　Pass. The forces can offset the turning effect of the height gap.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s16.webp" alt="S16 · Hexagonal prism · Successful lift. Side and front views in 3D with matching sections. Line up the thumb, middle and ring at similar heights." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S16 · Hexagonal prism · Successful lift</strong><br><strong>Astra</strong>　Line up the thumb, middle and ring at similar heights.<br><strong class="lean-pass">Lean</strong>　Pass. The two pair midpoints bracket the center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s05.webp" alt="S05 · Spool · Successful lift. Side and front views in 3D with matching sections. Set the thumb a little higher than the opposing middle and ring." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S05 · Spool · Successful lift</strong><br><strong>Astra</strong>　Set the thumb a little higher than the opposing middle and ring.<br><strong class="lean-pass">Lean</strong>　Pass. The support interval covers the center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s17.webp" alt="S17 · Spool · Successful lift. Side and front views in 3D with matching sections. Set the thumb high on the left, with index and middle lower." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S17 · Spool · Successful lift</strong><br><strong>Astra</strong>　Set the thumb high on the left, with index and middle lower.<br><strong class="lean-pass">Lean</strong>　Pass. All eight loads balance despite the height gap.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s06.webp" alt="S06 · House · Successful lift. Side and front views in 3D with matching sections. Center the thumb and fan the other three fingers out lower down." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S06 · House · Successful lift</strong><br><strong>Astra</strong>　Center the thumb and fan the other three fingers out lower down.<br><strong class="lean-pass">Lean</strong>　Pass. The three pairs can support the center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s18.webp" alt="S18 · House · Successful lift. Side and front views in 3D with matching sections. Place the thumb right of center opposite middle and ring." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S18 · House · Successful lift</strong><br><strong>Astra</strong>　Place the thumb right of center opposite middle and ring.<br><strong class="lean-pass">Lean</strong>　Pass. The thumb and ring can support the left side.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s07.webp" alt="S07 · Knob · Successful lift. Side and front views in 3D with matching sections. Oppose the thumb with ring on the left and middle on the right." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S07 · Knob · Successful lift</strong><br><strong>Astra</strong>　Oppose the thumb with ring on the left and middle on the right.<br><strong class="lean-pass">Lean</strong>　Pass. Sharing the weight between the pairs can balance the knob.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s19.webp" alt="S19 · Knob · Successful lift. Side and front views in 3D with matching sections. Place the thumb high in the middle and spread index, middle and ring." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S19 · Knob · Successful lift</strong><br><strong>Astra</strong>　Place the thumb high in the middle and spread index, middle and ring.<br><strong class="lean-pass">Lean</strong>　Pass. The three midpoints fall on both sides of center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s08.webp" alt="S08 · Octagonal ring · Successful lift. Side and front views in 3D with matching sections. Align thumb, index and middle at nearly the same height." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S08 · Octagonal ring · Successful lift</strong><br><strong>Astra</strong>　Align thumb, index and middle at nearly the same height.<br><strong class="lean-pass">Lean</strong>　Pass. The three fingers can balance all eight loads.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s20.webp" alt="S20 · Octagonal ring · Successful lift. Side and front views in 3D with matching sections. Place the thumb slightly higher than the opposing middle and ring." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S20 · Octagonal ring · Successful lift</strong><br><strong>Astra</strong>　Place the thumb slightly higher than the opposing middle and ring.<br><strong class="lean-pass">Lean</strong>　Pass. The midpoints bracket the center of the ring.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s09.webp" alt="S09 · Dumbbell · Successful lift. Side and front views in 3D with matching sections. Center the thumb and spread the index and ring apart around the middle." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S09 · Dumbbell · Successful lift</strong><br><strong>Astra</strong>　Center the thumb and spread the index and ring apart around the middle.<br><strong class="lean-pass">Lean</strong>　Pass. The outermost midpoints bracket the center of mass.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s21.webp" alt="S21 · Dumbbell · Successful lift. Side and front views in 3D with matching sections. Place the thumb left of center, with index and middle lower." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S21 · Dumbbell · Successful lift</strong><br><strong>Astra</strong>　Place the thumb left of center, with index and middle lower.<br><strong class="lean-pass">Lean</strong>　Pass. The thumb and index can support the right side.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s10.webp" alt="S10 · Disk · Successful lift. Side and front views in 3D with matching sections. Face the thumb with middle on the right and ring on the left." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S10 · Disk · Successful lift</strong><br><strong>Astra</strong>　Face the thumb with middle on the right and ring on the left.<br><strong class="lean-pass">Lean</strong>　Pass. The two pairs can support the disk at its center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s22.webp" alt="S22 · Disk · Successful lift. Side and front views in 3D with matching sections. Place thumb, index and middle at almost the same height." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S22 · Disk · Successful lift</strong><br><strong>Astra</strong>　Place thumb, index and middle at almost the same height.<br><strong class="lean-pass">Lean</strong>　Pass. The forces stay within all three friction limits.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s11.webp" alt="S11 · T-block · Successful lift. Side and front views in 3D with matching sections. Set the thumb right of center, with index and middle opposite." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S11 · T-block · Successful lift</strong><br><strong>Astra</strong>　Set the thumb right of center, with index and middle opposite.<br><strong class="lean-pass">Lean</strong>　Pass. The thumb and middle midpoint reaches left of center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s23.webp" alt="S23 · T-block · Successful lift. Side and front views in 3D with matching sections. Raise the thumb slightly and spread the middle and ring fingers." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S23 · T-block · Successful lift</strong><br><strong>Astra</strong>　Raise the thumb slightly and spread the middle and ring fingers.<br><strong class="lean-pass">Lean</strong>　Pass. Sharing the load between middle and ring covers the center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s12.webp" alt="S12 · Trapezoid · Successful lift. Side and front views in 3D with matching sections. Center the thumb and spread the index, middle and ring fingers." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S12 · Trapezoid · Successful lift</strong><br><strong>Astra</strong>　Center the thumb and spread the index, middle and ring fingers.<br><strong class="lean-pass">Lean</strong>　Pass. The outermost midpoints span the center.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s24.webp" alt="S24 · Trapezoid · Successful lift. Side and front views in 3D with matching sections. Set the thumb on the right, opposite middle and ring." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S24 · Trapezoid · Successful lift</strong><br><strong>Astra</strong>　Set the thumb on the right, opposite middle and ring.<br><strong class="lean-deferred">Lean</strong>　Deferred. Even the leftmost midpoint falls right of center.</figcaption>
</figure>
</div>

## What should we try next?

Both S12 and S24 held the same trapezoidal block through all six pulls. In S24, though, the block slipped and rotated more in the hand. **What would help us hold the same object more steadily?**

We plan to compare two approaches. We could tighten the limits on slip and rotation when screening existing poses. Or we could guide Astra as it generates a pose by suggesting where to place each finger. We'll try both approaches on the same objects and measure how much slip and rotation decrease and how many usable poses each approach leaves us with.

We also want to check a wider range of grasps. So far, the finger pads have pressed against opposite sides of the object. When we wrap a hand around a cup, **several finger segments and the palm touch it together**. How much of the weight does each contact carry? We'd like to use Lean to check the balance of forces in these grasps before the hand moves.

Our ultimate goal is to express the physics engine’s contact and friction calculations in Lean and build a mathematical model that predicts **how far the object will slip and how much it will rotate in the hand** over a time interval *t*.
