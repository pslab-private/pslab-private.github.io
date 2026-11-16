---
title: "traj + tracking: 경로 계획에서 실제 움직임까지"
description: "충돌 없는 경로를 찾는 일과 그 경로를 따라 움직이는 일은 어떻게 다를까? 로봇 운반 영상과 하중 보정 실험으로 계획·추종·해제를 연결한다."
pubDatetime: 2026-11-16T08:05:36.127Z
coverImage: "/media/traj-tracking/lifecycle.jpg"
tags: ["로보틱스", "물리 시뮬레이션", "MuJoCo"]
draft: false
---

장애물을 피하는 길을 찾았다고 해서 로봇이 그대로 움직이는 것은 아니다. 물체를 들면 피해야 할 형상이 커지고, 중력과 관성을 이겨내는 데 필요한 힘도 달라진다. **traj는 움직임의 기준을 만들고, tracking은 현재 상태와 하중을 반영해 그 기준을 제어 입력으로 바꾼다.** 물체에 접근해 옮긴 뒤 놓는 동작으로 두 역할을 살펴보자.

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/lifecycle.jpg" aria-label="RBY1과 Wuji 손의 접근·닫기·운반·열기·후퇴 기준 궤적" src="/media/traj-tracking/lifecycle.mp4"></video>
<figcaption><strong>기준 궤적 재생 · 전체 동작.</strong> RBY1과 Wuji 손 모델의 약 30초 동작이다. 물체는 손에 대해 고정된 상대 자세를 따른다. 파지력·마찰·실제 추종 동역학을 검증한 영상은 아니다. <a href="/media/traj-tracking/lifecycle.mp4" download>MP4 다운로드</a></figcaption>
</figure>

본문의 로봇 영상은 **기준 궤적 재생**, 플랫폼 영상은 접촉과 중력을 계산한 **물리 시뮬레이션**이다. 추가 운반 사례와 세부 측정은 펼쳐서 볼 수 있다.

## 1. 지나갈 길과 따라갈 힘을 나누어 생각하기

계획은 “어디로 움직일 수 있는가”를, 추종 제어는 “그 움직임을 어떻게 만들어낼 것인가”를 다룬다. 둘을 연결하는 실행 루프는 제어값을 적용하고, 다음 상태와 접촉을 관측한다.

| 역할                 | 사용하는 정보                     | 결과                                   |
| -------------------- | --------------------------------- | -------------------------------------- |
| traj · 궤적 계획     | 장면, 시작·목표 자세, 운동 한계   | 시간에 따른 관절 위치·속도·가속도 기준 |
| tracking · 추종 보정 | 현재 관절 상태, 기준, 물체의 하중 | 보정된 제어 입력과 포화 정보           |
| 실행 루프            | 제어 입력, 파지·해제 결정         | 다음 상태와 추종 오차                  |

<figure>
<img src="/media/traj-tracking/roles-diagram.svg" width="1120" height="490" loading="lazy" decoding="async" alt="traj의 기준을 tracking이 제어 입력으로 바꾸고 실행 후 측정한 상태를 다음 계산에 사용하는 구조">
<figcaption>계획은 캡처한 장면을, 보정은 계산을 호출한 시점의 최신 확정 상태를 사용한다. 파지·해제나 장애물 변화는 실행 루프에서 장면에 반영한다.</figcaption>
</figure>

## 2. 손끝뿐 아니라 팔과 물체까지 지나갈 수 있어야 한다

시작과 끝이 안전해도 중간에 팔꿈치가 장애물에 닿을 수 있다. traj는 관절 구성 공간에서 경로를 찾고, 이를 시간 곡선으로 다듬은 뒤 구간 전체의 충돌과 운동 한계를 검사한다. 최종 검증을 끝내지 못한 경로는 실행할 기준으로 채택하지 않는다.

<figure>
<video controls="" playsinline="" preload="metadata" width="1280" height="640" poster="/media/traj-tracking/obstacle-avoidance.jpg" aria-label="팔과 손이 주황색 장애물을 피해 이동하는 기준 궤적" src="/media/traj-tracking/obstacle-avoidance.mp4"></video>
<figcaption><strong>기준 궤적 재생 · 팔과 손의 회피.</strong> 주황색은 장애물, 하늘색 선은 손목의 이동 경로다. 저장된 관절 궤적을 재생했으며, 실제 추종 제어의 성공을 뜻하지 않는다. <a href="/media/traj-tracking/obstacle-avoidance.mp4" download>MP4 다운로드</a></figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/continuous-validation.svg" width="1120" height="360" loading="lazy" decoding="async" alt="끝점만 검사하면 중간 충돌을 놓치고 구간 검사로 우회 경로를 확인할 수 있음을 보여주는 도식">
<figcaption>끝점 검사와 구간 검사의 차이를 그린 설명용 도식이다. 곡선은 특정 실험의 측정 데이터가 아니다.</figcaption>
</figure>

기준은 위치·속도·가속도가 이어지는 **C² 연속 3차 스플라인**이다. 속도·가속도와 저크(가속도의 변화율)의 상한도 검사한다. 다만 매듭에서 저크 자체가 연속인 곡선은 아니다.

물체를 들었다면 그 형상도 로봇과 함께 움직이는 장애물 검사 대상이 된다. 물체–환경, 물체–로봇, 부착 물체끼리의 관계를 검사하고, 손가락처럼 의도한 접촉만 명시적으로 허용한다.

<figure>
<video controls="" playsinline="" preload="metadata" width="800" height="608" poster="/media/traj-tracking/dense-carry.jpg" aria-label="장애물 10개 사이에서 물체를 운반하는 기준 궤적" src="/media/traj-tracking/dense-carry.mp4"></video>
<figcaption><strong>기준 궤적 재생 · 조밀한 장면.</strong> 장애물 10개 사이의 8초 운반 기준이다. 허용 접촉을 제외한 물체·로봇·환경 쌍에 2 mm 여유를 요청했다. 연속 기준 곡선의 검증과 원래 형상의 60 Hz 거리 검사를 수행했다. 이 여유에 실제 추종 오차는 포함되지 않는다. <a href="/media/traj-tracking/dense-carry.mp4" download>MP4 다운로드</a></figcaption>
</figure>

<details>
<summary>다른 물체·장애물 조합의 영상 4개</summary>

아래는 여유 거리를 0으로 설정한 초기 형상 스트레스 실험이다. 일부 사례의 물체–환경 간 최소 간격은 1 mm 미만이므로 실제 실행에 필요한 안전 여유로 해석해서는 안 된다. 모두 물체의 상대 자세를 고정한 기준 재생이다.

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/bottle-pillars.jpg" aria-label="병 형태 물체가 기둥과 구형 장애물을 지나는 기준 궤적" src="/media/traj-tracking/bottle-pillars.mp4"></video>
<figcaption><strong>병 형태 물체와 기둥.</strong> 물체의 옆면과 끝부분이 장애물을 지나는 모습이다. 8초 기준을 약 4초로 재생한다. <a href="/media/traj-tracking/bottle-pillars.mp4" download>MP4 다운로드</a></figcaption>
</figure>

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/rod-gate.jpg" aria-label="긴 막대를 들고 게이트를 통과하는 기준 궤적" src="/media/traj-tracking/rod-gate.mp4"></video>
<figcaption><strong>긴 막대와 게이트.</strong> 손보다 긴 물체는 끝부분의 회전 반경까지 고려해야 한다. 8초 기준을 약 4초로 재생한다. <a href="/media/traj-tracking/rod-gate.mp4" download>MP4 다운로드</a></figcaption>
</figure>

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/bottle-mixed.jpg" aria-label="여러 형상의 장애물 사이로 병 형태 물체를 운반하는 기준 궤적" src="/media/traj-tracking/bottle-mixed.mp4"></video>
<figcaption><strong>여러 형상이 섞인 장애물.</strong> 같은 물체·로봇·환경 관계를 검사한다. 8초 기준을 약 4초로 재생한다. <a href="/media/traj-tracking/bottle-mixed.mp4" download>MP4 다운로드</a></figcaption>
</figure>

<figure>
<video controls="" playsinline="" preload="metadata" width="960" height="640" poster="/media/traj-tracking/parcel-shelf.jpg" aria-label="선반과 지지대 주변에서 물체를 운반하는 기준 궤적" src="/media/traj-tracking/parcel-shelf.mp4"></video>
<figcaption><strong>선반 주변 운반.</strong> 여러 운반 구간을 이었다. 약 24초 기준을 약 12초로 재생한다. <a href="/media/traj-tracking/parcel-shelf.mp4" download>MP4 다운로드</a></figcaption>
</figure>

</details>

## 3. 같은 궤적도 하중 보정에 따라 다르게 움직인다

위치 서보는 목표 위치와 현재 위치의 차이로 힘을 만든다. 따라서 기준 위치만 입력하면 중력을 지탱하기 위한 오차가 남을 수 있다. tracking은 로봇 자체의 동역학에 물체의 질량·무게중심·관성을 더해 필요한 힘을 계산하고, 이를 위치 명령의 오프셋으로 바꾼다.

이를 분리해 보기 위해 **0.5 kg 수직 플랫폼 위에 0.2 kg 상자**를 올렸다. 검증한 30 mm 상승 기준을 세 방식으로 실행했다. 상자는 고정하지 않고 실제 접촉으로 지탱했다.

<figure>
<video controls="" playsinline="" preload="metadata" width="1200" height="720" poster="/media/traj-tracking/tracking-comparison.jpg" aria-label="위치 기준만 입력한 경우와 로봇 보정 및 하중 포함 보정의 물리 추종 비교" src="/media/traj-tracking/tracking-comparison.mp4"></video>
<figcaption><strong>물리 시뮬레이션 · 왼쪽부터 위치 기준만, 로봇 보정, 하중 포함 보정.</strong> 흰 선은 기준, 색 선은 측정 위치다. 1초 정착 → 2초 상승 → 1초 유지 → 2초 하강 → 1초 유지. MuJoCo 4.0.1 CPU, 물리 간격 2 ms, 25 fps 실시간 재생이다. <a href="/media/traj-tracking/tracking-comparison.mp4" download>MP4 다운로드</a></figcaption>
</figure>

<table style="min-width:0">
<thead><tr><th scope="col">입력 방식</th><th scope="col">상승 구간 RMS 오차</th></tr></thead>
<tbody>
<tr><td>위치 기준만 입력</td><td style="text-align:right">7.632 mm</td></tr>
<tr><td>로봇 자체 동역학 보정</td><td style="text-align:right">1.932 mm</td></tr>
<tr><td>로봇 + 하중 보정</td><td style="text-align:right">0.036 mm</td></tr>
</tbody>
</table>

RMS는 1–3초 상승 구간의 위치 오차를 제곱해 평균한 뒤 제곱근을 구한 값이다. 같은 모델·기준·서보 게인을 사용한 한 번의 실험에서, 하중을 반영했을 때 오차가 가장 작았다. 다관절 파지나 실제 하드웨어에서 같은 정밀도를 보장하는 결과는 아니다.

<details>
<summary>전체 위치·오차 기록과 RMS 그래프</summary>

<figure>
<img src="/media/traj-tracking/tracking-errors.png" width="1980" height="1224" loading="lazy" decoding="async" alt="세 입력 방식의 전체 7초 측정 위치와 기준 대비 추종 오차 그래프">
<figcaption>위는 위치, 아래는 기준 대비 오차다. 정착, 상승·하강 전환과 유지 구간을 함께 볼 수 있다.</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/tracking-rms.png" width="1800" height="720" loading="lazy" decoding="async" alt="상승 구간 RMS 위치 오차 7.632 mm, 1.932 mm, 0.036 mm를 비교한 그래프">
<figcaption>고정 베이스 1축 접촉 실험의 상승 구간 비교다. 손가락 파지, 미끄러짐, 전신 균형을 검증한 결과는 아니다.</figcaption>
</figure>

</details>

**계획의 여유 거리와 실제 추종 오차는 함께 봐야 한다.** 기준 궤적에서 2 mm를 비워도 실제 움직임이 그보다 크게 벗어나면 같은 여유를 기대할 수 없다. 관절 오차가 물체 표면의 위치 오차로 얼마나 이어지는지도 확인해야 한다.

## 4. 목표 위치와 제어 명령이 다른 이유

단일 축 위치 서보를 다음과 같이 쓰자. q와 v는 측정 위치·속도, u는 위치 명령, Kp와 Kd는 위치·감쇠 게인, b는 서보의 추가 힘 바이어스다. τ는 회전축이면 토크, 직선축이면 힘을 뜻한다.

> τ = Kp(u − q) − Kd·v + b

로봇과 하중에 필요한 노력 τ_robot, τ_load를 계산했다면 다음 명령으로 기준 위치 q_ref와 기준 속도 v_ref를 따르게 할 수 있다. Kp는 양수이며, 아래 식은 포화 전의 스칼라 서보 모델에 대한 설명이다.

> u = q_ref + (τ_robot + τ_load + Kd·v_ref − b) / Kp

정지한 플랫폼과 상자의 총 질량은 0.7 kg이므로 지지력은 약 6.867 N이다. Kp가 1000 N/m라면 필요한 명령 오프셋은 약 **6.867 mm**다. 이동 중에는 가속도와 속도 항도 달라진다.

<figure>
<video controls="" playsinline="" preload="metadata" width="1200" height="720" poster="/media/traj-tracking/control-inspection.jpg" aria-label="기준 위치와 보정된 위치 명령 및 측정 위치와 힘 성분을 보여주는 물리 로그" src="/media/traj-tracking/control-inspection.mp4"></video>
<figcaption><strong>물리 시뮬레이션 · 하중 포함 보정 실행의 로그.</strong> 흰색은 기준, 주황색은 명령, 초록색은 측정 위치다. 로봇·하중 노력은 계산 성분이며 실제 액추에이터 출력의 측정값은 아니다. 직선 관절이므로 단위는 N이다. 회전 관절은 N·m를 사용한다. <a href="/media/traj-tracking/control-inspection.mp4" download>MP4 다운로드</a></figcaption>
</figure>

기록에서는 기준과 명령의 차이, 명령 클리핑 여부, 계산에 사용한 관측 시각을 함께 확인한다. **명령 상한과 힘 상한은 별도**이므로, 명령이 적용되어도 출력 제한 때문에 기준을 따라가지 못할 수 있다. 서보 모델의 배경은 [MuJoCo의 구동 모델](https://mujoco.readthedocs.io/en/stable/computation/index.html#actuation-model)을 참고할 수 있다.

## 5. 물체를 놓으면 장면과 하중도 바뀐다

운반 중 물체는 손의 일부처럼 움직이지만, 놓은 뒤에는 환경에 남는다. 계획에는 관측한 물체의 세계 자세를 새 장애물로 반영하고, 다음 보정 계산에서는 해당 하중을 제외해야 한다. 운반 중 허용했던 손가락–물체 접촉 규칙도 실제 접촉이 끝난 새 장면에 맞게 갱신한다.

<figure>
<img src="/media/traj-tracking/load-lifecycle.svg" width="1120" height="450" loading="lazy" decoding="async" alt="계획에는 물체 형상을, 보정에는 질량과 관성을 사용하며 해제 시 두 표현을 갱신하는 도식">
<figcaption>하나의 물체를 기하와 동역학에서 각각 표현한다. 이 하중 모델은 하나의 운반 프레임에 대해 상대 자세가 유지되는 강체를 가정한다. 손가락별 힘 배분과 마찰 안정성은 별도 평가 대상이다.</figcaption>
</figure>

<figure>
<video controls="" playsinline="" preload="metadata" width="1200" height="720" poster="/media/traj-tracking/load-release.jpg" aria-label="상자가 플랫폼을 벗어난 뒤 관측 상태를 기록하고 하중 보정을 제외하는 물리 실험" src="/media/traj-tracking/load-release.mp4"></video>
<figcaption><strong>물리 시뮬레이션 · 접촉 이탈과 하중 제외.</strong> 3.0–3.1초에 상자에 5 N의 수평 힘을 가하고, 3.2초에 자세·속도를 기록한 뒤 다음 보정에서 하중을 제외했다. 기록이 물체의 상태를 강제로 바꾸지는 않는다. 손가락 파지·개방을 검증한 실험은 아니다. <a href="/media/traj-tracking/load-release.mp4" download>MP4 다운로드</a></figcaption>
</figure>

<details>
<summary>전체 동작의 5단계 정지 화면</summary>

첫 영상에서 추출한 기준 자세다. 물체가 손을 따라가거나 해제 후 남는 모습은 지정한 기준 상태이며, 접촉 동역학의 결과가 아니다. 운반·열기 구간은 명시 접촉 외 2 mm 여유와 원래 형상의 60 Hz 검사를 확인했지만, 접근·후퇴 전체에 같은 여유를 보장하지는 않는다.

<div class="grid gap-4 sm:grid-cols-2">

<figure>
<img src="/media/traj-tracking/stage-approach.png" width="960" height="640" loading="lazy" decoding="async" alt="물체에 접근하는 열린 손">
<figcaption>① 접근</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/stage-close.png" width="960" height="640" loading="lazy" decoding="async" alt="물체 주변에서 손을 닫는 기준 자세">
<figcaption>② 손 닫기</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/stage-carry.png" width="960" height="640" loading="lazy" decoding="async" alt="손과 물체가 함께 이동하는 운반 자세">
<figcaption>③ 운반</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/stage-open.png" width="960" height="640" loading="lazy" decoding="async" alt="물체를 놓기 위해 손을 여는 기준 자세">
<figcaption>④ 손 열기</figcaption>
</figure>

<figure>
<img src="/media/traj-tracking/stage-retreat.png" width="960" height="640" loading="lazy" decoding="async" alt="물체를 남겨두고 후퇴하는 손">
<figcaption>⑤ 후퇴</figcaption>
</figure>

</div>

</details>

실행 루프의 순서는 간단하다. **다음 구간의 기준 위치·속도를 읽고 → 현재 상태와 하중으로 보정하고 → 명령을 적용한 뒤 → 실제 오차와 접촉을 관측한다.** 구간이 성공적으로 끝났을 때만 기준 이력을 갱신한다. 제어값 적용과 시간 진행은 호출자가 담당하며, tracking은 계산을 호출할 때 최신 상태를 읽는다. 해제나 장면 초기화 뒤에는 새 상태에 맞춰 필요한 구간을 다시 계획한다.

## 6. 계산 시간과 동작 시간도 구분해서 읽기

기준을 만드는 시간과 로봇이 움직이는 시간은 다르다. 아래는 7개 팔 관절의 접근·운반·후퇴를 시드 5개로 생성한 **15개 계획 작업**의 기록이다. 확인한 기하 정보 재사용, 막힌 탐색 가지 제외, 곡선 중간의 충돌 위치 반영 후 총 생성 시간이 줄었다.

| 측정 항목                   |  개선 전 | 개선 후 |
| --------------------------- | -------: | ------: |
| 완료 작업                   |  15 / 15 | 15 / 15 |
| 계산 시도 수                |     17회 |    15회 |
| 준비·로딩 포함 총 생성 시간 | 192.02초 | 48.92초 |
| 기준 동작 시간의 합         |    128초 |   120초 |

총 생성 시간은 이 작업 묶음에서 **74.5% 감소**했다. 실패 시도 비용을 포함하지만 렌더링, 독립 거리 검사, 인터프리터 시작, 실제 물리 실행 시간은 제외한다. 일부 사례는 우회 거리가 늘었으므로, 계산이 빨라진 만큼 경로도 짧아졌다고 해석할 수는 없다.

<details>
<summary>개선 전후의 기준 동작 영상</summary>

<figure>
<video controls="" playsinline="" preload="metadata" width="1280" height="480" poster="/media/traj-tracking/trajectory-comparison.jpg" aria-label="계획 개선 전후 접근 1건과 후퇴 2건의 기준 동작 비교" src="/media/traj-tracking/trajectory-comparison.mp4"></video>
<figcaption><strong>기준 궤적 재생 · 같은 시계로 비교.</strong> 접근 1건과 후퇴 2건을 잇는다. 실제 기준 시간대로 재생하며, 먼저 끝난 기준은 끝 자세를 유지한다. CANDIDATE가 채택한 개선 곡선이다. 제어·파지 실행의 비교 영상은 아니다. <a href="/media/traj-tracking/trajectory-comparison.mp4" download>MP4 다운로드</a></figcaption>
</figure>

</details>

좋은 운반 동작을 판단하려면 **기준 곡선의 유효성, 실제 추종 오차, 파지·해제 시점의 상태 전환**을 함께 확인해야 한다. 경로 계획과 추종 보정을 나누어 보면, 문제가 생겼을 때 길을 바꿔야 하는지, 힘을 보정해야 하는지, 장면을 갱신해야 하는지 더 분명해진다.

## 실험 자료와 참고 문서

영상과 수치는 2026년 11월 16일 실험 자료다. 이 글에서는 저장된 결과를 정리했으며 물리 실험을 다시 실행하지 않았다. 아래 공식 문서는 물리·서보 모델의 배경 자료이며, 이 글의 관측값은 첨부 측정 자료에 따른다.

- [추종·해제 측정 결과 JSON](/media/traj-tracking/measurements.json) — 실험 조건, RMS·최대 오차, 해제 관측값.
- [MuJoCo 4.0.1 공개 릴리스](https://github.com/google-deepmind/mujoco/releases/tag/4.0.1) — 물리 비교와 해제 실험에 사용한 버전.
- [MuJoCo 구동 모델](https://mujoco.readthedocs.io/en/stable/computation/index.html#actuation-model) · [위치 서보와 제한 설정](https://mujoco.readthedocs.io/en/4.0.0/XMLreference.html#actuator-position) — 공개 문서. 뒤 문서는 4.0.0 기준이며, 실험 버전과 구분한다.
