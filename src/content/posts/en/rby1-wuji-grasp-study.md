---
title: "Does a wrist camera help a robot hold on to a cube?"
description: "We asked Codex to move a red cube onto a tray 30 times. We compared how many tries it took with and without pictures, then looked at the moments when the cube slipped."
coverImage: "/media/rby1-wuji-grasp-study/cover.webp"
pubDatetime: 2026-11-26T04:01:27.075Z
tags: ["로보틱스", "물리 시뮬레이션", "MuJoCo"]
draft: false
---

## Moving a red cube onto a blue tray

The robot picked up a red cube. Three fingers were touching it, yet the cube slipped out as the hand moved sideways. We looked at how much a picture from the wrist helped coding agents fix problems like this one.

We gave Codex the same job 30 times in a UDM simulation. Each fresh agent wrote the code from scratch, checked what happened, and revised its code. The agent behind the video below wrote its code **without seeing a single picture**. We ran the finished code again and filmed it from an angle chosen for readers.

<figure>
<video controls playsinline preload="metadata" width="640" height="480" poster="/media/rby1-wuji-grasp-study/success-poster.webp" aria-label="The right hand lifts a red cube, carries it over a blue tray, opens and withdraws." src="/media/rby1-wuji-grasp-study/success.mp4"></video>
<figcaption>Agent 26’s successful run, shown at normal speed. The right hand carried the cube for four seconds. After the fingers let go, the cube came to rest 2.45 cm from the center of the tray.</figcaption>
</figure>

### The robot and the objects on the table

The cube started about 27 cm from the center of the tray, measured horizontally. The sizes and weights below are for the robot and objects in the simulation.

| Photo | Robot or object | Size and other details |
|---|---|---|
| <img src="/media/rby1-wuji-grasp-study/robot.webp" width="96" alt="RB-Y1 M with two arms and a wheeled base"> | **RB-Y1 M** · 7 degrees of freedom per arm, 6 torso joints | 158.05 kg including both hands |
| <img src="/media/rby1-wuji-grasp-study/hand.webp" width="96" alt="Five fingers of the gloved right Wuji Hand"> | **Wuji Hand 2.1** · 5 fingers and 20 joints on each hand | 0.709 kg per hand, one on each wrist |
| <img src="/media/rby1-wuji-grasp-study/cube.webp" width="96" alt="Red cube"> | **Cube** · 51.85 g | Size **47 × 47 × 47 mm** |
| <img src="/media/rby1-wuji-grasp-study/table.webp" width="96" alt="Square table on four legs"> | **Table** · 60 × 60 cm top | Fixed to the floor, with the top 75 cm high |
| <img src="/media/rby1-wuji-grasp-study/tray.webp" width="96" alt="Blue tray with low side walls"> | **Tray** · 40 × 30 × 5 cm outside | We set the target within 4 cm of the center |

## An overview, no pictures, or an overview plus the wrist

The two cameras captured **the same moment** just after agent 12’s robot picked up the cube. The overview shows the remaining distance to the tray. The wrist picture shows the cube between the thumb and the fingers opposite it.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:1rem">
<figure>
<img src="/media/rby1-wuji-grasp-study/overview.webp" width="640" height="480" loading="lazy" decoding="async" alt="Oblique overview of the right arm, table and tray">
<figcaption>We fixed the overview camera outside the robot. It captured the arm and the tray in the same frame.</figcaption>
</figure>
<figure>
<img src="/media/rby1-wuji-grasp-study/wrist.webp" width="640" height="480" loading="lazy" decoding="async" alt="The same instant from the thumb side of the wrist, with the cube between the fingers">
<figcaption>The wrist camera looked across the fingertips from the thumb side. The picture tilted with the wrist.</figcaption>
</figure>
</div>

| Condition | What we gave the agent |
|---|---|
| Overview | Position, speed and a record of what touched what, plus an overview photo |
| No images | The same records, in numbers and text only |
| Overview + wrist | The same records, plus two labeled pictures taken at the same instant |

In the two conditions with cameras, the recorder took a picture at the start and end of each run. Agents chose which moments to photograph in between and put those requests in their code. Agent 27 requested a snapshot just as the fingers closed around the cube. After its third and fourth attempts, it opened the wrist pictures taken at that moment.

The robot and the cube always started in the same positions. Each agent chose which hand or hands to use and how to pick up the cube. Both cameras took 640 × 480 pictures. The wrist camera covered 64° from top to bottom.

**We counted how many runs it took to get the job done.** Each agent had up to 50 tries. A run counted even if a coding error stopped it before the robot moved. Time spent reading a picture did not count toward the score.

To succeed, the hand had to lift the cube **at least 4 cm** and set it down within 4 cm of the center of the tray. Once the fingers let go, the cube had to stay there for **at least 0.30 seconds**. A separate program checked that the tray was actually supporting it and that the cube had slowed down enough. The same code had to pass these checks again when we ran it from the start to record the video.

### Where the charts and videos came from

The charts cover all 30 agents. We made the videos afterward for readers. We filmed one replay of the successful code and another with only the carry time changed. The published views show the cube as a plain box the same size as the original.

The manufacturers have published details of the robot and hand models. [Rainbow Robotics RB-Y1](https://github.com/RainbowRobotics/rby1-sdk) · [Wuji hand models](https://github.com/wuji-technology/wuji-description) · [Wuji license](/media/rby1-wuji-grasp-study/wuji-license.txt)

## More pictures didn’t bring the attempt count down

<figure>
<img src="/media/rby1-wuji-grasp-study/attempts-en.webp" width="1160" height="536" loading="lazy" decoding="async" alt="Dots show runs to first success. The three groups overlap, with one agent in the no-image group taking 22 runs.">
<figcaption>Each dot is one agent. The farther right the dot sits, the more times that agent ran its code before succeeding.</figcaption>
</figure>

| Condition | Agents that succeeded | Average tries | Median |
|---|---:|---:|---:|
| Overview | 10/10 | 5.8 | 5 |
| No images | 10/10 | 7.3 | 5 |
| Overview + wrist | 10/10 | 7.1 | 7 |

**All ten agents in each group succeeded.** Without pictures, one agent finished in three tries and another took 22. That long session pulled up the average. The median was five tries both for the overview group and for the group without pictures. Across these 30 sessions, adding pictures did not consistently bring the attempt count down.

### How many tries did each agent need?

The bold number is the number of tries. The number in parentheses identifies the agent. Each row groups three agents, one per condition, who started without seeing each other’s solutions. We left out the preliminary runs made before we settled on the wrist camera angle. A “b” marks an agent that replaced one of those early runs.

| Group | Overview | No images | Overview + wrist |
|---:|---:|---:|---:|
| 1 | **5** (01) | **5** (03) | **6** (02b) |
| 2 | **4** (06) | **10** (04) | **3** (05b) |
| 3 | **5** (07) | **9** (09) | **9** (08b) |
| 4 | **7** (11) | **5** (10) | **10** (12) |
| 5 | **10** (13) | **4** (14) | **4** (15) |
| 6 | **9** (18) | **7** (17) | **7** (16) |
| 7 | **5** (20) | **4** (21) | **8** (19) |
| 8 | **7** (23) | **3** (22) | **7** (24) |
| 9 | **3** (25) | **22** (26) | **6** (27) |
| 10 | **3** (28) | **4** (30) | **11** (29) |

## The attempt counts split after the first lift

Across the 30 agents, the median first lift of 4 cm came on **attempt four**. So how did one agent end up needing more than 20 tries? We sorted the agents into three groups by the number of runs they needed to finish.

<figure>
<img src="/media/rby1-wuji-grasp-study/milestones-en.webp" width="1160" height="536" loading="lazy" decoding="async" alt="Groups finishing in 3–5, 6–8 and 9–22 runs averaged 0.8, 2.6 and 6.5 extra runs after the first lift.">
<figcaption>Blue shows the tries it took to lift the cube for the first time. Orange shows how many more tries followed. The three groups had 14, 8 and 8 agents.</figcaption>
</figure>

Of the 14 agents that finished in 3–5 tries, 11 got the cube within 4 cm of the tray center on the very run in which they first lifted it. Of the eight that took 9–22 tries, none got that close on their first lift run. **The agents that finished early were already getting the cube close to its destination the first time they picked it up.**

## The cube slipped even with fingers still pressing on it

<figure>
<video controls playsinline preload="metadata" width="640" height="480" poster="/media/rby1-wuji-grasp-study/drop-poster.webp" aria-label="During a faster transfer the cube comes free, falls onto the table and leaves the hand moving toward the tray empty." src="/media/rby1-wuji-grasp-study/drop.mp4"></video>
<figcaption>Agent 26’s robot started with the same grip as in the success video. We shortened the carry from four seconds to 1.5. About 0.58 seconds after the hand started moving sideways, the cube came free and fell onto the table. Shown from the lift at 0.4× speed.</figcaption>
</figure>

We looked closely at the five agents that needed ten or more tries. Between them they had 30 runs in which they lifted the cube at least 4 cm and still failed. **In 17, the cube fell onto the table on the way to the tray.** In three it landed on the tray too far from the center. In two the hand lost it while it was still lifting.

In 16 of the 17 table drops, the thumb, index and middle fingers were all touching the cube as the hand set off. In one of agent 26’s runs, the cube turned **about 45° relative to the wrist** while all three fingers were still pressing on it. In other runs the middle finger came away first, and the cube slipped out from between the thumb and index finger.

Nine of those 17 drops came from agent 26 alone. We did not compare drop rates across different robot hands in this study.

### Why the robot stopped with the cube in hand, or called a good placement a drop

Six times, the robot stopped while it was still holding the cube. Agent 12’s robot carried it in four fingers until it was only about 6 mm from the center of the tray horizontally. Then the code that planned the next move stopped the hand before it lowered the cube.

We tried planning again from the same pose and found two different reasons. In one run the code counted the thumb touching the ring finger as a collision. In the next it worked out how to lower the hand while treating the cube as if it would stay fixed in the air. The hand hadn’t reached the tray in either run.

In the remaining two runs the fingers had let go. One run ended before the cube had enough time to settle. In the other, agent 29’s cube was already resting on the tray, 6.9 mm from its center. It stayed there for 0.372 seconds and met the physical checks for success. The agent’s code still reported that the hand had dropped the cube on the way, simply because the fingers were no longer touching it.

## The hand picked up the cube and still lost it on the way

In the table drops we examined, the fingers had already lifted the cube. Moving the hand sideways proved harder. In some runs the cube rolled out while the fingers were still pressing on it. In our replay, the same grip lost the cube when we moved the hand faster. **These cases suggest that many of the grasps that worked for pickup did not hold the cube steady during the carry.**

In some runs the cube came free between two measurements. Those records did not show how much of the drop came down to fingertip friction, where the fingers touched, or how abruptly the hand moved.

## Why didn’t wrist camera images help?

**In this experiment, no agent used a wrist picture to predict a slip or prevent a fall.** Agents opened the pictures after the run had ended.

On agent 12’s sixth attempt, the cube fell between the pictures taken at 5.42 and 8.76 seconds. The agent opened the second picture. By then the cube was already on the table.

Agent 27 saw the same movement in the wrist picture and the fingertip readings. Agent 09 spotted sideways slip from the numbers alone. We did not measure whether agents with pictures detected slip sooner or more accurately.
