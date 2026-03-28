import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "잉여 기반 콘텐츠 전략 — 전체 프레임워크 7 Steps",
};

function StepNum({ color, children }: { color: string; children: React.ReactNode }) {
  const bgMap: Record<string, string> = {
    teal: "var(--sn-teal-bg)", coral: "var(--sn-coral-bg)", purple: "var(--sn-purple-bg)",
    amber: "var(--sn-amber-bg)", blue: "var(--sn-blue-bg)", green: "var(--sn-green-bg)", pink: "var(--sn-pink-bg)",
  };
  const fgMap: Record<string, string> = {
    teal: "var(--sn-teal-fg)", coral: "var(--sn-coral-fg)", purple: "var(--sn-purple-fg)",
    amber: "var(--sn-amber-fg)", blue: "var(--sn-blue-fg)", green: "var(--sn-green-fg)", pink: "var(--sn-pink-fg)",
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: "50%", fontSize: 12, fontWeight: 500, flexShrink: 0, background: bgMap[color], color: fgMap[color] }}>
      {children}
    </span>
  );
}

function Pill({ color, children }: { color: string; children: React.ReactNode }) {
  return <span className={`pill pill-${color}`}>{children}</span>;
}

function Connector() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "6px 0" }}>
      <div className="conn-line" />
      <div className="conn-arrow">&#x25BC;</div>
    </div>
  );
}

export default function FrameworkPage() {
  return (
    <>
      <style>{`
        :root {
          --sn-teal-bg: #e1f5ee; --sn-teal-fg: #0f6e56;
          --sn-coral-bg: #faece7; --sn-coral-fg: #993c1d;
          --sn-purple-bg: #eeedfe; --sn-purple-fg: #534ab7;
          --sn-amber-bg: #faeeda; --sn-amber-fg: #854f0b;
          --sn-blue-bg: #e6f1fb; --sn-blue-fg: #185fa5;
          --sn-green-bg: #eaf3de; --sn-green-fg: #3b6d11;
          --sn-pink-bg: #fbeaf0; --sn-pink-fg: #993556;
        }
        @media (prefers-color-scheme: dark) {
          :root {
            --sn-teal-bg: #085041; --sn-teal-fg: #9fe1cb;
            --sn-coral-bg: #712b13; --sn-coral-fg: #f5c4b3;
            --sn-purple-bg: #3c3489; --sn-purple-fg: #cecbf6;
            --sn-amber-bg: #633806; --sn-amber-fg: #fac775;
            --sn-blue-bg: #0c447c; --sn-blue-fg: #b5d4f4;
            --sn-green-bg: #27500a; --sn-green-fg: #c0dd97;
            --sn-pink-bg: #72243e; --sn-pink-fg: #f4c0d1;
          }
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; padding: 40px 20px; }
        @media (prefers-color-scheme: light) {
          body { background: #f8f7f4; color: #2c2c2a; }
          .card { background: #fff; border-color: #e0dfd8; }
          .phase-label { color: #888; }
          .sub { color: #5f5e5a; }
          .dim { color: #999; }
          .divider { border-color: #e0dfd8; }
          .principle { background: #f1efe8; border-color: #d3d1c7; }
          .principle p { color: #5f5e5a; }
          .conn-line { background: #ccc; }
          .conn-arrow { color: #bbb; }
          .ot-fill { background: #f1efe8; }
        }
        @media (prefers-color-scheme: dark) {
          body { background: #1a1a1a; color: #e0dfd8; }
          .card { background: #2a2a28; border-color: #444; }
          .phase-label { color: #777; }
          .sub { color: #aaa; }
          .dim { color: #666; }
          .divider { border-color: #444; }
          .principle { background: #2a2a28; border-color: #555; }
          .principle p { color: #aaa; }
          .pill-teal { background: #08504120; color: #5dcaa5; border-color: #0f6e56; }
          .pill-coral { background: #4a1b0c30; color: #f0997b; border-color: #993c1d; }
          .pill-purple { background: #26215c30; color: #afa9ec; border-color: #534ab7; }
          .pill-amber { background: #41240230; color: #fac775; border-color: #854f0b; }
          .pill-blue { background: #042c5330; color: #85b7eb; border-color: #185fa5; }
          .pill-green { background: #17340430; color: #97c459; border-color: #3b6d11; }
          .pill-pink { background: #4b152830; color: #ed93b1; border-color: #993556; }
          .conn-line { background: #555; }
          .conn-arrow { color: #666; }
          .ot-fill { background: #333; }
          .ex-teal { background: #08504115; }
          .ex-coral { background: #4a1b0c15; }
        }
        .container { max-width: 760px; margin: 0 auto; }
        .sub { font-size: 12px; }
        .dim { font-size: 11px; }
        .card { border: 1px solid; border-radius: 14px; padding: 20px 24px; width: 100%; }
        .card-title { font-size: 15px; font-weight: 500; margin-bottom: 6px; display: flex; align-items: center; gap: 8px; }
        .card-desc { font-size: 13px; line-height: 1.7; }
        .phase-label { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 8px; padding-left: 4px; font-weight: 500; }
        .conn-line { width: 1px; height: 18px; }
        .conn-arrow { font-size: 10px; line-height: 1; }
        .pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
        .pill { font-size: 11px; padding: 3px 10px; border-radius: 20px; border: 1px solid; white-space: nowrap; }
        .pill-teal { background: #e1f5ee; color: #0f6e56; border-color: #5dcaa5; }
        .pill-coral { background: #faece7; color: #993c1d; border-color: #f0997b; }
        .pill-purple { background: #eeedfe; color: #534ab7; border-color: #afa9ec; }
        .pill-amber { background: #faeeda; color: #854f0b; border-color: #ef9f27; }
        .pill-green { background: #eaf3de; color: #3b6d11; border-color: #97c459; }
        .pill-pink { background: #fbeaf0; color: #993556; border-color: #ed93b1; }
        .output-row { display: flex; gap: 12px; margin-top: 10px; }
        .output-tag { font-size: 12px; padding: 4px 12px; border-radius: 6px; }
        .divider { border-top: 1px dashed; margin: 28px 0 20px; }
        .highlight { border-width: 2px; }
        .example { font-size: 12px; padding: 8px 14px; border-radius: 8px; margin-top: 10px; line-height: 1.7; }
        .ex-teal { background: #e1f5ee20; border-left: 3px solid #5dcaa5; }
        .ex-coral { background: #faece720; border-left: 3px solid #d85a30; }
        .ct-teal { color: #0f6e56; } .ct-coral { color: #993c1d; } .ct-purple { color: #534ab7; }
        .ct-amber { color: #854f0b; } .ct-green { color: #3b6d11; } .ct-pink { color: #993556; }
        .cb-teal { border-color: #5dcaa5; } .cb-coral { border-color: #d85a30; } .cb-purple { border-color: #7f77dd; }
        .cb-amber { border-color: #ef9f27; } .cb-green { border-color: #639922; } .cb-pink { border-color: #d4537e; }
        @media (prefers-color-scheme: dark) {
          .ct-teal { color: #5dcaa5; } .ct-coral { color: #f0997b; } .ct-purple { color: #afa9ec; }
          .ct-amber { color: #fac775; } .ct-green { color: #97c459; } .ct-pink { color: #ed93b1; }
        }
        .principle { border-radius: 14px; padding: 24px; text-align: center; border: 1px solid; margin-top: 8px; }
        .principle h3 { font-size: 15px; font-weight: 500; margin-bottom: 14px; }
        .principle p { font-size: 13px; line-height: 2; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; line-height: 1.7; }
        th { padding: 10px 8px; text-align: left; border-bottom: 2px solid #ccc; }
        td { padding: 8px; }
        @media (prefers-color-scheme: dark) { th { border-color: #555; } }
      `}</style>

      <div className="container">
        <h1 style={{ textAlign: "center", fontSize: 20, fontWeight: 500, marginBottom: 4 }}>
          잉여 기반 콘텐츠 전략 — 전체 프레임워크 7 Steps
        </h1>
        <p className="sub" style={{ textAlign: "center", marginBottom: 36 }}>
          시장 스캔 → 잉여 포착 → 검색 역설계 → 온톨로지 → 볼륨 유입 → 브릿지 배치
        </p>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* PHASE A */}
          <div style={{ width: "100%" }}>
            <div className="phase-label dim">PHASE A — 시장 읽기</div>
            <div className="card cb-teal">
              <div className="card-title ct-teal"><StepNum color="teal">1</StepNum> 시장 지형 스캔</div>
              <div className="card-desc sub">대기업 / 정부 / 업계 트렌드 3축으로 시장 전체 판을 펼친다.<br/><strong>핵심 질문:</strong> 누가, 무엇을, 어디에 쏟고 있는가?</div>
              <div className="output-row"><span className="output-tag ot-fill dim">산출물: 시장 지도</span></div>
            </div>
          </div>

          <Connector />

          <div style={{ width: "100%" }}>
            <div className="card cb-teal">
              <div className="card-title ct-teal"><StepNum color="teal">2</StepNum> 구조 압축</div>
              <div className="card-desc sub">시장의 운동 방향(벡터)을 한 줄로 압축한다.<br/><strong>이 대화의 결과:</strong> &ldquo;대기업은 사업화, 정부는 중소기업 밀기, 업계는 통제로 이동&rdquo;</div>
              <div className="output-row"><span className="output-tag ot-fill dim">산출물: 방향 나침반</span></div>
            </div>
          </div>

          <div className="divider" style={{ width: "100%" }} />

          {/* PHASE B */}
          <div style={{ width: "100%" }}>
            <div className="phase-label dim">PHASE B — 잉여 포착</div>
            <div className="card cb-coral highlight">
              <div className="card-title ct-coral"><StepNum color="coral">3</StepNum> 잉여 포착 (핵심)</div>
              <div className="card-desc sub">수요 ≫ 공급인 구조적 갭을 식별하고, <strong>왜 공급이 안 되는지</strong> 원인까지 규명한다.<br/>원인이 구조적일수록 잉여는 오래 지속된다.</div>
              <div className="pills">
                <Pill color="coral">중소제조 컨설팅</Pill>
                <Pill color="coral">AI-현장 번역자</Pill>
                <Pill color="coral">AI 거버넌스</Pill>
                <Pill color="pink">비수도권 AX</Pill>
              </div>
              <div className="output-row"><span className="output-tag ot-fill dim">산출물: 잉여 지점 × 원인 매트릭스</span></div>
            </div>
          </div>

          <div className="divider" style={{ width: "100%" }} />

          {/* PHASE C */}
          <div style={{ width: "100%" }}>
            <div className="phase-label dim">PHASE C — 검색 역설계</div>
            <div className="card cb-purple">
              <div className="card-title ct-purple"><StepNum color="purple">4</StepNum> 검색 의도 역설계</div>
              <div className="card-desc sub">잉여 지점에 서 있는 <strong>의사결정자 + 보고자</strong>를 특정하고,<br/>그 사람이 <strong>명백한 의도를 갖고 키보드에 치는 말</strong>을 추출한다.</div>
              <div className="pills">
                <Pill color="purple">상위 퍼널 (검색량)</Pill>
                <Pill color="purple">구매 의도 (전환)</Pill>
                <Pill color="purple">롱테일 (실무자)</Pill>
              </div>
              <div className="example ex-coral">예: 중소기업 AI 도입 방법 / 제조업 AI 컨설팅 / AI 바우처 신청방법 / AI PoC 진행방법 …15개</div>
              <div className="output-row"><span className="output-tag ot-fill dim">산출물: 의도 기반 키워드 풀</span></div>
            </div>
          </div>

          <div className="divider" style={{ width: "100%" }} />

          {/* PHASE D */}
          <div style={{ width: "100%" }}>
            <div className="phase-label dim">PHASE D — 온톨로지 구축 + 확장</div>
            <div className="card cb-amber">
              <div className="card-title ct-amber"><StepNum color="amber">5</StepNum> 상위 개념 추상화 → 3D 온톨로지 맵</div>
              <div className="card-desc sub">키워드를 3단계 계층으로 분류하고, 속성(type, parent, target, domain)을 추출한다.<br/>노드 간 관계를 그래프로 시각화하여 콘텐츠 전략의 뼈대를 만든다.</div>
              <div className="pills">
                <Pill color="amber">L1 기초 개념 (18개)</Pill>
                <Pill color="amber">L2 도메인 전략 (16개)</Pill>
                <Pill color="amber">L3 구체적 실행 (18개)</Pill>
              </div>
              <div className="output-row"><span className="output-tag ot-fill dim">산출물: 3D 인터랙티브 온톨로지 맵</span></div>
            </div>
          </div>

          <Connector />

          <div style={{ width: "100%" }}>
            <div className="card cb-green">
              <div className="card-title ct-green"><StepNum color="green">6</StepNum> 고볼륨 유입 키워드 주입</div>
              <div className="card-desc sub">검색 볼륨이 극도로 높지만 <strong>의도가 옅은 범용 키워드</strong>(ChatGPT, 제미나이, 클로드 등)를 온톨로지 맵에 L0 레이어로 배치한다.<br/><strong>목적:</strong> 유입 깔때기의 최상단을 확보하여 잉여 지점으로 유도하는 진입로 설계.</div>
              <div className="pills">
                <Pill color="green">ChatGPT ~500만/월</Pill>
                <Pill color="green">AI ~300만/월</Pill>
                <Pill color="green">제미나이 ~80만/월</Pill>
                <Pill color="green">클로드 ~30만/월</Pill>
                <Pill color="green">뤼튼 ~50만/월</Pill>
              </div>
              <div className="example ex-teal">핵심: 노드 크기를 볼륨에 비례시켜, 유입 규모와 전환 경로를 동시에 시각화</div>
              <div className="output-row"><span className="output-tag ot-fill dim">산출물: 볼륨 가중 온톨로지 맵</span></div>
            </div>
          </div>

          <Connector />

          <div style={{ width: "100%" }}>
            <div className="card cb-pink">
              <div className="card-title ct-pink"><StepNum color="pink">7</StepNum> 브릿지 키워드 배치</div>
              <div className="card-desc sub">레벨 간 글의 흐름상 자연스럽게 이어질 수 있는 <strong>징검다리 키워드</strong>를 추가한다.<br/>검색 볼륨도 중요하지만 <strong>정합성(콘텐츠 흐름상 자연스러움)</strong>이 더 높은 기준이다.</div>
              <div className="pills">
                <Pill color="pink">L0↔L1 브릿지</Pill>
                <Pill color="pink">L1↔L2 브릿지</Pill>
                <Pill color="pink">L2↔L3 브릿지</Pill>
              </div>
              <div className="example ex-teal">예: &ldquo;AI 도입 가이드&rdquo;(L0→L1) / &ldquo;제조 AI 전략&rdquo;(L1→L2) / &ldquo;AI 바우처 후기&rdquo;(L2→L3)</div>
              <div className="output-row"><span className="output-tag ot-fill dim">산출물: 완성된 콘텐츠 토폴로지</span></div>
            </div>
          </div>

          <div className="divider" style={{ width: "100%" }} />

          {/* TABLE */}
          <div style={{ width: "100%" }}>
            <div className="phase-label dim">총정리 — 7 STEPS AT A GLANCE</div>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead>
                  <tr>
                    <th style={{ whiteSpace: "nowrap" }}>Step</th>
                    <th>행위</th>
                    <th>핵심 질문</th>
                    <th>이 대화에서의 실행</th>
                    <th>산출물</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { n: "1", c: "teal", act: "줌아웃", q: "누가, 무엇을, 어디에?", ex: "한국 AX 시장 3축 분해", out: "시장 지도" },
                    { n: "2", c: "teal", act: "압축", q: "시장 벡터는?", ex: "한 줄 요약", out: "나침반" },
                    { n: "3", c: "coral", act: "줌인", q: "돈은 있는데 공급이 없는 곳?", ex: "4개 갭 + 원인 분석", out: "잉여 매트릭스" },
                    { n: "4", c: "purple", act: "행동 추출", q: "그 사람이 치는 말은?", ex: "의도 기반 키워드 15개", out: "키워드 풀" },
                    { n: "5", c: "amber", act: "줌아웃", q: "어떤 상위 범주로 묶이나?", ex: "3단계 계층 + 속성 추출", out: "3D 온톨로지 맵" },
                    { n: "6", c: "green", act: "확장", q: "유입 깔때기 최상단은?", ex: "고볼륨 L0 키워드 22개 주입", out: "볼륨 가중 맵" },
                    { n: "7", c: "pink", act: "연결", q: "레벨 간 글이 어떻게 이어지나?", ex: "브릿지 키워드 배치", out: "콘텐츠 토폴로지" },
                  ].map((row) => (
                    <tr key={row.n} style={{ borderBottom: "1px solid rgba(224,223,216,0.12)" }}>
                      <td><Pill color={row.c}>{row.n}</Pill></td>
                      <td>{row.act}</td>
                      <td>{row.q}</td>
                      <td>{row.ex}</td>
                      <td>{row.out}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="divider" style={{ width: "100%" }} />

          {/* PRINCIPLE */}
          <div className="principle" style={{ width: "100%" }}>
            <h3>관통 원리</h3>
            <p>
              매크로(시장) → 미시(잉여) → 개인(행동) → 재추상화(온톨로지) → 유입 확장 → 경로 연결<br /><br />
              <strong>1~4:</strong> 구조적 잉여 위에 서 있는 사람의 검색어를 뽑는다<br />
              <strong>5:</strong> 그 검색어를 상위 개념으로 올려 전략 뼈대를 만든다<br />
              <strong>6:</strong> 볼륨이 큰 범용 키워드로 유입 깔때기를 넓힌다<br />
              <strong>7:</strong> 레벨 간 브릿지로 독자가 잉여 지점까지 자연스럽게 흘러가게 한다<br /><br />
              모든 키워드가 <strong>&ldquo;구조적 잉여&rdquo;</strong>라는 경제적 근거 위에 서 있기 때문에<br />
              단순 검색량 기반 키워드 리서치와 전환율에서 차이가 난다.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
