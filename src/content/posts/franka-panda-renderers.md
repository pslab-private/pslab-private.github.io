---
title: "런타임 렌더러 비교"
description: "Franka Panda, RB-Y1 M, 작업대, 재질 시편을 네 렌더러로 촬영했다. 같은 장면의 색감·그림자·광택을 나란히 보고 작업에 맞는 뷰어를 고른다."
coverImage: "/media/franka-panda-renderers/franka-renderers.webp"
pubDatetime: 2026-12-04T02:30:32.848Z
tags: ["로보틱스", "물리 시뮬레이션", "MuJoCo"]
draft: false
---

재질 시편의 왼쪽 두 구에는 같은 빨강을 입혔다. 하나는 무광이고 하나는 유광이다. Isaac Sim에서는 두 번째 구에 맺힌 작은 흰 반사점으로 둘을 구분할 수 있다. TaskViewer에서는 두 구의 광택이 거의 같다. 로봇의 자세를 확인할 때는 이 차이가 작아도 괜찮지만, 비전 학습용 카메라가 유광 부품을 어떻게 볼지 판단할 때는 중요하다.

## 같은 장면을 네 렌더러로 보기

장면을 고르면 네 렌더러의 결과가 나란히 나온다. 렌더러 이름을 고르면 그 렌더러가 그린 네 장면을 모아 볼 수 있다. 이미지를 누르면 800 × 600 원본이 열린다.

<link rel="stylesheet" href="/media/franka-panda-renderers/gallery.css">
<div class="renderer-gallery">
<label class="renderer-gallery-picker" hidden>갤러리 보기 <select><optgroup label="장면별로 비교"><option value="scene-rby1">RB-Y1 M 양팔 로봇</option><option value="scene-workbench">작업대와 공구함</option><option value="scene-materials">재질 시편</option><option value="scene-panda">Franka Panda</option></optgroup><optgroup label="렌더러별로 보기"><option value="renderer-mujoco">MuJoCo</option><option value="renderer-nyx">Genesis Nyx</option><option value="renderer-task">TaskViewer</option><option value="renderer-isaac">Isaac Sim</option></optgroup></select></label>
<div class="renderer-gallery-images">
<figure data-scene="rby1" data-renderer="mujoco"><a href="/media/franka-panda-renderers/rby1-mujoco.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/rby1-mujoco.webp" alt="MuJoCo · 두 팔을 몸 앞에 둔 흑백 로봇과 두 다섯손가락 손"></a><figcaption><strong>MuJoCo</strong> · RB-Y1 M 양팔 로봇</figcaption></figure>
<figure data-scene="rby1" data-renderer="nyx"><a href="/media/franka-panda-renderers/rby1-nyx.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/rby1-nyx.webp" alt="Genesis Nyx · 두 팔을 몸 앞에 둔 흑백 로봇과 두 다섯손가락 손"></a><figcaption><strong>Genesis Nyx</strong> · RB-Y1 M 양팔 로봇</figcaption></figure>
<figure data-scene="rby1" data-renderer="task"><a href="/media/franka-panda-renderers/rby1-task.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/rby1-task.webp" alt="TaskViewer · 두 팔을 몸 앞에 둔 흑백 로봇과 두 다섯손가락 손"></a><figcaption><strong>TaskViewer</strong> · RB-Y1 M 양팔 로봇</figcaption></figure>
<figure data-scene="rby1" data-renderer="isaac"><a href="/media/franka-panda-renderers/rby1-isaac.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/rby1-isaac.webp" alt="Isaac Sim · 두 팔을 몸 앞에 둔 흑백 로봇과 두 다섯손가락 손"></a><figcaption><strong>Isaac Sim</strong> · RB-Y1 M 양팔 로봇</figcaption></figure>
<figure data-scene="workbench" data-renderer="mujoco"><a href="/media/franka-panda-renderers/workbench-mujoco.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/workbench-mujoco.webp" alt="MuJoCo · 작업대 위의 청록색 상자 세 개, 빨간 공구함, 노란 통, 선반 위의 구"></a><figcaption><strong>MuJoCo</strong> · 작업대와 공구함</figcaption></figure>
<figure data-scene="workbench" data-renderer="nyx"><a href="/media/franka-panda-renderers/workbench-nyx.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/workbench-nyx.webp" alt="Genesis Nyx · 작업대 위의 청록색 상자 세 개, 빨간 공구함, 노란 통, 선반 위의 구"></a><figcaption><strong>Genesis Nyx</strong> · 작업대와 공구함</figcaption></figure>
<figure data-scene="workbench" data-renderer="task"><a href="/media/franka-panda-renderers/workbench-task.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/workbench-task.webp" alt="TaskViewer · 작업대 위의 청록색 상자 세 개, 빨간 공구함, 노란 통, 선반 위의 구"></a><figcaption><strong>TaskViewer</strong> · 작업대와 공구함</figcaption></figure>
<figure data-scene="workbench" data-renderer="isaac"><a href="/media/franka-panda-renderers/workbench-isaac.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/workbench-isaac.webp" alt="Isaac Sim · 작업대 위의 청록색 상자 세 개, 빨간 공구함, 노란 통, 선반 위의 구"></a><figcaption><strong>Isaac Sim</strong> · 작업대와 공구함</figcaption></figure>
<figure data-scene="materials" data-renderer="mujoco"><a href="/media/franka-panda-renderers/materials-mujoco.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/materials-mujoco.webp" alt="MuJoCo · 받침대에 나란히 놓인 빨강 무광, 빨강 유광, 금색 금속, 파랑 구"></a><figcaption><strong>MuJoCo</strong> · 재질 시편</figcaption></figure>
<figure data-scene="materials" data-renderer="nyx"><a href="/media/franka-panda-renderers/materials-nyx.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/materials-nyx.webp" alt="Genesis Nyx · 받침대에 나란히 놓인 빨강 무광, 빨강 유광, 금색 금속, 파랑 구"></a><figcaption><strong>Genesis Nyx</strong> · 재질 시편</figcaption></figure>
<figure data-scene="materials" data-renderer="task"><a href="/media/franka-panda-renderers/materials-task.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/materials-task.webp" alt="TaskViewer · 받침대에 나란히 놓인 빨강 무광, 빨강 유광, 금색 금속, 파랑 구"></a><figcaption><strong>TaskViewer</strong> · 재질 시편</figcaption></figure>
<figure data-scene="materials" data-renderer="isaac"><a href="/media/franka-panda-renderers/materials-isaac.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/materials-isaac.webp" alt="Isaac Sim · 받침대에 나란히 놓인 빨강 무광, 빨강 유광, 금색 금속, 파랑 구"></a><figcaption><strong>Isaac Sim</strong> · 재질 시편</figcaption></figure>
<figure data-scene="panda" data-renderer="mujoco"><a href="/media/franka-panda-renderers/panda-mujoco.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/panda-mujoco.webp" alt="MuJoCo · 흰 로봇 팔의 굽은 손목과 열린 그리퍼"></a><figcaption><strong>MuJoCo</strong> · Franka Panda</figcaption></figure>
<figure data-scene="panda" data-renderer="nyx"><a href="/media/franka-panda-renderers/panda-nyx.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/panda-nyx.webp" alt="Genesis Nyx · 흰 로봇 팔의 굽은 손목과 열린 그리퍼"></a><figcaption><strong>Genesis Nyx</strong> · Franka Panda</figcaption></figure>
<figure data-scene="panda" data-renderer="task"><a href="/media/franka-panda-renderers/panda-task.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/panda-task.webp" alt="TaskViewer · 흰 로봇 팔의 굽은 손목과 열린 그리퍼"></a><figcaption><strong>TaskViewer</strong> · Franka Panda</figcaption></figure>
<figure data-scene="panda" data-renderer="isaac"><a href="/media/franka-panda-renderers/panda-isaac.webp"><img loading="lazy" decoding="async" width="800" height="600" src="/media/franka-panda-renderers/panda-isaac.webp" alt="Isaac Sim · 흰 로봇 팔의 굽은 손목과 열린 그리퍼"></a><figcaption><strong>Isaac Sim</strong> · Franka Panda</figcaption></figure>
</div>
</div>
<script type="module" src="/media/franka-panda-renderers/gallery.js"></script>

[16장 전체 비교 이미지 열기](/media/franka-panda-renderers/renderer-gallery.webp)

- **RB-Y1 M**은 두 팔과 Wuji Hand 2.1 두 개를 장착한 이동형 로봇이다. 검은 배경에서는 머리 위 센서 윤곽이 묻히고, 회색 배경에서는 손가락 사이의 빈틈까지 구분하기 쉽다. 네 화면 모두 바닥을 포함해 같은 159개 시각 형상을 사용했다. [Rainbow Robotics 모델](https://github.com/RainbowRobotics/rby1-sdk) · [Wuji 손 모델](https://github.com/wuji-technology/wuji-description)
- **작업대**에는 청록색 상자 세 개, 공구함, 노란 통, 선반과 구가 있다. 공구함 손잡이가 뚜껑에 드리운 그림자와 선반 기둥에 가려지는 상자 모서리를 보면 물체 사이의 간격을 얼마나 쉽게 읽을 수 있는지 알 수 있다.
- **재질 시편**은 왼쪽부터 무광 빨강, 유광 빨강, 금색 금속, 파랑이다. 두 빨간 구의 거칠기는 각각 0.87과 0.13이다. 금색 구 옆면에는 이웃 물체의 색이 비치는지도 보자.
- **Franka Panda**에서는 손목과 그리퍼를 보면 된다. 흰 외장이 어디서 굽는지 알아보는 데에는 표면을 따라 밝기가 달라지는 정도가 중요하다. [MuJoCo Menagerie 원본 모델](https://github.com/google-deepmind/mujoco_menagerie/blob/main/franka_emika_panda/panda.xml)

각 장면에서 로봇 자세, 객체 목록·배치, 카메라 위치와 수직 화각 45°를 고정했다. 조명과 바닥 표시는 뷰어마다 다르다. Panda의 Isaac Sim 화면은 돔 조명 하나를 썼고, 새로 촬영한 세 USD 장면에는 방향광과 돔 보조광을 함께 넣었다. 실제 물체의 색을 얼마나 정확히 재현하는지는 별도 색상 기준표로 측정해야 한다.

## 색감·그림자·광택이 달라지는 이유

<figure>
<a href="/media/franka-panda-renderers/panda-wrist.webp"><img src="/media/franka-panda-renderers/panda-wrist.webp" width="578" height="466" loading="lazy" alt="같은 Panda 손목을 확대한 네 화면. MuJoCo에서는 손목 아래쪽에 밝은 반사점이 보이고, TaskViewer에서는 넓게 퍼지며, 돔 조명을 쓴 Isaac Sim에서는 거의 보이지 않는다."></a>
<figcaption>네 Panda 원본에서 같은 위치의 285 × 190픽셀을 잘랐다. 색 보정은 적용하지 않았다.</figcaption>
</figure>

**MuJoCo 4.1.0 · 클래식 OpenGL.** Panda의 흰 손목에는 작고 밝은 반사점이 있고, 체크무늬 바닥에는 그리퍼 그림자의 윤곽이 선명하다. 모델은 반사광 세기(`specular`) 0.5와 광택 값(`shininess`) 0.25를 지정한다. 렌더러는 이 값으로 곡면의 밝은 부분을 그리고, 광원에서 본 깊이 지도로 그림자를 만든다. 재질 시편의 금색 구에는 밝은 점이 보이지만 이웃 구의 모습은 보이지 않는다. MJCF에 작성한 조명과 외관을 점검할 때 좋은 기준 화면이다. [MuJoCo 렌더링 문서](https://mujoco.readthedocs.io/en/4.1.0/programming/rendering.html#opengl-rendering)

**Genesis Nyx 0.1.11 · FastPathTracer.** 회색 배경에서 RB-Y1의 검은 손가락이 잘 드러나고, 작업대에서는 선반과 통이 어느 쪽에 그림자를 드리우는지 쉽게 읽힌다. 같은 빨간 공구함도 MuJoCo에서는 짙은 빨강, Nyx에서는 밝은 다홍색으로 보인다. 이 뷰어는 흰 방향광 하나를 쓰고 픽셀당 4개 샘플에 노이즈 제거를 적용한다. 연결 코드가 옮기는 재질 정보는 기본색과 색 텍스처다. 그래서 무광·유광 빨강이 비슷하고, 금속으로 지정한 구도 노란 도장면처럼 보인다. Nyx 자체는 금속과 거칠기를 표현할 수 있다. 재질 차이가 중요한 촬영에서는 그 값이 뷰어까지 전달되는지 먼저 확인할 만하다. [Nyx 재질과 카메라](https://genesis-embodied-ai.github.io/genesis-nyx/latest/user_guide/supported_features.html) · [GPU 렌더링 경로](https://genesis-embodied-ai.github.io/genesis-nyx/latest/user_guide/installation.html#requirements)

**TaskViewer · Three.js r170.** 어두운 배경 위에서 흰 외장과 검은 관절이 잘 갈리고, 두 빨간 구에는 폭이 비슷한 하이라이트가 생긴다. 표시용 메시에 공통으로 거칠기 0.6과 금속성 0.05를 적용하고 sRGB로 출력한다. 카메라를 따라가는 방향광과 위아래에서 비추는 반구광 덕분에 시점을 돌려도 보이는 면이 밝다. 이 구성은 바닥에 그림자를 그리지 않아 팔의 윤곽에 집중하기 쉽지만, 손잡이가 상자 위에 얼마나 떠 있는지는 그림자로 판단하기 어렵다. [Three.js 표준 재질](https://threejs.org/docs/pages/MeshStandardMaterial.html)

**Isaac Sim 6.2.0-rc.14 · RTX Real-Time 2.0.** 재질 시편에서는 유광 빨강에 흰 반사점이 맺히고 금색 구의 옆면에 이웃 구의 색이 비친다. USD 재질에 기록한 거칠기와 금속성, 표면이 반사할 주변 환경이 함께 만든 결과다. 같은 렌더러로 찍은 Panda에서는 흰 손목의 기복이 옅다. 이 장면의 USD를 확인하면 외장은 거칠기 0.75, 금속성 0이고 조명은 돔 하나다. USD 장면을 쓴다면 가져온 재질 값과 광원을 함께 점검해야 원하는 광택을 얻을 수 있다. [Omniverse 실시간 렌더링](https://docs.omniverse.nvidia.com/materials-and-rendering/latest/rtx-renderer_rt_overview.html) · [OpenUSD 표면 재질](https://openusd.org/release/spec_usdpreviewsurface.html)

## 작업에 맞춰 고르기

| 주로 확인할 것 | 먼저 쓸 뷰어 | 이번 RTX 5080의 GPU 경로 · RT 코어 |
| --- | --- | --- |
| MJCF에 지정한 로봇 자세·색·조명이 의도대로 나오는지 | **MuJoCo** | OpenGL 래스터화 · 미사용 |
| 작업을 재생하며 관절 자세와 물체 배치를 읽기 쉬운지 | **TaskViewer** | WebGL 2 래스터화(ANGLE/D3D11) · 미사용 |
| 같은 강체 자세에서 가림과 방향성 그림자가 RGB 카메라에 어떻게 잡히는지 | **Genesis Nyx** | Vulkan 경로 추적 · 광선 교차 검사 가속 |
| 표면 거칠기, 금속 반사, 조명 배치를 바꿔 카메라 영상을 비교해야 하는지 | **Isaac Sim** | Omniverse 실시간 경로 추적 · 광선 교차 검사 가속 |

캡처는 정지 장면 기준이다. 움직이는 로봇에서 지연 시간이 선택을 좌우한다면 실제 카메라 수와 해상도로 프레임 시간을 재야 한다. 이번 작업에서는 FPS와 GPU 점유율을 측정하지 않았다.
