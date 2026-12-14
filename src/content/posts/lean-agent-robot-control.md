---
title: "lean 을 이용한 agent 의 로봇 컨트롤 검증 시도"
description: "같은 블록을 같은 세기로 집었는데 왜 한쪽만 기울었을까? Astra가 제안할 파지 자세를 손이 움직이기 전에 Lean으로 검사하는 방법을 시험하고, 계산에서 찾은 자리로 손을 옮겨 다시 집어 봤다."
coverImage: "/media/lean-agent-robot-control/s01.webp"
pubDatetime: 2026-12-14T09:18:21.749Z
tags: ["로보틱스", "물리 시뮬레이션", "Lean"]
draft: false
---

## 같은 블록을 집었는데 왜 하나만 기울었을까?

시뮬레이션에서 15 g짜리 블록을 두 번 집었다. 엄지로 한쪽을 누르고 검지와 중지로 반대쪽을 잡았다. 두 번 다 같은 세기로 조였다. 손가락과 블록 사이의 마찰계수도 0.80으로 같았다. 달라진 건 손을 어디에 놓고 손가락을 어떻게 구부렸는가였다.

들어 올리기 시작한 지 **1.454초**가 됐을 때, 한쪽은 세 손가락이 여전히 닿아 있는데도 실패했다. 블록이 손 안에서 15° 넘게 기울면 실패로 정했기 때문이다. 어디가 달라졌을까? 실패한 블록 F01의 왼쪽 다리부터 보자.

<figure>
<img src="/media/lean-agent-robot-control/g01.webp" alt="F01의 정면 단면. 조임 직후의 흰 점선에 기울어진 주황색 블록을 겹치면 왼쪽 다리가 아래로 처진다. 노란 점은 접촉점, 푸른색은 손가락이다." width="2160" height="1007" loading="eager" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.55;opacity:1">손을 기준으로 같은 블록을 두 번 그렸다. 흰 점선은 조임 직후, 반투명한 색은 들어 올린 뒤의 모습이다. 노란 점은 색칠한 순간에 손가락이 실제로 닿은 자리다.</figcaption>
</figure>

이제 두 파지가 가장 많이 기울었을 때를 나란히 보자. 각 그림의 위는 3D, 아래는 같은 순간의 단면이다. 왼쪽은 옆에서, 오른쪽은 정면에서 봤다. **S01**은 초록색 다리가 점선 가까이에 있지만, **F01**은 주황색 다리 한쪽이 점선 아래로 크게 처졌다. 손가락과 접촉점은 단면에 겹쳐 그렸다. 그림을 누르면 확대할 수 있다.

그림 아래 **Astra**는 실험에 쓴 자세를 로봇에게 내릴 한 줄 지시로 풀어 쓴 것이다. 실제 대화 기록은 아니다. **성공과 실패**는 시뮬레이션 결과다.

<div class="stages" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,max(295px,50% - 9px)),1fr));gap:28px 16px">
<figure>
<img src="/media/lean-agent-robot-control/s01.webp" alt="S01 · 다리 모양 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 중앙 왼쪽에, 맞은편엔 검지와 중지를 대라." width="1800" height="1548" loading="eager" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S01 · 다리 모양 · 성공</strong><br><strong>Astra</strong>　엄지는 중앙 왼쪽에, 맞은편엔 검지와 중지를 대라.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/f01.webp" alt="F01 · 다리 모양 · 실패. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 오른쪽에 대고 검지와 중지로 마주 잡아라." width="1800" height="1548" loading="eager" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>F01 · 다리 모양 · 실패</strong><br><strong>Astra</strong>　엄지를 오른쪽에 대고 검지와 중지로 마주 잡아라.</figcaption>
</figure>
</div>

**이 차이를 손이 움직이기 전에 알아낼 수 있을까?**

[지난 글](/posts/astra-grasp-policy/)에서 Astra는 물체를 한 번 집어 보고 다음 자세를 고쳤다. 이번에는 순서를 바꿔 봤다. Astra가 물체를 보고 파지 자세를 제안하면, 그 자세로 물체를 들려면 어떤 힘이 필요한지 먼저 계산해 보는 것이다. 그 계산에 빠진 조건이 없는지 Lean으로 검사해 봤다.

## 책상 위에서 시작하는 리프트

<div class="stages" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px">
<figure>
<img src="/media/lean-agent-robot-control/a01.webp" alt="책상 위에 놓기" width="1440" height="1080" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1"><strong>1 · 책상 위에 놓기</strong></figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/a02.webp" alt="열린 손으로 접근" width="1440" height="1080" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1"><strong>2 · 열린 손으로 접근</strong></figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/a03.webp" alt="qpos까지 닫기" width="900" height="720" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1"><strong>3 · qpos까지 닫기</strong></figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/a04.webp" alt="q_ctrl로 조이기" width="900" height="720" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1"><strong>4 · q_ctrl로 조이기</strong></figcaption>
</figure>
</div>

여기서 **닫기와 조이기**를 구분했다. `qpos`는 손가락을 어디까지 닫을지 정하는 자세다. 그 뒤에 줄 `q_ctrl`은 모터가 도달하려는 각도다. 물체에 막혀 손가락이 목표까지 가지 못하면 그 차이로 모터가 누르는 힘을 만든다. 양옆을 누르면 손가락과 블록 사이에 물체의 무게를 버틸 마찰력이 생길 수 있다.

세 번째와 네 번째 그림은 거의 똑같아 보인다. 그런데 세 번째 장면에서 아직 블록에 닿지 않았던 엄지는 네 번째 장면에서 블록을 약 0.61 N으로 누르고 있었다. 닿는 자리도 중요하다. 손가락 안쪽의 볼록한 패드 중앙과 그에 가까운 옆면만 쓰기로 했다. 손끝이나 손톱 쪽에 기대어 들면 실패다.

**들어 올린 뒤 여섯 방향의 힘을 모두 견뎌야 리프트 성공으로 셌다.** 중력은 계속 아래로 작용한다. 손목을 0.8초 동안 100 mm 올리고 1초간 유지한 다음, 그 상태에서 앞·뒤·왼쪽·오른쪽·위·아래로 블록을 한 번씩 당긴다. 방향이 바뀔 때마다 위에서 1초간 유지한 직후의 상태를 복원한다. 손목의 목표 위치를 고정한 채 질량중심에 1초간 힘을 준다.

## 손가락이 위로 내야 하는 힘은 얼마일까?

15 g 블록을 공중에서 가만히 들고 있을 때는 위로 0.147 N이 필요하다. 올라가는 속도를 높이려면 무게를 버티면서 블록도 가속해야 한다. 위쪽을 양수로 두면 계산은 다음과 같다.

<div style="margin:1.25em 0;padding:.85em 1em;border-left:3px solid var(--accent);background:var(--surface-accent);font-variant-numeric:tabular-nums;line-height:1.85;overflow-wrap:anywhere">
<strong>손이 위로 낼 힘</strong> = 질량 × (중력가속도 + 위쪽 가속도) − 외력의 위쪽 성분<br>위쪽 가속도가 가장 클 때　0.015 × (9.81 + 0.902) ≈ <strong>0.161 N</strong>
</div>

<figure>
<img src="/media/lean-agent-robot-control/p08.webp" alt="15 g 블록을 들어 올릴 때 필요한 힘은 위로 가속할 때 최대 0.161 N, 멈추면 0.147 N, 아래로 당길 때 0.154 N이다." width="1980" height="909" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1">여섯 방향 중 아래로 당기는 경우다. 블록을 같은 높이에 붙들어 두려면 당기는 힘만큼 더 버텨야 한다.</figcaption>
</figure>

멈출 때는 속도를 줄여야 해서 필요한 힘이 잠시 작아진다. 반대로 아래로 당기면 그 힘만큼 더 버텨야 한다. 실제로 손을 옮기지는 않았다. 50 mm를 0.8초에 부드럽게 옮긴다고 가정하고 그때의 최대 가속도 0.451 m/s²로 당기는 힘을 정했다. 15 g이면 약 0.0068 N이다.

그런데 이걸 엄지와 나머지 손가락이 반씩 나눠 들면 될까?

## 들어 올리는데 엄지는 왜 아래로 밀까?

첫 번째 파지 S01을 옆에서 보면 엄지가 검지와 중지보다 높은 곳을 누른다. 양손으로 책을 잡고 한쪽은 위에서, 다른 한쪽은 아래에서 옆으로 밀어 보자. 누르는 힘을 똑같이 줘도 책은 돌아가려고 한다. 블록에서도 같은 일이 생긴다.

<figure>
<img src="/media/lean-agent-robot-control/p06.webp" alt="S01을 옆에서 본 힘의 배분. 27 mm 떨어진 양쪽에서 높이 차 6.71 mm를 두고 누른다. 검지와 중지는 위로 0.236 N, 엄지는 아래로 0.075 N을 낸다." width="1980" height="1161" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1">가장 빠르게 위로 가속할 때 계획한 세 접촉점에서 가능한 힘 배분 한 가지다. 노란 화살표는 누르는 힘, 초록 화살표는 블록에 작용하는 수직 마찰력이다.</figcaption>
</figure>

블록이 돌아가지 않게 하려면 엄지 쪽을 아래로, 검지와 중지 쪽을 위로 밀어야 한다. 양쪽이 무게를 반씩 나눠 들던 상태에서 얼마만큼 바꾸면 될까?

이 그림에서 양옆을 누르는 힘은 각각 0.626 N이다. 두 힘이 작용하는 높이가 6.71 mm 어긋나 있어 블록을 돌리려는 효과인 모멘트가 생긴다. 이를 상쇄할 수직력은 27 mm 떨어진 양쪽 면에서 작용한다.

<div style="margin:1.25em 0;padding:.85em 1em;border-left:3px solid var(--accent);background:var(--surface-accent);font-variant-numeric:tabular-nums;line-height:1.85;overflow-wrap:anywhere">
양옆을 누르는 힘이 만든 모멘트 ≈ 0.626 N × 6.71 mm<br>한쪽에서 더 들고 반대쪽에서 덜 들 힘 ≈ (0.626 × 6.71) / 27 ≈ <strong>0.156 N</strong><br>엄지가 위로 낼 힘 ≈ 0.161 / 2 − (0.626 × 6.71) / 27 ≈ <strong>−0.075 N</strong>
</div>

음수가 나왔다. 이 배분에서는 **엄지가 아래로 0.075 N을 밀고 검지와 중지가 위로 0.236 N을 민다.** 둘을 합하면 위에서 계산한 0.161 N이 남는다. 여기까지는 손가락이 낼 수 있는 힘을 계산한 값이다. 조임 직후에 측정한 힘과는 시점도 다르다.

## 에이전트가 제안한 파지를 Lean으로 어떻게 검사할까?

물체의 모양과 손의 자세가 주어지면 패드가 닿을 자리부터 찾는다. 각 자리에서 어느 방향으로 얼마나 밀면 될지 수치 계산으로 한 가지 배분을 찾고, Lean에 그 숫자를 넘긴다. Lean은 힘과 모멘트의 합을 다시 계산하고 마찰력과 관절 토크의 한도를 넘지 않는지 검사한다.

마찰력에도 쓸 수 있는 몫이 있다. 위아래로 미는 데 쓴 만큼 옆으로 버티는 데 쓸 수 있는 힘이 줄어든다고 가정했다. S01의 엄지에 대입해 보자.

<div style="margin:1.25em 0;padding:.85em 1em;border-left:3px solid var(--accent);background:var(--surface-accent);font-variant-numeric:tabular-nums;line-height:1.85;overflow-wrap:anywhere">
위아래 마찰력의 크기 + 옆 방향 마찰력의 크기 ≤ 마찰계수 × 누르는 힘<br>0.075 + 0.004 ≤ 0.80 × 0.626　<strong>약 0.079 N ≤ 0.501 N</strong>
</div>

여기서 뜻밖의 결과가 나왔다. **기울어져 실패한 F01에도 이 조건을 모두 만족하는 힘 배분이 있었다.** 손가락이 그런 힘을 낼 수 있다는 계산만으로는 책상이 받치던 무게가 손으로 넘어갈 때 실제로 어느 쪽이 더 받칠지 알 수 없었다.

## 두 파지의 차이는 위에서 보였다

이번엔 조인 상태에서 양옆을 누르는 힘과 접촉점은 그대로 두고, 손가락마다 **위로 받치는 힘만 더한다**고 가정했다. 이렇게 무게를 넘겨받아도 블록을 돌리지 않을 수 있을까?

<figure id="contact-plan">
<img src="/media/lean-agent-robot-control/p01.webp" width="1980" height="1152" alt="두 자세의 계획 접촉점을 위에서 본 그림. S01은 두 중점 사이에 질량중심이 있고 F01은 두 중점이 모두 오른쪽에 있다." loading="lazy" decoding="async" style="margin:0">
<figcaption>위에서 본 접촉 위치를 단순화했다. 노란 점은 계획한 자리, 흰 ×는 질량중심이다. 굵은 선은 엄지와 맞은편 손가락을 한 쌍씩 이었을 때 두 중점 사이의 구간이다.</figcaption>
</figure>

엄지와 검지가 똑같은 힘으로 들어 주면 두 힘의 효과는 두 접점의 한가운데를 들어 주는 것과 같다. 엄지와 중지도 마찬가지다. 이번 블록은 양쪽 면이 질량중심에서 같은 거리만큼 떨어져 있다. 어느 쌍에 무게를 더 맡기느냐에 따라 위로 받치는 힘의 중심을 두 중점 사이에서 옮길 수 있다.

S01의 두 중점은 질량중심을 기준으로 왼쪽 9.59 mm, 오른쪽 2.68 mm에 있다. 비율을 잘 고르면 가운데를 받칠 수 있다. 그런데 F01은 **가까운 점도 오른쪽으로 2.419 mm, 먼 점은 13.721 mm**에 있다. 어느 쪽에 맡겨도 블록은 같은 방향으로 돌아가려고 한다.

엄지와 중지가 한 쌍으로 각각 더 받치는 힘을 `a`, 엄지와 검지가 각각 더 받치는 힘을 `b`라고 하자. 한 쌍에는 두 손가락이 있으므로 중점까지의 거리에 2를 곱한다. 거리를 μm로 쓰면 모멘트를 0으로 만드는 조건은 다음과 같다.

<div style="margin:1.25em 0;padding:.85em 1em;border-left:3px solid var(--accent);background:var(--surface-accent);font-variant-numeric:tabular-nums;line-height:1.85;overflow-wrap:anywhere">
<strong>4,838 × a + 27,442 × b = 0</strong><br>단, a ≥ 0, b ≥ 0이고 a + b &gt; 0
</div>

힘을 아무리 다르게 나눠도 왼쪽은 양수다. 이 계산을 Lean으로 옮겼다. 힘은 μN 단위의 정수로 두었다.

```lean
theorem noBalance (a b : Int)
    (ha : 0 ≤ a) (hb : 0 ≤ b) (load : 0 < a + b) :
    4838 * a + 27442 * b ≠ 0 := by
  omega
```

이 한 줄의 결론은 **지금 닿은 자리에서 위로 받치는 힘만 늘려서는 균형을 잡을 수 없다**는 뜻이다. 손가락이 휘어 닿는 자리가 바뀌거나 옆으로 미는 힘을 바꾸면 다른 방법으로 균형을 잡을 수도 있다. 그래서 이런 자세는 보류했다.

동작 전에는 최대 가속과 감속, 여섯 방향의 당김까지 여덟 경우에 대해 힘 배분을 검사했다. 마지막으로 시뮬레이션에서 무엇을 성공으로 셀지도 한 줄로 적었다. `ready`는 준비와 조임, `raised`는 상승과 높이 유지, `holds`는 각 방향에서 끝까지 버텼는지를 뜻한다.

```lean
def liftSuccess (ready raised : Prop)
    (holds : Fin 6 → Prop) : Prop :=
  ready ∧ raised ∧ ∀ direction, holds direction
```

두 예시는 [Lean 4.35.0](https://github.com/leanprover/lean4/releases/tag/v4.35.0)에서 확인했다. 첫 예시의 [정수 산술 전술 `omega`](https://lean-lang.org/doc/reference/latest/Tactic-Proofs/Tactic-Reference/)가 증명한 건 위 식의 모순이다. 두 번째 식에 들어갈 실제 움직임은 시뮬레이션에서 측정했다.

<details style="margin:1.4em 0;padding:.9em 1em;border:1px solid var(--border);border-radius:.6em">
<summary style="cursor:pointer;font-weight:650">접촉 위치와 조임, 여덟 가지 하중의 계산식 보기</summary>

- 패드가 가장 볼록한 높이를 z₀로 잡았다. 손가락 안쪽을 향하는 축이 y일 때, 접점이 패드 안쪽에 있으려면 y &gt; √(x² + (z − z₀)²)여야 한다. 접촉 법선도 안쪽을 향하는 성분이 나머지 두 성분을 합친 길이보다 커야 한다. 손끝과 손톱 쪽을 거르려고 형상에서 정한 경계다.
- 엄지의 목표 누름힘 0.70 N을 맞은편 손가락들이 똑같이 나눠 맡도록 조임 명령을 만들었다. 힘 배분을 찾을 때는 각각의 목표값을 상한으로 썼다. 관절마다 강성 K × (q_ctrl − qpos)로 계산한 토크를 손가락 자체를 지탱하는 토크와 접촉에 필요한 토크의 합과 비교했다.
- 이동 거리 D, 시간 T, 진행률 u = t/T에 대해 위치를 D(10u³ − 15u⁴ + 6u⁵)로 잡았다. 양끝에서 속도와 가속도를 0으로 만들기 위해서다. 두 번 미분하면 최대 가속도의 크기는 10D/(√3 T²)이다. 100 mm 상승과 50 mm 이송 가정에 각각 0.902와 0.451 m/s²가 나온다.
- 손이 블록에 주는 접촉력의 합은 Σfᵢ = m(a − g) − F<sub>ext</sub>다. 여기서 a는 목표 가속도, g는 아래쪽 중력가속도다. 질량중심에서 접점까지의 벡터를 rᵢ라 하면 회전 평형식은 Σ(rᵢ × fᵢ) = 0이다. 검지와 중지의 누름힘은 서로 다를 수 있어, 위 그림에서는 각 높이에 누름힘을 곱해 더한 뒤 누름힘의 합으로 나눠 대표 높이를 구했다.
- 두 접점이 질량중심에서 서로 다른 거리에 있다면 중점을 그대로 쓸 수 없다. 위에서 본 엄지 좌표를 (xₜ, yₜ), 맞은편을 (xᵢ, yᵢ)라 하자. yₜ &gt; 0 &gt; yᵢ일 때 두 점을 잇는 선이 y = 0을 지나는 위치는 cᵢ = (yₜ xᵢ − xₜ yᵢ) / (yₜ − yᵢ)다. 위로 힘만 더하는 모델에서는 min cᵢ ≤ 0 ≤ max cᵢ가 필요하다. 두 면이 등거리인 이번 계획에서는 cᵢ = (xₜ + xᵢ) / 2가 된다.

</details>

## 새 파지 76건에서 얼마나 맞았을까?

물체 12종을 놓고 손목 위치와 손가락 각도를 바꿔 **파지 자세 76개**를 만들었다. 물체마다 질량은 15 g, 마찰계수는 0.80으로 맞췄다. 각 자세를 시도하기 전에 Lean으로 검사해 통과와 보류를 기록했다.

보류한 자세까지 76개를 전부 시뮬레이션했다. 통과한 자세만 집어 보면 **쓸 수 있는데도 놓친 자세**가 몇 개인지 알 수 없기 때문이다. 이 비교로 알 수 있는 건 주어진 자세를 얼마나 잘 가려냈는가다. Astra가 직접 만든 자세의 성공률은 따로 측정해야 한다.

<details style="margin:1.4em 0;padding:.9em 1em;border:1px solid var(--border);border-radius:.6em">
<summary style="cursor:pointer;font-weight:650">시뮬레이션에서 리프트 한 번을 성공으로 세는 기준</summary>

열린 손으로 접근하는 동안 블록에 부딪히거나 손이 책상에 닿으면 실패다. 닫기를 마칠 때 관절 오차는 0.025 rad까지 허용했다. 조임을 마칠 때까지 블록은 책상 위에 있어야 한다. 조인 뒤에는 엄지와 맞은편 손가락 한 개 이상에서 각각 0.01 N을 넘는 누름힘이 측정돼야 한다.

손목은 100 mm 올라가지만 블록은 조금 밀릴 수 있다. 블록이 처음보다 90 mm 이상 높은 곳에서 1초간 머물고 여섯 방향의 당김을 모두 견뎌야 한다. 조임 직후부터 손 안에서 10 mm 넘게 밀리거나 15° 넘게 돌면 실패다. 당길 때는 당기기 직전과 비교해 추가 변위 5 mm, 회전 5°까지 허용했다. 이때 손목이 목표 위치에서 1 mm 넘게 벗어나도 실패다. 계획한 패드 밖의 접촉도 2 ms마다 확인했다. 이 수치들은 이번 실험에서 정한 작업 기준이다.

</details>

시뮬레이션에서 40건이 성공하고 36건이 실패했다. 중점 조건까지 적용한 사전 검사는 **성공 40건 중 38건을 통과**시켰고 **실패 36건 중 34건을 보류**했다. 성공과 실패를 맞힌 건 모두 <strong>76건 중 72건(94.7%)</strong>이다.

| 무엇을 알고 싶은가? | 기하·힘 검사 | 중점 검사도 적용 |
| --- | ---: | ---: |
| 고른 자세 중 몇 개가 성공했나? (정밀도) | 39/58 · 67.2% | **38/40 · 95.0%** |
| 성공 가능한 40개 중 몇 개를 찾았나? (재현율) | 39/40 · 97.5% | **38/40 · 95.0%** |
| 골랐지만 실패한 자세 | 19개 | **2개** |
| 보류했지만 성공한 자세 | 1개 | **2개** |

표의 두 줄에 나온 95%는 출발점이 다르다. 첫 줄은 **통과시킨 40건**에서 출발한다. 그중 2건은 집어 보니 실패했다. 둘째 줄은 **실제로 성공한 40건**에서 출발한다. 그중 2건은 미리 보류해 놓칠 뻔했다. 중점 조건을 더하면서 실패할 자세를 17건 더 걸러낸 대신 성공할 자세도 한 건 더 놓쳤다.

### 통과했는데 실패한 두 자세는 어디서 빗나갔을까?

골랐지만 실패한 두 물체는 팔각 고리와 원판이었다. 둘 다 조일 때는 약지가 패드 안쪽에 잘 닿아 있었다. 그런데 들어 올리고 버티는 동안 닿는 자리가 조금씩 바뀌었다.

<figure>
<img src="/media/lean-agent-robot-control/p04.webp" alt="팔각 고리와 원판에서 약지 패드 경계 판정값이 조임 직후 +6.32, +6.33 mm에서 각각 −0.61, −4.07 mm로 바뀌었다." width="1980" height="900" loading="lazy" decoding="async" style="margin:0">
<figcaption style="margin-top:.45em;line-height:1.5;opacity:1">패드 안쪽을 향한 거리에서 중심축까지의 반경을 뺀 값이다. 0을 지나 음수가 되면 접점이 허용 범위를 벗어난다. 화살표는 두 시점의 차이를 보여 준다.</figcaption>
</figure>

처음 경계를 넘은 순간에도 패드가 향하는 방향은 괜찮았다. 두 경우 모두 문제가 된 건 **약지의 어느 부분이 닿고 있었는가**였다.

반대로 보류했는데 성공한 두 자세도 있었다. 병 모양에서는 계획할 때 찾지 못한 약지 접점이 조이는 동안 생겼다. 사다리꼴에서는 질량중심을 0.11 mm 비껴갔던 구간이 조인 뒤 여러 접점으로 다시 계산하자 중심을 포함했다. 이 결과를 보고 사전 판정을 바꾸지는 않았다.

## 자세 하나를 미리 검사하는 데 얼마나 걸릴까?

첫 비교에서 실패한 F01의 경우, 손을 움직이기 전에 보류하기까지 CPU 시간으로 약 **116 ms**가 들었다. 같은 자세를 바로 시뮬레이션해서 실패를 확인하는 데는 **1,125 ms**가 들었다. 앞에서 말한 1.454초는 블록이 기울 때까지 시뮬레이션 속에서 흐른 시간이다.

표의 두 열에 똑같은 자세를 넣었다. 숫자는 모두 **자세 한 개당 평균 CPU 시간**이다.

| 비교한 자세 | 사전 검사만 | 바로 시뮬레이션 |
| --- | ---: | ---: |
| **보류한 36개** | **113 ms** | **2,456 ms** |
| 통과한 40개 | 120 ms | 3,216 ms |
| 전체 76개 | 116 ms | 2,856 ms |

보류한 자세는 평균 113 ms에서 멈출 수 있다. 대신 성공할 두 자세도 놓친다. 통과한 자세는 여전히 시뮬레이션으로 확인해야 하니 한 건에 평균 120 ms가 더 든다.

<details style="margin:1.4em 0;padding:.9em 1em;border:1px solid var(--border);border-radius:.6em">
<summary style="cursor:pointer;font-weight:650">어디에 시간이 들었을까?</summary>

처음에는 힘과 중점 조건을 확인할 때 Lean을 각각 시작해 같은 수식을 다시 읽고 검사했다. 수식과 증명을 미리 컴파일하고 검사기를 한 번 켜서 자세를 하나씩 보내자, Lean 실행과 입출력에 든 시간이 같은 76개에서 자세당 약 80 ms에서 1.6 ms로 줄었다. 판정은 모두 같았다.

표에는 손과 물체를 배치하고, 충돌을 살피고, 접촉력 배분을 찾는 시간도 포함했다. 이 준비에만 평균 114 ms가 들었다. 두 방법 모두 매번 장면을 새로 만들었다. 검사기 시작과 종료 비용은 76개에 고르게 나눴다. 자세마다 검사기까지 새로 켜면 사전 검사 전체가 평균 194 ms였다.

자세 생성과 그림 제작, 최초 컴파일은 제외했다. 사전 검사는 자세마다 세 번, 직접 시뮬레이션은 한 번씩 측정했다. 실행 환경에 따라 시간은 달라진다.

</details>

## 첫 블록을 다시 집어 봤다

F01에서 중지는 분명 블록의 왼쪽을 누르고 있었다. 그런데 왜 왼쪽 다리가 처졌을까? 손가락 하나가 닿은 곳과 두 손가락이 함께 무게를 받치는 곳을 구분해 봤다.

[위에서 본 그림](#contact-plan)의 흰 ×, 즉 질량중심을 0으로 놓고 **손을 닫기 전에 계획한 접촉점**을 읽었다. 중지는 왼쪽으로 3.405 mm, 엄지는 오른쪽으로 8.243 mm에 있다. 두 손가락이 똑같이 들어 주면 그 한가운데인 **(−3.405 + 8.243) / 2 = +2.419 mm**에서 받치는 셈이다. 가장 왼쪽 손가락을 골라도 받치는 자리는 이미 중심 오른쪽이다.

검지는 중지보다 더 오른쪽인 +19.199 mm에 있다. 엄지와 검지의 중점은 +13.721 mm다. 검지에 맡기던 무게를 전부 중지로 넘겨도 중심에 닿지 않는다. 그래서 힘을 더 주기 전에 손을 놓는 자리부터 바꿔 보기로 했다.

두 중점 사이의 한가운데가 질량중심에 오도록 **손 전체를 왼쪽으로 약 8 mm 옮겼다.** 손가락 각도와 조임 명령, 마찰계수는 그대로 뒀다.

<div class="stages" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,max(295px,50% - 9px)),1fr));gap:28px 16px">
<figure>
<img src="/media/lean-agent-robot-control/f01.webp" alt="F01 · 다리 모양 · 실패. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 오른쪽에 대고 검지와 중지로 마주 잡아라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>F01 · 다리 모양 · 실패</strong><br><strong>Astra</strong>　엄지를 오른쪽에 대고 검지와 중지로 마주 잡아라.<br><strong class="lean-deferred">Lean</strong>　보류. 두 쌍 모두 중심 오른쪽만 받친다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/r01.webp" alt="R01 · 다시 잡기 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 세 손가락 모양을 유지한 채 손 전체를 왼쪽으로 옮겨라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>R01 · 다시 잡기 · 성공</strong><br><strong>Astra</strong>　세 손가락 모양을 유지한 채 손 전체를 왼쪽으로 옮겨라.<br><strong class="lean-pass">Lean</strong>　통과. 두 중점이 중심에서 같은 거리만큼 떨어져 있다.</figcaption>
</figure>
</div>

새 자세 R01은 중점 검사와 여덟 가지 하중 검사를 통과했다. 다시 집어 보니 블록은 여섯 방향으로 당겨도 끝까지 버텼다. 이 재시도는 76건의 평가를 마친 뒤 따로 진행했다.

Astra가 다음 자세를 고를 때는 “조금 더 세게 잡아 봐”보다 구체적인 힌트를 줄 수 있다. 가장 왼쪽 손가락으로도 중심을 받칠 수 없다면, 우선 손을 왼쪽으로 옮겨 보자는 것이다. 그 자리에서 패드가 끝까지 버텨 줄지는 직접 집어서 확인해야 한다.

## 성공한 파지 24개

시뮬레이션에서 끝까지 버틴 40건 중 물체마다 두 자세씩 골랐다. 같은 물체에서 엄지의 위치나 맞은편 손가락을 바꾸면 판정이 어떻게 달라지는지 비교해 보자. 특히 **병 모양 S15와 사다리꼴 S24**는 Lean이 보류했지만 실제로 집어 보니 성공한 두 경우다.

<div class="stages" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,max(295px,50% - 9px)),1fr));gap:28px 16px">
<figure>
<img src="/media/lean-agent-robot-control/s01.webp" alt="S01 · 다리 모양 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 중앙 왼쪽에, 맞은편엔 검지와 중지를 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S01 · 다리 모양 · 성공</strong><br><strong>Astra</strong>　엄지는 중앙 왼쪽에, 맞은편엔 검지와 중지를 대라.<br><strong class="lean-pass">Lean</strong>　통과. 두 쌍이 중심의 양쪽을 받친다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s13.webp" alt="S13 · 다리 모양 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 중앙 오른쪽에, 맞은편엔 중지와 약지를 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S13 · 다리 모양 · 성공</strong><br><strong>Astra</strong>　엄지는 중앙 오른쪽에, 맞은편엔 중지와 약지를 대라.<br><strong class="lean-pass">Lean</strong>　통과. 약지와 짝지으면 중심 왼쪽을 받친다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s02.webp" alt="S02 · 벽돌 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 가운데 대고 검지부터 약지까지 넓게 펴라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S02 · 벽돌 · 성공</strong><br><strong>Astra</strong>　엄지를 가운데 대고 검지부터 약지까지 넓게 펴라.<br><strong class="lean-pass">Lean</strong>　통과. 세 중점이 질량중심 양쪽에 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s14.webp" alt="S14 · 벽돌 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지와 맞은편 검지·중지를 같은 높이에 가깝게 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S14 · 벽돌 · 성공</strong><br><strong>Astra</strong>　엄지와 맞은편 검지·중지를 같은 높이에 가깝게 대라.<br><strong class="lean-pass">Lean</strong>　통과. 세 손가락으로 여덟 하중을 버틸 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s03.webp" alt="S03 · 병 모양 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 중지와 약지보다 조금 높게 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S03 · 병 모양 · 성공</strong><br><strong>Astra</strong>　엄지를 중지와 약지보다 조금 높게 대라.<br><strong class="lean-pass">Lean</strong>　통과. 중지와 약지에 힘을 나눠 중심을 받칠 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s15.webp" alt="S15 · 병 모양 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 높이고 맞은편에 검지부터 약지까지 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S15 · 병 모양 · 성공</strong><br><strong>Astra</strong>　엄지를 높이고 맞은편에 검지부터 약지까지 대라.<br><strong class="lean-deferred">Lean</strong>　보류. 계획한 약지 접점을 찾지 못했다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s04.webp" alt="S04 · 육각 기둥 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 높게 대고 반대 면을 검지·중지·약지로 눌러라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S04 · 육각 기둥 · 성공</strong><br><strong>Astra</strong>　엄지를 높게 대고 반대 면을 검지·중지·약지로 눌러라.<br><strong class="lean-pass">Lean</strong>　통과. 높이 차로 생기는 회전을 힘 배분으로 막을 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s16.webp" alt="S16 · 육각 기둥 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지와 맞은편 중지·약지를 비슷한 높이로 맞춰라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S16 · 육각 기둥 · 성공</strong><br><strong>Astra</strong>　엄지와 맞은편 중지·약지를 비슷한 높이로 맞춰라.<br><strong class="lean-pass">Lean</strong>　통과. 약지 쪽과 중지 쪽 사이에 중심이 놓인다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s05.webp" alt="S05 · 실 감개 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 살짝 높이고 중지와 약지로 반대편을 잡아라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S05 · 실 감개 · 성공</strong><br><strong>Astra</strong>　엄지를 살짝 높이고 중지와 약지로 반대편을 잡아라.<br><strong class="lean-pass">Lean</strong>　통과. 두 중점 사이에서 중심을 받칠 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s17.webp" alt="S17 · 실 감개 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 왼쪽 위에, 검지와 중지는 그보다 낮게 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S17 · 실 감개 · 성공</strong><br><strong>Astra</strong>　엄지는 왼쪽 위에, 검지와 중지는 그보다 낮게 대라.<br><strong class="lean-pass">Lean</strong>　통과. 높이가 달라도 여덟 하중에서 균형이 잡힌다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s06.webp" alt="S06 · 집 모양 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 가운데에, 검지·중지·약지는 아래쪽에 펼쳐라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S06 · 집 모양 · 성공</strong><br><strong>Astra</strong>　엄지는 가운데에, 검지·중지·약지는 아래쪽에 펼쳐라.<br><strong class="lean-pass">Lean</strong>　통과. 세 쌍이 받칠 수 있는 범위에 중심이 든다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s18.webp" alt="S18 · 집 모양 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 중앙 오른쪽에 대고 중지와 약지로 마주 잡아라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S18 · 집 모양 · 성공</strong><br><strong>Astra</strong>　엄지는 중앙 오른쪽에 대고 중지와 약지로 마주 잡아라.<br><strong class="lean-pass">Lean</strong>　통과. 엄지와 약지가 왼쪽도 받쳐 준다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s07.webp" alt="S07 · 손잡이 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 약지는 왼쪽, 중지는 오른쪽에 놓고 엄지와 마주 잡아라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S07 · 손잡이 · 성공</strong><br><strong>Astra</strong>　약지는 왼쪽, 중지는 오른쪽에 놓고 엄지와 마주 잡아라.<br><strong class="lean-pass">Lean</strong>　통과. 두 쌍에 무게를 나눠 균형을 잡을 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s19.webp" alt="S19 · 손잡이 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 중앙 위쪽에 대고 검지부터 약지까지 펴라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S19 · 손잡이 · 성공</strong><br><strong>Astra</strong>　엄지를 중앙 위쪽에 대고 검지부터 약지까지 펴라.<br><strong class="lean-pass">Lean</strong>　통과. 세 쌍의 중점이 중심 양쪽에 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s08.webp" alt="S08 · 팔각 고리 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지와 맞은편 검지·중지를 비슷한 높이에 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S08 · 팔각 고리 · 성공</strong><br><strong>Astra</strong>　엄지와 맞은편 검지·중지를 비슷한 높이에 대라.<br><strong class="lean-pass">Lean</strong>　통과. 세 손가락으로 여덟 하중을 모두 받칠 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s20.webp" alt="S20 · 팔각 고리 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 조금 높게, 맞은편엔 중지와 약지를 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S20 · 팔각 고리 · 성공</strong><br><strong>Astra</strong>　엄지는 조금 높게, 맞은편엔 중지와 약지를 대라.<br><strong class="lean-pass">Lean</strong>　통과. 두 중점이 고리의 중심을 양쪽에서 감싼다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s09.webp" alt="S09 · 아령 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 중앙에 대고 검지와 약지를 양쪽으로 벌려라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S09 · 아령 · 성공</strong><br><strong>Astra</strong>　엄지는 중앙에 대고 검지와 약지를 양쪽으로 벌려라.<br><strong class="lean-pass">Lean</strong>　통과. 양 끝의 중점 사이에 질량중심이 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s21.webp" alt="S21 · 아령 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 중앙 왼쪽에, 검지와 중지는 더 낮게 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S21 · 아령 · 성공</strong><br><strong>Astra</strong>　엄지는 중앙 왼쪽에, 검지와 중지는 더 낮게 대라.<br><strong class="lean-pass">Lean</strong>　통과. 검지와 짝지으면 중심 오른쪽도 받친다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s10.webp" alt="S10 · 원판 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지와 마주 보게 중지를 오른쪽, 약지를 왼쪽에 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S10 · 원판 · 성공</strong><br><strong>Astra</strong>　엄지와 마주 보게 중지를 오른쪽, 약지를 왼쪽에 대라.<br><strong class="lean-pass">Lean</strong>　통과. 두 쌍으로 원판 중심을 받칠 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s22.webp" alt="S22 · 원판 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지와 검지·중지를 거의 같은 높이로 맞춰라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S22 · 원판 · 성공</strong><br><strong>Astra</strong>　엄지와 검지·중지를 거의 같은 높이로 맞춰라.<br><strong class="lean-pass">Lean</strong>　통과. 세 손가락의 마찰 한도 안에서 균형이 잡힌다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s11.webp" alt="S11 · T자 블록 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 중앙 오른쪽에, 맞은편엔 검지와 중지를 대라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S11 · T자 블록 · 성공</strong><br><strong>Astra</strong>　엄지는 중앙 오른쪽에, 맞은편엔 검지와 중지를 대라.<br><strong class="lean-pass">Lean</strong>　통과. 엄지와 중지의 중점은 중심 왼쪽에 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s23.webp" alt="S23 · T자 블록 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 조금 높이고 중지와 약지를 벌려 잡아라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S23 · T자 블록 · 성공</strong><br><strong>Astra</strong>　엄지를 조금 높이고 중지와 약지를 벌려 잡아라.<br><strong class="lean-pass">Lean</strong>　통과. 중지와 약지에 힘을 나눠 중심을 받칠 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s12.webp" alt="S12 · 사다리꼴 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지를 중앙에 두고 검지·중지·약지를 넓게 펴라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S12 · 사다리꼴 · 성공</strong><br><strong>Astra</strong>　엄지를 중앙에 두고 검지·중지·약지를 넓게 펴라.<br><strong class="lean-pass">Lean</strong>　통과. 양 끝 중점 사이에서 균형을 잡을 수 있다.</figcaption>
</figure>
<figure>
<img src="/media/lean-agent-robot-control/s24.webp" alt="S24 · 사다리꼴 · 성공. 옆과 정면에서 본 3D와 같은 순간의 단면도. 엄지는 오른쪽에 대고 중지와 약지로 마주 잡아라." width="1800" height="1548" loading="lazy" decoding="async" style="margin:0">
<figcaption style="font-size:.85em;line-height:1.55;opacity:1;margin:.55em 0 0;text-align:left;word-break:keep-all;overflow-wrap:anywhere"><strong>S24 · 사다리꼴 · 성공</strong><br><strong>Astra</strong>　엄지는 오른쪽에 대고 중지와 약지로 마주 잡아라.<br><strong class="lean-deferred">Lean</strong>　보류. 가장 왼쪽 중점도 중심 오른쪽에 있다.</figcaption>
</figure>
</div>

## 다음에는 무엇을 확인할까?

바로 위의 S12와 S24는 같은 사다리꼴 블록을 끝까지 놓치지 않았다. 그런데 S24에서는 블록이 손 안에서 더 많이 미끄러지고 돌아갔다. **같은 물체를 좀 더 안정적으로 잡으려면 무엇을 바꿔야 할까?**

두 가지 방법을 비교해 보려 한다. 하나는 미끄러짐과 회전의 허용치를 낮춰 이미 만든 자세를 더 엄격하게 가려내는 것이다. 다른 하나는 Astra가 자세를 만들 때부터 어느 손가락을 어디에 대면 좋을지 안내하는 것이다. 같은 물체로 두 방법을 시험해, 미끄러짐과 회전이 얼마나 줄고 쓸 수 있는 자세가 몇 개나 남는지 살펴볼 생각이다.

검사할 수 있는 파지 자세의 범위도 넓히고 싶다. 지금까지는 손가락 패드로 물체의 양쪽을 눌러 잡았다. 컵을 감싸 쥘 때처럼 **손가락 여러 마디와 손바닥이 함께 닿는 자세**에서는 어디에 무게가 얼마나 실릴까? 이때도 손을 움직이기 전에 힘의 균형을 Lean으로 확인해 보려 한다.

최종 목표는 물리 엔진의 접촉 및 마찰력 계산을 Lean으로 옮겨, **시간 *t*가 지난 뒤 물체가 손 안에서 얼마나 미끄러지고 회전할지 예측하는 수식 모델**을 만드는 것이다.
