import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI 도입 온톨로지 3D 맵 — 브릿지 키워드 포함",
  description: "키워드 볼륨 + 레벨 간 브릿지 키워드 · 2025-2026 기준",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
