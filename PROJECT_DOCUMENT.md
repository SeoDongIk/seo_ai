# AI 도입 온톨로지 3D 맵 — 프로젝트 문서

## 1. 프로젝트 개요

### 1.1 프로젝트명
**AI 도입 온톨로지 3D 맵 (AI Adoption Ontology 3D Map)**

### 1.2 목적
한국 시장에서 "기업의 AI 도입"이라는 주제를 둘러싼 전체 키워드 생태계를 온톨로지(Ontology)로 구조화하고, 이를 3D 인터랙티브 네트워크 그래프로 시각화한 프로젝트이다. 단순한 키워드 나열이 아니라, 검색자의 인지 여정(Awareness → Understanding → Application → Execution)에 따른 4개 레이어와 3개 브릿지 레이어로 계층화하여, SEO/콘텐츠 마케팅 전략의 설계도로 직접 활용할 수 있도록 제작되었다.

### 1.3 핵심 가치
1. **콘텐츠 전략 설계도**: 어떤 키워드의 글을 쓰고, 어디로 내부 링크를 걸고, 사이트 어디에 배치할지 결정할 수 있다
2. **키워드 볼륨 시각화**: 노드 크기가 월간 추정 검색량에 비례하여 유입 잠재력을 직관적으로 파악할 수 있다
3. **콘텐츠 흐름(Content Flow)**: 브릿지 키워드에 내장된 "콘텐츠 흐름" 속성이 글의 목차와 내부 링크 전략을 직접 제시한다

### 1.4 기술 스택
- **렌더링 엔진**: Three.js r128 (WebGL 기반 3D 렌더링)
- **파일 형식**: 단일 HTML 파일 (외부 의존성: Three.js CDN만 사용)
- **호환 환경**: 모던 브라우저 (Chrome, Firefox, Safari, Edge)
- **파일 크기**: 약 750줄, ~35KB

### 1.5 데이터 기준일
- 키워드 볼륨 데이터: 2025년 하반기 ~ 2026년 1분기 한국 시장 기준
- MAU 데이터: 한국 앱 분석 리포트(오픈서베이, 앱 분석 업체 데이터) 기반 추정치
- 정확한 네이버 키워드 검색량은 네이버 광고 키워드 도구를 통한 별도 검증 필요


---

## 2. 온톨로지 구조

### 2.1 계층 설계 원칙

이 온톨로지는 **검색자의 인지 여정(Cognitive Journey)**을 기준으로 계층을 나눈다. 하위 레벨일수록 추상적·기초적이고, 상위 레벨일수록 구체적·실행적이다.

```
Level 0 (유입 키워드)     ← 의도가 옅고 볼륨이 큰 범용 키워드
  ◆ Bridge 0→1           ← "관심 → 이해" 전환 키워드
Level 1 (기초 개념)       ← AI 도입의 근본 원리와 경제 개념
  ◆ Bridge 1→2           ← "이해 → 적용" 전환 키워드
Level 2 (도메인 전략)     ← 특정 업무/산업 분야의 AI 적용 전략
  ◆ Bridge 2→3           ← "적용 → 실행" 전환 키워드
Level 3 (구체적 실행)     ← 특정 기업 규모/산업의 실행 단계 키워드
```

### 2.2 레벨별 상세 정의

#### Level 0 — 유입 키워드 (High Volume Traffic Keywords)
- **역할**: 대량 트래픽을 유입시키는 범용 키워드. 검색 의도(intent)가 넓고 분산적이다.
- **색상**: 녹색 (`#50ff96`)
- **형태**: 구(Sphere), 노드 크기가 볼륨에 비례
- **3D 위치**: 가장 바깥쪽 궤도 (반경 ~185), Y축 +48 (상단)
- **노드 수**: 22개
- **하위 분류**:
  - `traffic_brand` (8개): AI 서비스 브랜드명. ChatGPT, 제미나이, 클로드, 퍼플렉시티, 코파일럿, 뤼튼, 그록, 딥시크
  - `traffic_concept` (6개): 일반 AI 개념. AI/인공지능, 생성형 AI, 프롬프트, AI 챗봇, AI 이미지 생성, AI 검색
  - `traffic_tech` (8개): 기술 용어. LLM, AI 에이전트, RAG, 딥러닝, 머신러닝, 파인튜닝, GPT API, AI 코딩
- **볼륨 범위**: 25,000 ~ 5,000,000/월

#### Bridge 0→1 — 관심 → 이해 (Awareness → Understanding)
- **역할**: Level 0의 범용 관심을 Level 1의 기초 개념 이해로 전환하는 징검다리 콘텐츠 키워드
- **색상**: 주황색 (`#ffaa32`)
- **형태**: 팔면체(Octahedron) — 다이아몬드 형태로 브릿지임을 시각적으로 구분
- **3D 위치**: Level 0과 Level 1 사이 궤도 (반경 ~120), Y축 +8
- **노드 수**: 5개
- **키워드**: AI 활용법(15만), AI 트렌드 2026(8만), 프롬프트 엔지니어링(6만), AI 서비스 비교(5만), 에이전틱 AI(4만)
- **고유 속성**: `콘텐츠흐름`, `추천콘텐츠` — 글의 목차 구조와 추천 콘텐츠 형태를 직접 제시

#### Level 1 — 기초 개념 (Foundation Concepts)
- **역할**: AI 도입의 근본 원리, 경제 개념, 조직 역량, 기술 기반 요소
- **색상**: 핑크 (`#ff6b9d`)
- **형태**: 구(Sphere)
- **3D 위치**: 가장 안쪽 궤도 (반경 ~55), Y축 -38 (하단)
- **노드 수**: 18개
- **하위 분류**:
  - `strategy` (7개): AI 도입, 거버넌스, 인센티브, 업무구조 재설계, 의사결정구조, 조직수용성, 정부 지원금(government 도메인이지만 Level 1)
  - `cost` (5개): KPI, 한계비용 제로, 가치잉여, 비즈니스모델 혁신, ROI
  - `data` (6개): 자원최적화, GPU활용률, 유휴자원, 데이터자산화, 데이터플라이휠, sLM
- **볼륨 범위**: 800 ~ 40,000/월

#### Bridge 1→2 — 이해 → 적용 (Understanding → Application)
- **역할**: 기초 개념을 이해한 후 구체적인 도메인 전략으로 넘어가는 전환 키워드
- **색상**: 핑크-밝은 계열 (`#ff7eb3`)
- **형태**: 팔면체(Octahedron)
- **3D 위치**: Level 1과 Level 2 사이 궤도 (반경 ~85), Y축 -18
- **노드 수**: 6개
- **키워드**: 디지털 전환 DX/AX(1.5만), 업무 자동화 방법(8천), 데이터 분석 AI(8천), AI 파일럿 프로젝트(5천), AI 내재화(3천), AI ROI 측정 방법(3천)
- **고유 속성**: `콘텐츠흐름`, `추천콘텐츠`, `시장데이터`

#### Level 2 — 도메인 전략 (Domain Strategy)
- **역할**: 특정 업무 분야/산업에서의 AI 적용 전략 및 방법론
- **색상**: 노랑 (`#ffd93d`)
- **형태**: 구(Sphere)
- **3D 위치**: 중간 궤도 (반경 ~110), Y축 -5
- **노드 수**: 16개
- **하위 분류**:
  - `manufacturing` (4개): 생산 자동화 AI, 공정 품질관리 AI, 제조 데이터 AI 분석, 제조 품질 예측 AI
  - `automation` (8개): 생성형 AI 업무자동화, AI 에이전트(구축), RAG 구축, 사내 문서 검색 AI, AI 상담사, 영업 자동화 AI, 사내 지식관리 AI, 개발 생산성 AI 도구
  - `cost` (3개): AI 도입 비용 절감, AI 업무 효율화 KPI
  - `strategy` (2개): AI 전환 전략 수립, AI PoC 진행방법
- **볼륨 범위**: 1,500 ~ 5,000/월

#### Bridge 2→3 — 적용 → 실행 (Application → Execution)
- **역할**: 도메인 전략이 확정된 후 실제 실행(계약, 신청, 구축)으로 넘어가는 전환 키워드
- **색상**: 밝은 파랑 (`#88ddff`)
- **형태**: 팔면체(Octahedron)
- **3D 위치**: Level 2와 Level 3 사이 궤도 (반경 ~130), Y축 +12
- **노드 수**: 6개
- **키워드**: 스마트팩토리 구축(8천), 정부 AI 지원사업 2026(8천), AI 도입 성공 사례(6천), AI 컨설팅 업체 추천(5천), 노코드 AI(5천), AI SaaS 플랫폼(4천)
- **고유 속성**: `콘텐츠흐름`, `추천콘텐츠`, `시장데이터`

#### Level 3 — 구체적 실행 (Specific Execution)
- **역할**: 특정 기업 규모/산업/제도에 특화된 실행 단계의 키워드
- **색상**: 시안 (`#6bcfff`)
- **형태**: 구(Sphere)
- **3D 위치**: 바깥쪽 궤도 (반경 ~155), Y축 +28
- **노드 수**: 18개
- **하위 분류**:
  - `strategy` (3개): 중소기업 AI 도입 방법, 중견기업 AX 컨설팅, AI PoC 성공 사례
  - `manufacturing` (5개): 제조업 AI 컨설팅, 스마트공장 AI 고도화, 제조 AI 도입 사례, 제조업 AI 활용 교육
  - `automation` (7개): 생성형 AI 업무자동화 사례, AI 에이전트 구축 비용, 고객센터 AI 자동화, RAG 구축 사례, AI 상담사 도입 효과, 영업 자동화 AI 사례, 기업용 생성형 AI 구축
  - `cost` (3개): 중소기업 AI 도입 비용, AX 도입 ROI
  - `government` (2개): AI 바우처 신청방법, AX 스프린트 지원사업
- **볼륨 범위**: 1,200 ~ 6,000/월


---

## 3. 노드(Node) 데이터 스키마

### 3.1 공통 필드

| 필드명 | 타입 | 필수 | 설명 |
|--------|------|------|------|
| `id` | string | O | 고유 식별자 (영문 snake_case) |
| `label` | string | O | 화면에 표시되는 한글 라벨 |
| `level` | number | O | 계층 레벨. 0, 0.5, 1, 1.5, 2, 2.5, 3 중 하나 |
| `domain` | string | O | 소속 도메인 (아래 3.2 참조) |
| `volume` | number | △ | 월간 추정 검색량 (정수) |
| `volumeLabel` | string | △ | 검색량의 사람이 읽기 쉬운 표현 (예: "~15만/월") |
| `props` | object | O | 노드의 속성 정보 (아래 3.3 참조) |
| `bridge` | boolean | △ | 브릿지 노드 여부 (true일 때만 존재) |
| `bridgeFrom` | number | △ | 브릿지가 연결하는 하위 레벨 (bridge=true일 때) |
| `bridgeTo` | number | △ | 브릿지가 연결하는 상위 레벨 (bridge=true일 때) |

### 3.2 도메인(Domain) 목록

| 도메인 ID | 분류 | 설명 | 해당 노드 수 |
|-----------|------|------|-------------|
| `traffic_brand` | 유입-브랜드 | AI 서비스 브랜드명 | 8 |
| `traffic_concept` | 유입-개념 | 일반 AI 개념 키워드 | 6 |
| `traffic_tech` | 유입-기술 | 기술 전문 용어 | 8 |
| `bridge_0_1` | 브릿지 | 관심→이해 전환 | 5 |
| `bridge_1_2` | 브릿지 | 이해→적용 전환 | 6 |
| `bridge_2_3` | 브릿지 | 적용→실행 전환 | 6 |
| `strategy` | 코어 | 조직/전략 | 12 |
| `manufacturing` | 코어 | 제조/생산 | 9 |
| `automation` | 코어 | 업무자동화/GenAI | 15 |
| `cost` | 코어 | 비용/ROI | 11 |
| `data` | 코어 | 데이터/기술 | 6 |
| `government` | 코어 | 정부지원 | 3 |

### 3.3 props 객체 필드

| 필드명 | 출현 조건 | 설명 |
|--------|-----------|------|
| `type` | 전체 | 노드의 유형 분류 (예: "서비스 브랜드", "브릿지 키워드", "사례 연구") |
| `definition` | 전체 | 키워드의 정의 |
| `MAU_한국` | Level 0 (브랜드) | 한국 내 월간 활성 사용자 수 추이 |
| `의도분포` | Level 0 일부 | 검색 의도 비율 (정보탐색/학습/도입검토) |
| `트렌드` | Level 0 일부 | 검색 트렌드 동향 |
| `관련검색` | Level 0 일부 | 관련 검색어 |
| `relatedTo` | Level 1 | 관련 기초 개념 |
| `parent` | Level 2-3 | 상위 레벨의 연결 노드 |
| `target` | Level 3 | 대상 기업 규모/유형 |
| `output` | Level 2 일부 | 이 전략의 산출물 |
| `콘텐츠흐름` | Bridge만 | A → B → C 형태의 콘텐츠 전개 흐름 |
| `추천콘텐츠` | Bridge만 | 이 키워드로 제작할 추천 콘텐츠 유형 |
| `시장데이터` | Bridge 일부 | 관련 시장 통계/데이터 포인트 |
| `검색의도` | Bridge 일부 | 검색 의도 비율 분석 |


---

## 4. 엣지(Edge) 연결 구조

### 4.1 총 엣지 수
약 **150개**의 연결선이 존재하며, 다음 7개 유형으로 분류된다.

### 4.2 엣지 유형

| 유형 | 설명 | 색상 | 투명도 | 예시 |
|------|------|------|--------|------|
| Level 0 ↔ Level 0 | 유입 키워드 간 관계 | `#2a5540` | 0.12 | ChatGPT ↔ LLM |
| Level 0 → Bridge 0→1 | 유입에서 첫 번째 브릿지로 | `#ffaa32` | 0.25 | ChatGPT → AI 활용법 |
| Bridge 0→1 → Level 1 | 첫 번째 브릿지에서 기초로 | `#ffaa32` | 0.25 | AI 활용법 → AI 도입 |
| Level 1 내부 | 기초 개념 간 관계 | `#28304a` | 0.15 | ROI ↔ KPI |
| Level 1 → Bridge 1→2 | 기초에서 두 번째 브릿지로 | `#ff7eb3` | 0.25 | ROI → AI ROI 측정 방법 |
| Bridge 1→2 → Level 2 | 두 번째 브릿지에서 도메인으로 | `#ff7eb3` | 0.25 | 업무 자동화 방법 → 생성형 AI 업무자동화 |
| Level 2 → Bridge 2→3 | 도메인에서 세 번째 브릿지로 | `#88ddff` | 0.25 | 생산 자동화 AI → 스마트팩토리 구축 |
| Bridge 2→3 → Level 3 | 세 번째 브릿지에서 구체 실행으로 | `#88ddff` | 0.25 | AI 도입 성공 사례 → 제조 AI 도입 사례 |
| Level 0 → Level 2 (직통) | 고볼륨 키워드에서 도메인으로의 직접 연결 | `#2a5540` | 0.12 | ChatGPT → 개발 생산성 AI 도구 |

### 4.3 엣지 설계 원칙
1. **정합성 우선**: 두 키워드 간 콘텐츠 연결이 자연스러운 경우에만 엣지를 생성
2. **양방향 가시성**: 호버 시 연결된 모든 노드가 하이라이트되어 관계 파악이 가능
3. **직통 엣지**: Level 0에서 Level 2로의 직접 연결은 매우 강한 관계(예: 'AI 코딩' → '개발 생산성 AI 도구')에만 허용
4. **브릿지 경유 원칙**: 대부분의 트래픽 흐름은 Bridge를 경유하도록 설계


---

## 5. 3D 시각화 구현

### 5.1 공간 배치 (Spatial Layout)

맵은 **원통형 다층 구조**로 배치되어 있다.

```
Y축 (높이)                  반경 (수평 거리)
+48  ── Level 0 ──────────── 185
+12  ── Bridge 2→3 ─────── 130
+ 8  ── Bridge 0→1 ─────── 120
- 5  ── Level 2 ──────────── 110
-18  ── Bridge 1→2 ─────── 85
-38  ── Level 1 ──────────── 55
+28  ── Level 3 ──────────── 155
```

각 도메인은 XZ 평면에서 특정 각도(radian)에 배치된다:

| 도메인 | 각도 (radian) | 시계 방향 위치 |
|--------|--------------|---------------|
| traffic_brand | 0 | 12시 |
| traffic_concept | π/5 | 1시 |
| traffic_tech | 2π/5 | 2시 |
| manufacturing | 3π/5 | 4시 |
| automation | 4π/5 | 5시 |
| strategy | π | 6시 |
| cost | 7π/5 | 8시 |
| data | 8π/5 | 10시 |
| government | 9π/5 | 11시 |

### 5.2 노드 크기 산출 공식

볼륨 스케일링이 활성화되어 있을 때(`volumeScaling = true`):

```javascript
function getNodeSize(node) {
  const v = node.volume || 1000;
  if (v >= 1000000) return 6.5 + Math.log10(v / 1000000) * 3.5;  // ChatGPT 등 메가 노드
  if (v >= 100000)  return 4.0 + (v / 1000000) * 5;               // 고볼륨 유입
  if (v >= 10000)   return 2.8 + (v / 100000) * 2.5;              // 중볼륨
  return 1.6 + (v / 10000) * 2;                                    // 저볼륨
}
```

비활성화 시 고정 크기: Level 0=4, Level 1=3, Level 2=2.5, Level 3=2, Bridge=2.5

### 5.3 노드 형태 구분

| 레벨 유형 | 3D Geometry | 세그먼트 수 | 의미 |
|-----------|-------------|------------|------|
| Level 0 (유입) | SphereGeometry | 32 | 매끄러운 큰 구체 → 볼륨이 큰 핵심 키워드 |
| Level 1-3 (코어) | SphereGeometry | 20 | 일반 구체 → 온톨로지 본체 노드 |
| Bridge (브릿지) | OctahedronGeometry | - | 다이아몬드/팔면체 → 전환점 역할의 시각적 강조 |

### 5.4 시각 효과

1. **Glow Effect**: 각 노드 주변에 투명한 발광 구체 (Level 0: 반경 2.2배, opacity 0.1 / 코어: 반경 1.5배, opacity 0.05)
2. **Orbital Ring**: 볼륨 10만 이상의 Level 0 노드에만 수평 링 표시
3. **Float Animation**: 모든 노드가 Y축으로 미세하게 부유 (Level 0: 진폭 1.6, Bridge: 진폭 1.5, 코어: 진폭 0.9)
4. **Bridge Rotation**: 브릿지 노드(팔면체)는 Y축 기준 천천히 자전
5. **Glow Pulse**: Level 0과 Bridge 노드의 glow가 시간에 따라 맥동
6. **Starfield**: 배경에 3,000개의 랜덤 파티클로 우주 효과
7. **Orbital Guides**: 각 레벨의 Y축 높이에 반투명 원형 가이드라인


---

## 6. 인터랙션 기능

### 6.1 카메라 컨트롤

| 조작 | 동작 |
|------|------|
| 마우스 좌클릭 + 드래그 | 카메라 궤도 회전 (theta, phi 각도 변경) |
| 마우스 스크롤 | 줌 인/아웃 (거리 100~800 범위) |
| "카메라 리셋" 버튼 | theta=0, phi=π/7, 거리=420으로 초기화 |
| "자동 회전" 버튼 | theta에 0.0012/frame 자동 증가 (토글) |

카메라는 **Orbit Control** 방식으로, pivot 점(0, 5, 0)을 중심으로 구면 좌표계로 이동한다.

### 6.2 노드 호버 인터랙션

1. **Raycaster**가 매 프레임 마우스 위치에서 광선을 발사하여 노드와의 교차를 검사
2. 노드 위에 마우스가 올라가면:
   - 해당 노드: emissiveIntensity=1, scale=1.5배
   - 연결된 노드들: emissiveIntensity=0.6, scale=1.2배
   - 연결된 엣지: opacity=0.6, 색상을 호버 노드 색상으로 변경
   - **비연결 노드**: opacity=0.06으로 거의 투명 처리 (포커스 효과)
   - 비연결 라벨: opacity=0.04
3. 툴팁 표시 내용:
   - 노드 라벨, 레벨 뱃지, 브릿지 뱃지(해당 시), 볼륨 뱃지
   - 도메인 정보
   - props 전체 속성 (콘텐츠흐름, 추천콘텐츠 제외 — 별도 섹션으로 표시)
   - 콘텐츠흐름 (Bridge 노드만)
   - 추천콘텐츠 (Bridge 노드만)
   - 연결 노드 수

### 6.3 필터링 기능

우측 상단 패널에서 체크박스로 도메인별 노드를 표시/숨김할 수 있다.

**기본 도메인 필터** (6개):
제조/생산, 업무자동화/GenAI, 조직/전략, 비용/ROI, 데이터/기술, 정부지원

**유입 키워드 필터** (3개):
브랜드, 일반 개념, 기술 용어

**브릿지 키워드 필터** (3개):
Bridge 0→1, Bridge 1→2, Bridge 2→3

필터 해제 시 해당 도메인의 노드가 `visible=false`가 되고, 양쪽 끝이 모두 보이는 엣지만 표시된다.

### 6.4 하단 컨트롤 버튼

| 버튼 | 기능 | 기본값 |
|------|------|--------|
| 자동 회전 | 카메라 자동 궤도 회전 on/off | ON |
| 카메라 리셋 | 초기 시점으로 복원 | - |
| 라벨 표시 | 노드 라벨 스프라이트 on/off | ON |
| 볼륨 크기 | 노드 크기를 볼륨 비례/고정 토글 | ON (비례) |
| 브릿지 강조 | 브릿지 노드와 엣지의 강조 on/off | ON |


---

## 7. 전체 노드 목록 (85개)

### 7.1 Level 0 — 유입 키워드 (22개)

| ID | 라벨 | 도메인 | 볼륨 |
|----|------|--------|------|
| chatgpt | ChatGPT | traffic_brand | 5,000,000 |
| ai_keyword | AI / 인공지능 | traffic_concept | 3,000,000 |
| gemini | 제미나이 (Gemini) | traffic_brand | 800,000 |
| perplexity | 퍼플렉시티 | traffic_brand | 600,000 |
| wrtn | 뤼튼 | traffic_brand | 500,000 |
| copilot | 코파일럿 (Copilot) | traffic_brand | 400,000 |
| grok | 그록 (Grok) | traffic_brand | 350,000 |
| claude | 클로드 (Claude) | traffic_brand | 300,000 |
| ai_image | AI 이미지 생성 | traffic_concept | 250,000 |
| deepseek | 딥시크 (DeepSeek) | traffic_brand | 250,000 |
| genai_keyword | 생성형 AI | traffic_concept | 200,000 |
| prompt_keyword | 프롬프트 | traffic_concept | 180,000 |
| ai_chatbot | AI 챗봇 | traffic_concept | 150,000 |
| llm_keyword | LLM | traffic_tech | 120,000 |
| ai_agent_keyword | AI 에이전트 | traffic_tech | 100,000 |
| ai_search | AI 검색 | traffic_concept | 80,000 |
| ai_coding | AI 코딩 | traffic_tech | 70,000 |
| deeplearning_keyword | 딥러닝 | traffic_tech | 60,000 |
| machinelearning_keyword | 머신러닝 | traffic_tech | 55,000 |
| rag_keyword | RAG | traffic_tech | 50,000 |
| finetuning_keyword | 파인튜닝 | traffic_tech | 30,000 |
| gpt_api | GPT API | traffic_tech | 25,000 |

### 7.2 Bridge 0→1 — 관심→이해 (5개)

| ID | 라벨 | 볼륨 | 콘텐츠 흐름 |
|----|------|------|-------------|
| br_ai_usage | AI 활용법 | 150,000 | ChatGPT 사용법 → 업무에 AI 적용하기 → AI 도입 검토 |
| br_ai_trend | AI 트렌드 2026 | 80,000 | 트렌드 인지 → 비즈니스 혁신 방향 탐색 |
| br_prompt_eng | 프롬프트 엔지니어링 | 60,000 | 프롬프트 작성법 → 프롬프트 설계 내재화 → 업무구조 재설계 |
| br_ai_compare | AI 서비스 비교 | 50,000 | 서비스별 비교 → 선택 기준 → ROI 사전 평가 |
| br_agentic_ai | 에이전틱 AI | 40,000 | AI 에이전트 이해 → 업무 자율화 인식 → 의사결정구조 재설계 검토 |

### 7.3 Level 1 — 기초 개념 (18개)

| ID | 라벨 | 도메인 | 볼륨 |
|----|------|--------|------|
| kpi | KPI | cost | 40,000 |
| roi | ROI | cost | 25,000 |
| incentive | 인센티브 | strategy | 15,000 |
| gov_subsidy | 정부 지원금 | government | 12,000 |
| ai_adoption | AI 도입 | strategy | 8,000 |
| slm | sLM | data | 8,000 |
| governance | 거버넌스 | strategy | 5,000 |
| biz_innovation | 비즈니스모델 혁신 | cost | 3,000 |
| gpu_util | GPU활용률 | data | 3,000 |
| data_asset | 데이터자산화 | data | 2,500 |
| marginal_cost_zero | 한계비용 제로 | cost | 2,000 |
| decision_structure | 의사결정구조 | strategy | 2,000 |
| data_flywheel | 데이터플라이휠 | data | 1,800 |
| resource_opt | 자원최적화 | data | 1,500 |
| work_redesign | 업무구조 재설계 | strategy | 1,500 |
| idle_resource | 유휴자원 | data | 1,200 |
| org_acceptance | 조직수용성 | strategy | 1,000 |
| value_surplus | 가치잉여 | cost | 800 |

### 7.4 Bridge 1→2 — 이해→적용 (6개)

| ID | 라벨 | 볼륨 | 콘텐츠 흐름 |
|----|------|------|-------------|
| br_dx_ax | 디지털 전환 (DX/AX) | 15,000 | DX 필요성 인식 → AX 전략 수립 → 도메인별 적용 계획 |
| br_work_auto_method | 업무 자동화 방법 | 8,000 | 자동화 대상 식별 → 도구 선정 → 생성형AI/RPA/에이전트 적용 |
| br_data_analysis_ai | 데이터 분석 AI | 8,000 | 데이터 자산 확보 → AI 분석 도구 선정 → 제조 데이터 분석 적용 |
| br_ai_pilot | AI 파일럿 프로젝트 | 5,000 | AI 도입 의사결정 → 파일럿 KPI 설계 → AI PoC 진행 |
| br_ai_internalize | AI 내재화 | 3,000 | AI 수용도 평가 → 부서별 계획 → 업무자동화 파일럿 실행 |
| br_ai_roi_method | AI ROI 측정 방법 | 3,000 | ROI 개념 → 효과 측정 프레임워크 → KPI 설정 |

### 7.5 Level 2 — 도메인 전략 (16개)

| ID | 라벨 | 도메인 | 볼륨 |
|----|------|--------|------|
| genai_automation | 생성형 AI 업무자동화 | automation | 5,000 |
| ai_counselor | AI 상담사 | automation | 4,500 |
| ai_agent | AI 에이전트 (구축) | automation | 4,000 |
| rag_build | RAG 구축 | automation | 3,500 |
| dev_productivity | 개발 생산성 AI 도구 | automation | 3,500 |
| production_auto | 생산 자동화 AI | manufacturing | 3,000 |
| doc_search_ai | 사내 문서 검색 AI | automation | 3,000 |
| knowledge_mgmt | 사내 지식관리 AI | automation | 2,800 |
| quality_ai | 공정 품질관리 AI | manufacturing | 2,500 |
| cost_reduction | AI 도입 비용 절감 | cost | 2,500 |
| mfg_predict | 제조 품질 예측 AI | manufacturing | 2,200 |
| ai_poc | AI PoC 진행방법 | strategy | 2,000 |
| sales_auto | 영업 자동화 AI | automation | 2,000 |
| mfg_data_analysis | 제조 데이터 AI 분석 | manufacturing | 1,800 |
| ax_strategy | AI 전환 전략 수립 | strategy | 1,500 |
| efficiency_kpi | AI 업무 효율화 KPI | cost | 1,500 |

### 7.6 Bridge 2→3 — 적용→실행 (6개)

| ID | 라벨 | 볼륨 | 콘텐츠 흐름 |
|----|------|------|-------------|
| br_smart_factory_build | 스마트팩토리 구축 | 8,000 | 생산 자동화 AI 전략 → 구축 범위 설정 → 정부 지원 연계 |
| br_gov_ai_program | 정부 AI 지원사업 2026 | 8,000 | 지원 가능성 인지 → 지원사업 비교 → 바우처/스프린트 신청 |
| br_ai_success_case | AI 도입 성공 사례 | 6,000 | AI 적용 분야 결정 → 유사 기업 사례 탐색 → 실행 계획 수립 |
| br_ai_consulting_firm | AI 컨설팅 업체 추천 | 5,000 | AI 전환 전략 확정 → 컨설팅 업체 비교 → 전문 컨설팅 계약 |
| br_nocode_ai | 노코드 AI | 5,000 | AI 비용 부담 → 노코드 플랫폼 발견 → 직접 구축 |
| br_ai_saas | AI SaaS 플랫폼 | 4,000 | 자체 구축 vs SaaS 비교 → 비용 분석 → 기업용 AI 구축 |

### 7.7 Level 3 — 구체적 실행 (18개)

| ID | 라벨 | 도메인 | 볼륨 | 대상 |
|----|------|--------|------|------|
| ai_voucher | AI 바우처 신청방법 | government | 6,000 | 중소·중견기업 |
| enterprise_genai | 기업용 생성형 AI 구축 | automation | 4,000 | 중견·대기업 |
| smart_factory | 스마트공장 AI 고도화 | manufacturing | 4,000 | 제조기업 |
| genai_case | 생성형 AI 업무자동화 사례 | automation | 3,500 | 전산업 |
| ax_sprint | AX 스프린트 지원사업 | government | 3,500 | 전산업 |
| cs_auto | 고객센터 AI 자동화 | automation | 3,200 | 고객센터 운영기업 |
| sme_cost | 중소기업 AI 도입 비용 | cost | 3,000 | 중소기업 |
| agent_cost | AI 에이전트 구축 비용 | automation | 2,800 | 전산업 |
| sme_method | 중소기업 AI 도입 방법 | strategy | 2,500 | 중소기업 |
| rag_case | RAG 구축 사례 | automation | 2,500 | 전산업 |
| mfg_case | 제조 AI 도입 사례 | manufacturing | 2,200 | 제조기업 |
| poc_case | AI PoC 성공 사례 | strategy | 2,000 | 전산업 |
| mfg_consulting | 제조업 AI 컨설팅 | manufacturing | 1,800 | 제조기업 |
| counselor_effect | AI 상담사 도입 효과 | automation | 1,800 | 서비스기업 |
| sales_case | 영업 자동화 AI 사례 | automation | 1,500 | 영업 중심 기업 |
| mfg_edu | 제조업 AI 활용 교육 | manufacturing | 1,500 | 제조기업 임직원 |
| ax_roi | AX 도입 ROI | cost | 1,500 | 전산업 |
| mid_ax | 중견기업 AX 컨설팅 | strategy | 1,200 | 중견기업 |


---

## 8. 활용 방법

### 8.1 콘텐츠 마케팅 전략 수립

**단계 1: 브릿지 키워드에서 콘텐츠 주제 추출**
맵에서 다이아몬드(◆) 형태의 브릿지 노드 17개를 호버하면, "콘텐츠 흐름"과 "추천 콘텐츠"가 표시된다. 이것이 우선 작성해야 할 블로그/아티클의 주제이자 목차 구조이다.

**단계 2: 내부 링크 맵으로 활용**
엣지로 연결된 노드 쌍은 글 안에서 서로 하이퍼링크를 걸어야 하는 관계이다. 예를 들어 "AI 활용법" 글에는 "AI 도입"과 "업무구조 재설계" 글로의 링크가 필수적이다.

**단계 3: 사이트 구조 설계**
- Level 0 키워드 → 블로그/매거진 섹션의 트래픽 콘텐츠
- Bridge 0→1 → 블로그 내 전환형 콘텐츠 (CTA: "우리 기업에 AI를 적용하려면?")
- Level 1 → 서비스 페이지의 "Why" 섹션
- Bridge 1→2 → 서비스 소개 연결 페이지
- Level 2 → 서비스 상세 페이지
- Bridge 2→3 → CTA 및 전환 콘텐츠
- Level 3 → 랜딩 페이지, 견적 문의, 상담 신청

### 8.2 SEO 키워드 클러스터 전략

각 도메인이 하나의 토픽 클러스터를 형성한다:
- **제조/생산 클러스터**: 생산 자동화 AI, 공정 품질관리, 스마트공장 등 (Pillar: "제조업 AI 도입")
- **업무자동화 클러스터**: 생성형 AI, RAG, 에이전트, 사내 검색 등 (Pillar: "기업 AI 업무자동화")
- **비용/ROI 클러스터**: ROI, KPI, 비용 절감, 도입 비용 등 (Pillar: "AI 도입 ROI")

### 8.3 대외 프레젠테이션

컨설팅 제안서, 피치덱, 워크숍의 첫 슬라이드로 활용한다. HTML 파일을 브라우저에서 열고 마우스로 회전시키며 설명하면, "우리가 키워드 생태계를 어떻게 체계적으로 보고 있는지"를 직관적으로 전달할 수 있다.

### 8.4 콘텐츠 생산 우선순위 결정

볼륨 패널(우측 하단)에서 검색량 Top 25를 확인하고, 아직 콘텐츠가 없는 키워드부터 착수한다. 특히 브릿지 키워드는 볼륨 대비 경쟁이 낮고 전환 효과가 높아 최우선 공략 대상이다.


---

## 9. 데이터 소스 및 검색량 산출 근거

### 9.1 검색량 데이터 출처

| 데이터 유형 | 출처 | 활용 |
|------------|------|------|
| 한국 AI 앱 MAU | 뉴스스페이스 랭킹연구소 (2025) | Level 0 브랜드 볼륨 추정 |
| 한국 AI 서비스 이용률 | 오픈서베이 AI 검색 리포트 (2025-2026) | 이용률 기반 검색량 역산 |
| 글로벌 AI 서비스 시장 점유율 | AI Funding Tracker (2026) | 상대적 볼륨 비교 |
| Google Trends 한국 | Google Trends (2025-2026) | 키워드 간 상대 볼륨 교차 검증 |
| CIO/IT 리서치 | CIO Korea, IDC, Gartner 리포트 | Bridge 노드의 시장데이터 |

### 9.2 산출 방법론

Level 0 키워드의 볼륨은 MAU 데이터를 기반으로 "MAU × 검색 빈도 계수"로 추정하였다. 예를 들어 ChatGPT(MAU 1,446만) × 월 3.5회 검색 ≈ 500만/월. Level 1~3의 볼륨은 네이버 키워드 플래너의 일반적인 B2B 키워드 볼륨 범위(500~10,000)를 참고하되, 관련 기사 노출 빈도와 네이버 자동완성 출현 여부로 보정하였다.

### 9.3 주의사항
- 이 볼륨 수치는 **추정치**이며, 정밀한 데이터는 네이버 광고 키워드 도구 또는 Ahrefs/SEMrush 등의 전문 도구를 통해 검증해야 한다
- 시기에 따라 검색량이 크게 변동할 수 있다 (예: 딥시크는 2025.01 런칭 시점에 폭발적 검색량 후 안정화)
- Level 1~3의 B2B 전문 키워드는 실제 볼륨보다 전환 가치가 높으므로, 볼륨 수치만으로 콘텐츠 우선순위를 결정하면 안 된다


---

## 10. 파일 구조 및 확장 가이드

### 10.1 파일 구성
```
ai-ontology-3d-map.html    ← 단일 HTML 파일 (전체 코드 포함)
├── <style>                 ← CSS (UI 패널, 툴팁, 필터, 볼륨 패널)
├── <body>                  ← HTML (info-panel, tooltip, filters, controls)
└── <script>                ← JavaScript
    ├── nodes[]             ← 노드 데이터 배열 (85개 오브젝트)
    ├── edges[]             ← 엣지 데이터 배열 (~150개 [from, to] 쌍)
    ├── Three.js Setup      ← Scene, Camera, Renderer, Lighting
    ├── Layout              ← 노드 위치 계산 (원통형 다층 배치)
    ├── Node Meshes         ← 3D 메시 생성 (구/팔면체 + glow)
    ├── Labels              ← Canvas 텍스트 스프라이트
    ├── Edges               ← LineBasicMaterial 선분
    ├── Visual Effects      ← 별, 궤도 가이드라인
    ├── Volume Panel        ← 검색량 랭킹 패널 생성
    ├── Interaction         ← 카메라 컨트롤, 호버, 필터, 토글
    └── Animation Loop      ← requestAnimationFrame 루프
```

### 10.2 노드 추가 방법

`nodes[]` 배열에 새 오브젝트를 추가하면 된다:

```javascript
{
  id: 'new_keyword',           // 고유 ID (영문 snake_case)
  label: '새 키워드',            // 화면 표시 라벨
  level: 2,                    // 레벨 (0, 0.5, 1, 1.5, 2, 2.5, 3)
  domain: 'automation',        // 도메인 ID
  volume: 3000,                // 월간 추정 검색량
  // bridge 노드인 경우 아래 필드 추가:
  // bridge: true, bridgeFrom: 1, bridgeTo: 2,
  props: {
    type: '유형',
    definition: '정의'
  }
}
```

### 10.3 엣지 추가 방법

`edges[]` 배열에 `[from_id, to_id]` 쌍을 추가한다:

```javascript
['new_keyword', 'existing_keyword']
```

### 10.4 새 도메인 추가 시

1. `domainAngles` 객체에 새 도메인의 각도 추가
2. 필터 패널 HTML에 체크박스 추가
3. (선택) 새 도메인 전용 색상 지정


---

## 11. 통계 요약

| 항목 | 수치 |
|------|------|
| 총 노드 수 | 85개 |
| Level 0 (유입 키워드) | 22개 |
| Bridge 노드 (3개 레이어) | 17개 (5 + 6 + 6) |
| Level 1 (기초 개념) | 18개 |
| Level 2 (도메인 전략) | 16개 |
| Level 3 (구체적 실행) | 18개 (원래 제시된 키워드 기반) |
| 총 엣지 수 | ~150개 |
| 도메인 수 | 12개 (유입 3 + 브릿지 3 + 코어 6) |
| 최대 볼륨 키워드 | ChatGPT (~500만/월) |
| 최소 볼륨 키워드 | 가치잉여 (~800/월) |
| 볼륨 범위 배율 | 약 6,250배 |
| 3D 공간 크기 | 반경 ~185, 높이 -38 ~ +48 |
