---
title: "택배용 비닐 포장에 대한 연구"
description: "빈 봉투 한쪽을 잡았을 때의 처짐을 Newton과 MuJoCo에서 측정하고, 에어쿠션·상자·옷감을 넣은 봉투를 같은 힘으로 눌러 단면을 비교했다."
coverImage: "/media/parcel-mailer-materials/contents-under-load.png"
pubDatetime: 2026-12-03T02:23:13.733Z
tags: ["물리 시뮬레이션", "MuJoCo", "Newton"]
draft: false
---

에어쿠션, 상자, 얇은 옷감을 넣은 봉투를 나란히 놓고 중앙을 눌렀다. 왼쪽에서는 에어쿠션의 가운데가 들어갔다 돌아온다. 가운데에서는 상자가 필름을 평평하게 받친다. 오른쪽 옷감은 누름판이 내려오기도 전에 바닥으로 가라앉는다.

<figure><video width="1248" height="548" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/press-cycle.png" aria-label="세 봉투의 압착과 하중 해제를 같은 시각에 보여주는 영상"><source src="/media/parcel-mailer-materials/press-cycle.mp4" type="video/mp4"></video><figcaption>왼쪽부터 에어쿠션·상자·옷감이다. 회색 원판이 누름판이고 아래 선은 봉투 중앙을 자른 단면이다. 2초간의 실험을 0.25배속으로 재생한다.</figcaption></figure>

## 빈 봉투는 자중만으로 얼마나 접히나

<figure><video width="1380" height="472" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/gravity-comparison.png" aria-label="중력 아래에서 Newton과 두 MuJoCo 설정의 빈 봉투가 시간에 따라 접히는 과정"><source src="/media/parcel-mailer-materials/gravity-comparison.mp4" type="video/mp4"></video><figcaption>같은 시각의 형상과 부피를 나란히 재생했다. 봉투 끝이 향하는 방향과 양쪽 필름 사이 공간을 함께 보면 회전과 접힘을 구분할 수 있다.</figcaption></figure>

택배 봉투의 한쪽 끝을 잡으면 반대쪽이 떨어진다. 그 움직임만 보면 필름이 천처럼 접혔는지, 봉투가 부푼 모양을 유지한 채 통째로 회전했는지 구별하기 어렵다. 두 시뮬레이터에서 **끝이 10 cm 내려간 순간**을 골라 보니 Newton에서는 봉투가 감싸는 공간이 **2.06 L**, MuJoCo의 초기 비교 설정에서는 **4.55 L**였다. 출발할 때는 둘 다 3.88 L였다.

질량 16.50 g의 빈 봉투 한쪽 끝을 같은 자세로 고정하고, 바닥에서 떨어진 상태로 중력(9.81 m/s²)을 가했다. 내부 기압을 모델링하지 않았으므로 아래의 부피는 필름이 감싼 공간의 기하학적 부피다. 기준 계산에는 Newton 1.8의 VBD를 명시적으로 사용했다. 이 선택으로 원본 제작자가 사용한 솔버까지 특정할 수는 없다. 비교 대상은 IPC를 끈 MuJoCo 4.0.1 Flex다. 시간 간격은 각각 0.5 ms와 5 ms여서 표에는 재료 모델과 시간 적분의 영향이 함께 들어 있다. [Newton VBD 문서](https://newton-physics.github.io/newton/1.8.0/solvers/vbd.html) · [Vertex Block Descent, Chen 외, 2024](https://doi.org/10.1145/3658179)

| 설정 | 0.45초 뒤 자유단 낙하 | 같은 순간의 봉투 부피 |
| --- | ---: | ---: |
| Newton VBD 기준 | 14.3 cm | 1.65 L |
| MuJoCo 초기값 · 390 MPa, 70 µm | 20.0 cm | 4.57 L |
| MuJoCo 인장·굽힘 반력 보정 · 572 MPa, 95.5 µm | 12.2 cm | 4.76 L |
| MuJoCo 처짐 보정 · 3 MPa, 70 µm | 26.1 cm | 1.48 L |

![자유단이 10 cm 내려간 순간의 Newton, 초기 MuJoCo, 처짐 보정 MuJoCo 봉투의 옆모습](/media/parcel-mailer-materials/equal-drop.png)

왼쪽부터 자유단이 10 cm 내려가는 데 0.313초, 0.229초, 0.134초가 걸렸다. 처짐을 보정한 오른쪽 봉투의 부피는 이 순간에도 3.05 L였다. 마지막 시각의 부피를 비슷하게 맞춰도 접히는 속도와 중간 형상에는 차이가 남는다.

## MuJoCo의 두께와 강성을 어떻게 골랐나

얇은 등방성 셸에서 포아송비가 일정하면 면내 강성은 대략 영률과 두께의 곱인 E·h에, 굽힘 강성은 E·h³에 비례한다. 같은 영률에서 두께를 절반으로 줄이면 늘어남에 대한 저항은 절반, 굽힘에 대한 저항은 약 8분의 1이 된다. 여기의 두께는 탄성 계산에 쓰인다. 접촉을 검출하는 거리나 필름의 질량은 별도로 설정한다. [MuJoCo Flex 탄성 모델](https://mujoco.readthedocs.io/en/4.0.1/XMLreference.html#flex-elasticity)

Newton 기준 모델에서는 면내 변형과 굽힘에 별도 계수를 썼다. 두 엔진 사이의 대응값을 찾기 위해 먼저 작은 시편의 반력을 맞췄다. Newton과 보정한 MuJoCo는 1% 인장에서 각각 **2.73 N과 2.77 N**, 10° 굽힘에서 **8.34 µN·m와 8.35 µN·m**를 냈다. 그 설정으로 봉투 전체를 매달자 위 표처럼 여전히 부푼 모양을 유지했다. 반면 **영률 3 MPa, 두께 70 µm, 포아송비 0.35, 감쇠 0.05초**에서는 길이 9.5 cm의 수평 고정 시편이 안정된 뒤 9.29 cm 처졌다. Newton의 9.36 cm와 가깝고, 초기 MuJoCo 설정은 8.44 cm였다.

따라서 이 실험에서 3 MPa는 **자중으로 늘어지는 형상을 재현하기 위한 유효값**이다. 실제 포장 필름의 영률을 측정한 값으로 해석하면 안 된다. 200 g 상자를 넣은 별도 시험에서는 0.15초 뒤 상자 윗면 중앙 영역과 필름 사이의 간격 중앙값이 Newton 0.45 mm, 초기 MuJoCo 8.01 mm, 처짐 보정 MuJoCo 5.50 mm였다. 필름 단독으로 맞춘 물성도 내용물 위에 얼마나 밀착하는지는 따로 확인해야 한다.

## 같은 봉투에 에어쿠션, 상자, 옷감을 넣으면

이 비교를 위해 290 × 204 mm의 연구용 봉투를 새로 만들었다. 외피에는 위의 3 MPa 설정과 질량 16.50 g을 공통 적용했다. 각 내용물의 초기 평면 크기는 180 × 120 mm다. 평평한 바닥 위에서 지름 64 mm의 원형 누름판으로 중앙을 눌렀다. MuJoCo 4.1.0에서 IPC를 끄고, 봉투와 내용물 사이에는 접촉면에 수직인 반력만 작용하도록 했다. 옆으로 힘을 전달하는 내부 마찰은 0이다. 이 시험은 같은 누름판 하중에서 세 포장의 형상을 비교한다. 내용물 질량은 용도에 맞춰 다르게 정했다.

- **에어쿠션**은 초기 중앙 두께 24 mm, 막 질량 8 g의 밀폐 주머니다. 초기 게이지압을 0.70 kPa로 두고 매 스텝에서 절대압과 부피의 곱을 일정하게 유지했다. 외피 봉투의 공기에는 압력을 부여하지 않았다. [등온 기체의 압력과 부피 관계](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/boyles-law/)
- **상자**는 두께 24 mm, 질량 200 g의 강체다. 상자 면이 필름을 받치는 효과를 볼 수 있으며 골판지의 좌굴이나 찌그러짐은 모델 범위 밖이다.
- **옷감**은 질량 8 g의 얇은 한 겹을 길이 변화 없이 물결 모양으로 놓았다. 굽힘은 쉽게 허용하고 면내 신장에는 크게 저항하도록 0.15 mm와 120 MPa를 사용했다. 이는 연구용 유효값이다. 직물의 방향별 인장 차이나 실 사이의 미끄러짐은 이번에 모델링하지 않았다. [Simulation of Clothing with Folds and Wrinkles, Bridson 외, 2003](https://www-graphics.stanford.edu/papers/cloth2003/)

![위는 초기 배치, 아래는 2 N으로 눌렀을 때의 봉투 절개도. 왼쪽 에어쿠션은 중앙이 들어가고 가운데 상자는 평평한 윗면을 유지하며 오른쪽 옷감은 바닥을 따라 펴져 있다.](/media/parcel-mailer-materials/contents-under-load.png)

분홍색은 세 경우에 공통인 외피다. 내용물이 보이도록 렌더링할 때 외피 앞쪽 절반과 누름판을 숨겼다. 계산에서는 봉투 전체가 힘을 받았다.

### 에어쿠션은 하중을 줄이면 얼마나 돌아올까

<figure><video width="960" height="564" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/cushion-recovery.png" aria-label="하중을 줄일 때 에어쿠션이 회복하는 단면과 압력 곡선"><source src="/media/parcel-mailer-materials/cushion-recovery.mp4" type="video/mp4"></video><figcaption>누름판이 이미 닿은 0.60초부터 0.2배속으로 재생했다. 오른쪽 단면은 높이 방향을 확대했다. 누르는 동안 두 그래프는 반대 방향으로 움직이고, 힘을 줄이면 다시 방향이 바뀐다.</figcaption></figure>

**에어쿠션**은 하중을 두 배로 올렸을 때 중앙이 0.60 mm 더 내려갔다. 이때 공기 부피는 381.06 mL에서 380.74 mL로 조금 줄었고, 게이지압은 0.095 kPa에서 0.182 kPa로 올랐다. 단면에서 중앙은 들어가고 누름판 양옆은 솟는다. 하중을 되돌리자 처음 1 N 때와의 높이 차이가 약 0.02 mm로 줄었다.

### 상자는 언제부터 필름을 받칠까

<figure><video width="960" height="564" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/carton-support.png" aria-label="단단한 상자 위에 필름과 누름판이 차례로 닿는 영상"><source src="/media/parcel-mailer-materials/carton-support.mp4" type="video/mp4"></video><figcaption>오른쪽 단면에서 분홍색 필름이 갈색 상자의 윗면에 놓이는 순간을 볼 수 있다. 이후 하중이 두 배로 올라가도 오른쪽 아래의 누름판 높이 곡선은 거의 수평이다. 재생은 0.25배속이다.</figcaption></figure>

강체로 둔 상자는 24 mm의 두께를 유지했다. 1 N에서 2 N으로 올렸을 때 누름판 높이 변화는 0.01 mm 미만이었다.

### 옷감은 누르기 전에 어떻게 펴질까

<figure><video width="960" height="564" controls="" playsinline="" preload="none" poster="/media/parcel-mailer-materials/cloth-settling.png" aria-label="누름판이 닿기 전 옷감의 첫 0.10초를 확대한 영상"><source src="/media/parcel-mailer-materials/cloth-settling.mp4" type="video/mp4"></video><figcaption>외피를 숨겨 옷감만 보이게 했다. 회색 선은 처음 단면이고 보라색 선은 같은 위치의 현재 단면이다. 10 ms 간격으로 저장한 11장을 한 장씩 천천히 재생한다.</figcaption></figure>

![처음, 60 ms, 100 ms에 옷감의 물결 높이가 20.00 mm, 13.42 mm, 2.51 mm로 줄어드는 세 장면](/media/parcel-mailer-materials/cloth-before-contact.png)

옷감은 첫 0.10초 동안 자중으로 굴곡 높이가 20.0 mm에서 2.51 mm로 줄었다. 저장한 장면에서 관측한 최대 국소 신장률은 **0.061%**였다. 1 N에서 2 N으로 하중을 올렸을 때는 이미 옷감이 펴져 누름판 높이가 0.01 mm 미만으로 달라졌다. 이때의 5.10 mm에는 여러 접촉면의 수치적 간격이 들어 있다. 모델의 접촉 반경은 0.85 mm이므로 이 높이로 실제 옷감 두께를 추정하기는 어렵다.

### 누름판의 높이와 하중을 줄인 뒤의 회복

바닥에서 누름판 아랫면까지의 거리를 측정했다. 처음 1 N을 가한 뒤 2 N으로 올리고 다시 1 N으로 줄였다. 아래 수치에는 필름과 내용물 사이의 접촉 거리도 포함된다.

| 내용물 | 1 N · 0.65초 | 2 N · 1.30초 | 다시 1 N · 2.00초 |
| --- | ---: | ---: | ---: |
| 에어쿠션 | 26.08 mm | 25.48 mm | 26.06 mm |
| 강체 상자 | 27.40 mm | 27.40 mm | 27.40 mm |
| 옷감 한 겹 | 5.10 mm | 5.10 mm | 5.10 mm |

![같은 축척의 중앙 단면 세 개. 에어쿠션은 누름판 아래가 오목하고 양옆이 높다. 상자의 윗면은 수평이고 옷감은 바닥 가까이에 있다.](/media/parcel-mailer-materials/press-sections.png)

점선은 1 N일 때의 외피, 분홍 실선은 2 N일 때의 외피, 검은 막대는 2 N일 때의 누름판이다. 위에서부터 청록·갈색·보라색 선이 각 내용물의 중앙 단면이다.

하중 시험의 시간 간격은 0.2 ms였다. 2 N 측정 순간 누름판의 반력은 세 경우 모두 1.998\~2.006 N이었다. 각 조건에서 10 ms마다 저장한 201개 장면 전체를 검사했으며, 내용물 표면이 외피를 가로지르는 교차는 검출되지 않았다. 더 큰 하중을 쓴 5 N 예비 시험에서는 일부 접촉이 풀려 해당 수치를 제외했다. 이 실험으로 비교할 수 있는 범위는 **1\~2 N에서의 중앙 눌림과 회복**이다. 낙하 충격을 얼마나 흡수하는지, 실제 포장재가 어느 하중에서 파손되는지는 별도의 시험이 필요하다.
