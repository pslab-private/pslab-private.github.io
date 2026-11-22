---
title: "UDM’s Task Composition System"
description: "Move the arm while closing the gripper, then advance once both finish. A successful run and a timeout show how UDM composes skills into robot tasks."
coverImage: "/media/robotics-task-skills/panda-cover.webp"
pubDatetime: 2026-11-22T07:05:01.046Z
tags: ["로보틱스", "물리 시뮬레이션", "MuJoCo"]
draft: false
---

Suppose a robot needs to move a box. Its gripper can open while the arm approaches, but closing should wait until the hand is in position. Even after the fingers close, the robot still needs to check that it has the box before carrying it away. Designing this job means deciding **which actions can overlap** and **what the robot must observe before it moves on**. In UDM, a **task** captures those dependencies, and each **skill** defines an action and how to tell when it has finished.

<figure>
<img src="/media/robotics-task-skills/panda-cover.webp" width="1280" height="720" decoding="async" alt="A simulated Franka Panda with its arm extended over a checkerboard floor">
<figcaption>UDM simulation still from a run that moves a Franka Panda arm and operates its empty gripper.</figcaption>
</figure>

## 1. Building a task from skills

A skill is a unit of execution, such as moving an arm to a target pose or changing the gripper opening. It reads the state it needs, produces commands for the targets it controls, and decides when it is done based on what it observes. A task arranges skills and subtasks in a tree. A **serial group** starts its next step once the preceding step has succeeded and finished cleanup. A **parallel group** activates its branches together and waits for all of them to succeed.

A task for moving a box could use this structure.

| Order | Composition                                             | Condition for advancing                                   |
| ----- | ------------------------------------------------------- | --------------------------------------------------------- |
| 1     | Open the gripper while the arm approaches the pick pose | The arm reaches the target pose and the gripper is open   |
| 2     | Close the gripper and verify the grasp                  | The grasp skill meets the application's success condition |
| 3     | Move the arm to the placement pose                      | The arm reaches the target pose                           |
| 4     | Open the gripper, then withdraw the arm                 | Release and withdrawal finish in order                    |

The observations used to verify a grasp are part of the skill's design. They could include contact with the object or motion of the object itself. Observing that the fingers have reached a target opening tells you little about whether the object is still in the hand.

## 2. When parallel actions finish at different times

We recorded a UDM simulation with an **empty gripper** to isolate the timing of parallel execution. The arm movement and gripper-closing skills activate together. The closing skill has a configured delay and begins moving the fingers at **0.700 s**. The gripper finishes closing at **0.926 s**, and the arm reaches its target at **2.000 s**. While the arm is still moving, the completed closing skill issues no new commands. Once both branches finish at **2.000 s**, the next skill opens the gripper.

<figure>
<video controls playsinline preload="metadata" width="1280" height="832" poster="/media/robotics-task-skills/panda-success-poster.webp" aria-label="Successful UDM run. Arm movement and gripper closing overlap, then the gripper opens and the arm returns." src="/media/robotics-task-skills/panda-success.mp4"></video>
<figcaption><strong>UDM simulation footage · successful run.</strong> Move the arm while closing the empty gripper, then open the gripper and return the arm. Playback is at half speed. The on-screen clock shows simulation time.</figcaption>
</figure>

<figure>
<img src="/media/robotics-task-skills/timeline-en.webp" width="1120" height="458" loading="lazy" decoding="async" alt="UDM run timeline showing the gripper closing at 0.926 seconds and opening only once the arm finishes moving at 2.000 seconds">
<figcaption>Timeline drawn from the UDM run record. An early-finishing branch may have to wait before the next serial step can start.</figcaption>
</figure>

The arm and gripper can command different actuators on the same robot. UDM has each skill declare its command targets in advance and checks for conflicts before execution when parallel branches claim the same target. In a serial group, a skill can take over a target once its predecessor finishes. In the video, closing and opening take turns controlling the same gripper.

## 3. Observation and control proceed one interval at a time

Each active skill reads the simulator's confirmed state and proposes its next control input. The runner checks that commands stay within the declared targets and combines the inputs from active skills. The application applies that input and advances physics by one control interval. The runner then makes its next decision from the newly confirmed state. Skills in the same parallel group share that boundary.

Completion also depends on observations. In the video, the arm movement finishes when the joints are close to their targets and moving slowly enough. The simulator can retain the last command, so the application explicitly handles control handoff or sets a neutral actuator input when needed. An earlier article covers how a motion reference becomes a tracking command. [traj + tracking: From Path Planning to Motion](/en/posts/traj-tracking/)

## 4. When the gripper runs out of time

We ran the same motion with a **0.800 s** limit on the closing skill. UDM measures that limit in simulation time from the skill's activation. The fingers started moving at **0.700 s** as before, but the skill failed at **0.800 s** because it had yet to meet its completion condition. UDM cancelled the arm movement that was still in progress. The later gripper-opening and arm-return steps never started.

<figure>
<video controls playsinline preload="metadata" width="1280" height="832" poster="/media/robotics-task-skills/panda-timeout-poster.webp" aria-label="UDM timeout run. Gripper closing fails at 0.800 seconds, and arm movement and downstream steps are cancelled." src="/media/robotics-task-skills/panda-timeout.mp4"></video>
<figcaption><strong>UDM simulation footage · deliberate timeout.</strong> Motion plays at half speed. The final still shows the run result at 0.800 s.</figcaption>
</figure>

The run record distinguishes the failed closing skill from the cancelled skills. The runner cleans up the skills it started. The application can then decide whether to hold position, withdraw, or retry based on the failure reason and last observed state. With the same task structure, changing a skill's observations or time limit can change where the run ends. When building a task, define **what the robot must observe before it can advance** along with the order of operations.

## References

- **Adapted from UDM.** The task tree, skill command targets, execution boundaries, and status records are based on UDM's task design and execution records.
- **UDM simulation images and footage.** The cover and both videos were rendered directly from UDM's MuJoCo 4.0.1 simulation. The timeline uses status transition times recorded during the successful run.
- **Robot model.** Model provenance and licensing are available from the [Franka Emika Panda model in MuJoCo Menagerie](https://github.com/google-deepmind/mujoco_menagerie/tree/main/franka_emika_panda).
