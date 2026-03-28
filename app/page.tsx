import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#060612",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', 'Apple SD Gothic Neo', sans-serif",
        color: "#c8d6f0",
        gap: "32px",
        padding: "40px 20px",
      }}
    >
      <h1 style={{ fontSize: "24px", color: "#7eb8ff", fontWeight: 500 }}>
        AI 도입 온톨로지
      </h1>
      <p style={{ fontSize: "14px", color: "#556688" }}>
        키워드 볼륨 + 레벨 간 브릿지 키워드 · 2025-2026 기준
      </p>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href="/ontology-3d"
          style={{
            padding: "14px 28px",
            borderRadius: "12px",
            background: "rgba(50,255,150,0.1)",
            border: "1px solid rgba(50,255,150,0.3)",
            color: "#50ff96",
            textDecoration: "none",
            fontSize: "15px",
          }}
        >
          3D 온톨로지 맵
        </Link>
        <Link
          href="/framework"
          style={{
            padding: "14px 28px",
            borderRadius: "12px",
            background: "rgba(126,184,255,0.1)",
            border: "1px solid rgba(126,184,255,0.3)",
            color: "#7eb8ff",
            textDecoration: "none",
            fontSize: "15px",
          }}
        >
          콘텐츠 전략 프레임워크
        </Link>
      </div>
    </div>
  );
}
