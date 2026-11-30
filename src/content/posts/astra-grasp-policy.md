---
title: "Astra에게 물건 잡는 방법 가르치기"
description: "Astra가 큐브를 옮긴 30개 세션의 시도 횟수를 살펴보고, 접촉과 힘을 읽어 직접 파지 자세를 고친 과정을 따라간다. 음료 캔과 물이 든 그릇, 45° 기울인 충전 드릴을 시뮬레이션으로 검증했다."
coverImage: "/media/astra-grasp-policy/wrist-frames.webp"
pubDatetime: 2026-11-27T07:19:30.036Z
tags: ["로보틱스", "물리 시뮬레이션", "MuJoCo"]
draft: false
---

## 빨간 큐브를 파란 트레이로 옮기기

테이블 위에 한 변이 47 mm인 빨간 큐브가 있다. 파란 트레이의 중심까지 수평거리는 약 27 cm다. Astra에게 맡긴 일은 RB-Y1 M 로봇의 다섯 손가락 Wuji 손으로 이 큐브를 집어 옮기는 제어 코드, 즉 *코드 정책(code policy)*을 쓰는 것이었다. 시뮬레이터가 손에 닿은 물체와 힘을 알려주면, Astra는 실행 결과를 읽고 다음 시도에 쓸 코드를 고쳤다.

<figure>
<img src="/media/astra-grasp-policy/scene.webp" width="800" height="600" loading="lazy" decoding="async" alt="RB-Y1 M이 테이블 위 빨간 큐브를 향해 왼손을 내린다. 큐브 옆에 파란 트레이가 놓여 있다.">
<figcaption>왼손 실험의 접근 장면. 로봇은 엄지와 맞은편 손가락이 큐브의 어느 면에 닿을지, 쥔 뒤 손목을 얼마나 높이 움직일지 정해야 한다.</figcaption>
</figure>

평가 기준은 세 가지였다. 손이 닿은 채 큐브를 **4 cm 이상** 들어 올리고, 트레이 중심에서 수평 **4 cm 이내**에 놓고, 손을 뗀 뒤 트레이가 받치는 상태로 **0.30초 이상** 안정돼 있어야 했다. 운반 중 큐브가 손안에서 몇 도 돌아가는지는 점수에 들어가지 않았다.

## 손목 사진을 더 봤을 때, 몇 번 만에 집었나

같은 초기 자세와 물체 위치에서 독립된 Astra 세션 30개가 빈 제어 코드로 시작했다. 세션마다 어느 손을 쓸지 정할 수 있었다. 열 묶음마다 세 조건을 한 번씩 배정했다. 세 조건 모두 위치·속도·접촉 수치를 읽었다. 사진을 쓰는 세션은 시도의 시작과 끝, 또는 코드로 지정한 시점의 화면을 열어 다음 시도를 준비할 수 있었다.

첫 배치 성공까지 걸린 시도 횟수는 이전 글의 결과다. 같은 30개 세션의 기록에서 큐브를 처음 4 cm 들어 올리기까지 걸린 횟수도 따로 셌다. [손목 카메라를 더하면 로봇은 큐브를 덜 놓칠까?](/posts/rby1-wuji-grasp-study/#사진을-더-보여줘도-시도-횟수는-줄지-않았다)

| 세션에 제공한 정보 | 첫 4 cm 들기 중앙값 | 첫 배치 성공 중앙값 | 첫 배치 성공 평균 | 총 시도 / 성공 세션 |
|---|---:|---:|---:|---:|
| 수치만 | 3회 | 5회 | 7.3회 | 73회 / 10개 |
| 수치 + 전경 사진 | 4회 | 5회 | 5.8회 | 58회 / 10개 |
| 수치 + 전경·손목 사진 | 4회 | 7회 | 7.1회 | 71회 / 10개 |

<figure>
<img src="/media/astra-grasp-policy/attempts-ko.webp" width="1178" height="623" loading="lazy" decoding="async" alt="첫 배치 성공까지 걸린 시도 횟수의 분포. 수치만 본 세션은 3~22회, 전경은 3~10회, 전경과 손목을 함께 본 세션은 3~11회다.">
<figcaption>점 하나가 세션 하나다. 같은 횟수에 끝낸 세션은 위아래로 쌓았다. 세 조건 모두 10개 세션이 전부 성공했다.</figcaption>
</figure>

**첫 들기까지 중앙값은 3 → 4 → 4회, 첫 배치 성공까지는 5 → 5 → 7회였다.** 사진을 더 보여줄수록 더 적은 시도로 잡고 옮기는 경향은 이 장면에서 보이지 않았다. 평균만 보면 전경을 본 쪽이 수치만 본 쪽보다 1.5회 빨랐다. 수치만 본 조건에는 혼자 22회가 걸린 세션도 있다. 전경·손목 조건에서 두 화면을 함께 연 기록은 74건이었다.

들어 올리는 데 성공한 뒤에도 할 일이 남았다. **30개 중 24개 세션**은 손이 닿은 채 처음 4 cm를 넘긴 시도에서 배치까지 마치지 못했다. 전체 202회 중 **84회**가 각 세션의 첫 들기 *이후*에 쓰였다. 따라서 배치 성공까지 걸린 횟수를 전부 파지 자세 탐색에 쓴 것으로 해석할 수는 없다.

> 제어 코드를 실행하거나 물리 시뮬레이션을 진행한 시험을 1회로 셌다. 시작 직후의 코드 오류도 포함했다. 성공은 같은 코드를 다시 실행해 배치까지 마쳤을 때 인정했고, 이 확인 실행은 횟수에서 뺐다.

## 접촉 위치와 압력을 알아도 배치까지 여러 번 시도했다

Astra는 큐브의 어느 면에 어떤 손가락이 닿았는지, 그 접촉이 어느 방향으로 얼마나 세게 눌렀는지 확인할 수 있었다. 촉각 패드는 손가락의 감지 면에 걸린 하중을 따로 알려줬다.

<figure>
<img src="/media/astra-grasp-policy/contact-views.webp" width="964" height="360" loading="lazy" decoding="async" alt="왼쪽 큐브 그림에서는 노란 접촉점이 한 면 아래쪽에 모여 있고, 오른쪽 손 그림에서는 여러 손끝에 접촉 위치와 방향이 표시돼 있다.">
<figcaption>왼손 세션에서 Astra가 열어 본 접촉점 그림 두 장. 왼쪽은 두 번째 시도에 엄지가 짚은 큐브 면이고, 오른쪽은 다섯 번째 시도에 큐브에 닿은 손끝들이다.</figcaption>
</figure>

<figure>
<img src="/media/astra-grasp-policy/pad-pressure-ko.webp" width="850" height="386" loading="lazy" decoding="async" alt="운반 중 오른손의 압력 분포. 엄지 패드 일부에만 밝은색이 나타나고 검지와 중지 패드는 어둡다.">
<figcaption>오른손으로 큐브를 옮기던 한 순간의 촉각을 뷰어로 다시 그렸다. 밝을수록 압력이 높다. 엄지·검지·중지가 모두 큐브에 닿았지만 패드에서 압력을 감지한 손가락은 엄지뿐이었다.</figcaption>
</figure>

**이 정보를 활용한 다섯 세션 중 네 세션은 배치에 성공하기까지 7~16회가 걸렸다. 나머지 한 세션은 10회 시도까지 성공하지 못했다.**

| 제공한 정보와 조건 | 첫 4 cm 들기 | 첫 배치 성공 |
|---|---:|---:|
| 오른손 · 전경·손목 사진과 촉각 | 4회째 | 10회째 |
| 오른손 · 같은 정보에 팔 움직임 지침 추가 | 5회째 | 7회째 |
| 왼손 · 접촉 위치·방향·힘 | 9회째 | 16회째 |
| 왼손 · 접촉 수치와 접촉점 그림 | 8회째 | 10회째 |
| 왼손 · 잡을 면을 먼저 정하고 접촉점 그림으로 확인 | 확인되지 않음 | 10회까지 미성공 |

각 행은 개별 세션이다. 손과 제어 조건도 달라서, 이 횟수만으로 촉각이나 그림이 평균 몇 번의 시도를 줄였는지는 알 수 없다.

## 세 손가락이 닿아도 큐브는 돌아갔다

<figure>
<img src="/media/astra-grasp-policy/cube-contact-forces.webp" width="1160" height="638" loading="lazy" decoding="async" alt="위에서 본 같은 큐브에 엄지·검지·중지가 가한 수평 힘을 왼쪽에, 테이블이 가한 수평 힘을 오른쪽에 화살표로 표시했다.">
<figcaption>왼쪽은 엄지(초록)·검지(주황)·중지(보라)가 큐브를 미는 힘, 오른쪽은 같은 순간 테이블이 큐브에 가하는 마찰력이다. 화살표는 접촉점에서 시작하고, 길수록 힘이 크다.</figcaption>
</figure>

초록색 엄지와 맞은편 손가락들은 큐브를 서로 다른 위치에서 민다. 이렇게 힘이 작용하는 선이 어긋나면 세 손가락이 모두 닿아 있어도 큐브가 돌아갈 수 있다. 이 시도에서는 큐브가 테이블 위에서 약 10° 돌아갔다.

<figure>
<video controls playsinline preload="metadata" width="1600" height="600" poster="/media/astra-grasp-policy/poster.webp" aria-label="왼손이 큐브를 트레이로 옮긴다. 오른쪽 손목 화면에서 큐브가 손가락 사이로 돌아가는 모습이 보인다." src="/media/astra-grasp-policy/success.mp4"></video>
<figcaption>왼손 실험의 10번째 시도, 원본 속도. 왼쪽은 전경이다. 7초부터 13초까지 오른쪽 손목 화면에서 큐브의 윗면을 따라가 보자.</figcaption>
</figure>

영상은 왼손으로 큐브를 트레이에 놓는 데 **성공한 별도 시도**다. 테이블을 떠난 순간부터 손목을 기준으로 재면, **트레이가 처음 받칠 때 58.4°**, **손을 펴기 시작할 때 89.6°** 돌아가 있었다.

<figure>
<img src="/media/astra-grasp-policy/wrist-frames.webp" width="960" height="326" loading="lazy" decoding="async" alt="7.00초, 10.57초, 13.10초의 같은 손목 화면. 처음 손가락 사이에 비스듬히 보이던 큐브 면이 트레이에 닿고 손을 펼 무렵까지 회전한다.">
<figcaption>원본 영상에서 같은 영역을 잘랐다. 왼쪽부터 테이블을 떠날 무렵, 트레이가 처음 무게를 받을 무렵, 손을 펴라는 명령이 나온 순간이다.</figcaption>
</figure>

큐브가 목표 안에 멈춰 배치는 성공했다. 하지만 트레이가 받쳐 주기 전에 이미 손안에서 58° 넘게 돌아갔다. **이 동작은 안정적인 파지의 학습 시연에서 제외하고, 이 성공만으로 정책을 실물 로봇에 배포하지 않겠다.**

## 먼저, 물체에 맞는 손 모양을 밖에서 찾아봤다

큐브가 손안에서 돌아간다면, 잡기 전에 쓸 만한 손 모양을 미리 찾아줄 수 있을까? 먼저 손목의 접근 방향과 손가락이 닿을 위치를 바꿔 여러 후보를 뽑았다(샘플링). 그다음 최적화기로 각 후보의 관절 각도를 조금씩 바꿔 손가락이 물체 표면에 맞도록 했다.

<figure>
<img src="/media/astra-grasp-policy/early-grasps.webp" width="820" height="362" loading="lazy" decoding="async" alt="초기 탐색 결과. 왼쪽은 손끝으로 작은 큐브의 양쪽을 짚은 자세이고, 오른쪽은 손가락을 길게 둘러 고양이 모형의 몸통을 감싼 자세다.">
<figcaption>초기 탐색기가 제안하고 최적화기가 다듬은 두 자세. 청록색 점은 계산에서 선택한 손의 접촉 후보다.</figcaption>
</figure>

음료 캔에서는 탐색기가 낯선 손 모양을 골랐다. 다섯 손가락이 모두 닿았고 캔을 접시까지 옮길 수도 있었다. 그런데 손가락이 캔의 위아래로 크게 벌어졌고, 엄지 끝은 가볍게 닿은 채 약지 끝이 가장 세게 캔을 눌렀다. 이 자세의 약점은 캔을 놓을 때 드러났다.

<figure>
<img src="/media/astra-grasp-policy/can-grasp-release.webp" width="646" height="302" loading="lazy" decoding="async" alt="같은 실행의 두 장면. 왼쪽은 손가락을 위아래로 벌려 캔을 들어 올린 모습이고, 오른쪽은 손가락을 펴면서 캔이 검은 접시 밖으로 넘어진 모습이다.">
<figcaption>첫 실행에서는 캔을 접시 위에 세우는 데까지 성공했다. 손가락을 곧바로 펴자 손이 캔을 쳐서 접시 밖으로 넘어뜨렸다. 두 번째 실행에서는 같은 자세로 잡되 손가락을 펴고 물러나는 경로를 바꿔 캔을 세워 놓았다.</figcaption>
</figure>

다른 실험에서도 이런 문제가 반복됐다. 물리적으로 물체를 들어 올릴 수는 있어도, 평소 물건을 쥐는 방식과 동떨어지고 이후 동작에서 불안정해지는 자세가 나왔다. **그래서 파지 자세를 정하는 데 최적화기와 후보 탐색을 쓰지 않기로 했다.** 다음 실험부터는 Astra가 물체와 할 일을 보고 손가락을 어디에 댈지 정하고, 첫 접촉을 보고 그 자세를 직접 고쳤다.

## Astra가 자세를 고를 때 필요한 도구

Astra는 필요한 도구도 직접 만들 수 있다. 다만 새 물체를 만날 때마다 측정 방법부터 고안하면, 정작 손을 한 번 움직여 보기까지 시행착오가 길었다. 드릴처럼 잡은 뒤 기울이기까지 해야 하는 물체에서는 무엇을 측정할지 정하는 것부터 어려웠다. 그래서 사람은 기본 도구를 설계하고 Astra에게 파지를 맡겼다. Astra가 도구를 써서 다음 자세를 정하는 과정을 보며, 그 결정에 쓰인 기능을 중심으로 도구를 줄이고 다듬었다.

<figure>
<img src="/media/astra-grasp-policy/grasp-tools-ko.webp" width="840" height="878" loading="lazy" decoding="async" alt="왼쪽은 입력, 오른쪽은 읽을 수 있는 결과다. 드릴의 질량 분포에서 무게중심을, 잡은 위치와 중력에서 드릴이 돌아가려는 방향을, 캔이 아래로 미끄러지는 접촉에서 이를 버티는 마찰력의 방향을 본다.">
<figcaption>파지를 고를 때 던진 세 가지 질문을 그렸다. 드릴의 무게는 어디에 실리는가? 여기서 잡으면 어느 쪽으로 돌아가려 하는가? 캔이 아래로 빠질 때 두 손가락의 마찰은 어느 쪽으로 작용하는가? 화살표는 방향만 나타낸다.</figcaption>
</figure>

Astra가 직접 파지를 고른 별도의 음료 캔 실험을 보자. Astra의 첫 자세도 캔을 들어 올렸지만, 옮기는 동안 캔이 손안에서 약 17° 돌아갔다. Astra는 **엄지가 받치는 점을 높이고 맞은편 세 손가락의 위치를 바꿨다.** 고친 자세로 다시 들어 옮기는 동안 손목을 기준으로 잰 최대 회전은 **2.31°였다.** 그 손가락 배치로 시작해 캔을 목표 지점에 세우고 손을 빼는 것까지 확인했다.

## 큐브에서 그릇까지, 무엇을 잡았나

아래 열 장은 시뮬레이션에서 물체를 들어 올린 뒤의 손이다. 열 물체 모두 손을 20 cm 들어 올리는 동작에 이어 좌우로 옮기고 1초간 멈추는 검사를 통과했다. 공중에 머물고 이동하는 동안 물체를 받친 것은 손뿐이었다.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:0.9rem 0.65rem;margin:1.25em 0">
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-cube.webp" width="520" height="442" loading="lazy" decoding="async" alt="엄지가 큐브 한 면을 누르고 검지와 중지가 맞은편을 잡는다."><figcaption style="margin-top:0.2em">작은 큐브</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-cat.webp" width="520" height="442" loading="lazy" decoding="async" alt="손가락이 고양이 모형의 몸통을 둘러싼다."><figcaption style="margin-top:0.2em">고양이 모형</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-energy-can.webp" width="520" height="442" loading="lazy" decoding="async" alt="엄지와 마주 보는 손가락들이 파란 캔의 옆면을 감싼다."><figcaption style="margin-top:0.2em">음료 캔</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-tin.webp" width="520" height="442" loading="lazy" decoding="async" alt="네 손가락이 원통 중간을 감싼다."><figcaption style="margin-top:0.2em">금속 통</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-cereal-box.webp" width="520" height="442" loading="lazy" decoding="async" alt="손이 시리얼 상자 윗부분의 마주 보는 면을 잡는다."><figcaption style="margin-top:0.2em">시리얼 상자</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-juice-carton.webp" width="520" height="442" loading="lazy" decoding="async" alt="손가락이 주스 팩의 윗부분을 양쪽에서 잡는다."><figcaption style="margin-top:0.2em">주스 팩</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-rocket.webp" width="520" height="442" loading="lazy" decoding="async" alt="엄지와 반대쪽 손가락이 로켓 몸통을 지지한다."><figcaption style="margin-top:0.2em">장난감 로켓</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-truck.webp" width="520" height="442" loading="lazy" decoding="async" alt="엄지는 보닛 위를 누르고 나머지 손가락은 차체 아래를 받친다."><figcaption style="margin-top:0.2em">장난감 트럭</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-apple.webp" width="520" height="442" loading="lazy" decoding="async" alt="엄지와 맞은편 손가락들이 둥근 사과를 감싸 든다."><figcaption style="margin-top:0.2em">사과</figcaption></figure>
<figure style="margin:0"><img src="/media/astra-grasp-policy/grasp-pepper.webp" width="520" height="442" loading="lazy" decoding="async" alt="여러 손가락이 굴곡진 파프리카 옆면에 닿아 있다."><figcaption style="margin-top:0.2em">파프리카</figcaption></figure>
</div>

트럭은 시작 배치도 파지의 일부였다. 차체 양옆을 쥐자 들어 올릴 때 미끄러졌다. 사진에서는 트럭 앞부분을 테이블 밖에 걸쳐 놓고, 엄지로 보닛을 누르고 나머지 손가락을 차체 밑으로 넣었다.

<figure>
<img src="/media/astra-grasp-policy/bowl-two-hands.webp" width="1080" height="459" loading="lazy" decoding="async" alt="물이 든 파란 그릇을 양손으로 들어 올린 같은 순간. 위쪽 시점에서는 손이 물 밖에 있고, 낮은 시점에서는 양손 손가락이 굽은 외벽을 아래에서 받친다.">
<figcaption>물이 든 그릇은 양손으로 들었다. 처음에는 몇몇 손끝에 무게가 실렸다. 손목 각도와 손가락 굽힘을 함께 바꾸자 양손의 검지부터 새끼까지 네 손가락 패드가 낮은 바깥 면을 받쳤다.</figcaption>
</figure>

기록이 남은 세 물체를 보면, 자세를 몇 개 비교했는지와 어디까지 검증했는지가 다르다.

| 물체 | 어디까지 확인했나 | 기록된 후보 결과 |
|---|---|---|
| 물이 든 그릇 | 양손으로 들어 1초 유지 | 마지막에 손목 위치를 달리한 세 후보 모두 통과 |
| 고양이 모형 | 몸통을 잡고 좌우로 운반 | 새 자세 25개 중 22번째에서 처음 통과, 23~25번째도 통과 |
| 충전 드릴 | 공중에서 기울였다 되돌리고, 옮겨 세워 놓기 | 최종 과제를 비교한 56개 후보 중 31개 통과 |

그릇의 세 번은 양손으로 외벽을 받치는 방법을 정한 뒤의 비교다. 이 표의 후보 수와 앞서 큐브에서 센 세션별 첫 성공까지의 시도 횟수는 집계 단위가 다르다.

## 드릴을 45° 기울이면 손안에서는 얼마나 돌아갈까?

드릴은 들어 올리는 것만으로 파지를 판단하기 어려웠다. 검지 끝을 방아쇠에 댄 채 손목으로 드릴 앞쪽을 **45°** 숙이고 다시 수평으로 돌려야 했다. 모터는 꺼 둔 상태였다.

<figure>
<video controls playsinline preload="metadata" width="1280" height="608" poster="/media/astra-grasp-policy/drill-poster.webp" aria-label="왼쪽은 로봇 전경, 오른쪽은 손과 충전 드릴의 확대 화면. 검지가 방아쇠에 닿은 채 드릴을 들어 기울이고 다시 수평으로 되돌린다." src="/media/astra-grasp-policy/drill-tilt-return.mp4"></video>
<figcaption>15초 영상은 들어 올리기부터 기울임과 복귀까지다. 10초 무렵 오른쪽 확대 화면에서 드릴 앞쪽이 내려갈 때 손가락과 손잡이가 함께 움직이는 모습을 볼 수 있다. 이어지는 10 cm 운반과 내려놓기도 같은 파지로 통과했다.</figcaption>
</figure>

손을 다 쥔 순간부터 공중에서 다시 수평으로 돌아올 때까지, **드릴이 손목에 대해 돌아간 최대 각도**는 첫 통과 후보에서 **6.07°**, 최종 선택한 후보에서 **2.60°였다.** 앞의 큐브 실험에서는 손안에서 58° 돌아간 자세도 배치 기준을 통과했다. 드릴에서는 성공한 파지들 사이에서도 **손목이 의도한 만큼 드릴이 따라왔는지**를 보고 어느 자세를 남길지 정할 수 있었다.

## 결론

Astra는 파지 전용 도구 없이도 큐브나 원통처럼 단순한 물체를 집는 방법을 찾았다. 다만 큐브가 손안에서 58°나 돌아간 시도도 배치에는 성공했다. 샘플링과 최적화를 결합한 도구가 잡는 자세까지 정해 주자, 결과는 도구가 내놓은 후보의 품질에 좌우됐고 Astra가 스스로 고칠 여지는 줄었다. 우리는 100회 이상의 시행착오를 거치며 수행 로그를 읽고 도구와 지침을 다듬었다. 접촉 위치와 힘을 읽는 도구를 주고, 첫 접촉을 보고 자세를 고쳐 마지막 동작까지 검증하도록 하자 Astra는 스스로 더 안정적인 파지를 만들 수 있었다. Astra의 역량이 달라지면 도구의 역할도 달라지겠지만, 이번에 마련한 도구와 지침, 검증 결과를 기준선으로 삼으면 다음 개선점을 더 빨리 찾을 수 있을 것이다.

### 후속 연구

전경 사진과 손을 가까이서 찍은 사진을 추가해도 큐브를 옮기기까지의 시도 횟수는 일관되게 줄지 않았다. 손가락의 압력 분포를 보여 주는 촉각 이미지가 자세를 고치는 데 얼마나 도움이 됐는지도 분명하지 않다. 우리가 이미지를 보여 준 시점이나 활용 지침이 적절하지 않았을 수도 있고, Astra가 물리엔진의 수치에서 접촉 위치와 힘을 더 정밀하게 읽었을 수도 있다. 마지막 실험에서는 Astra에 이미지를 입력하지 않았다. 모델은 더 빨리 응답했고 토큰도 적게 썼다. 후속 연구에서는 같은 과제와 수치 정보를 유지한 채, 어떤 이미지를 언제 보여 주면 Astra가 손가락을 놓을 위치와 누르는 힘을 더 잘 정하는지 확인이 필요하다.
