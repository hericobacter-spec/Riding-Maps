import type { Metadata } from "next";
import { Black_Han_Sans, Noto_Sans_KR, Noto_Serif_KR, Song_Myung } from "next/font/google";

const sans = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-wt-sans",
  display: "swap",
});

const serif = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-wt-serif",
  display: "swap",
});

const display = Song_Myung({
  weight: "400",
  variable: "--font-wt-display",
  display: "swap",
});

const impact = Black_Han_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-wt-impact",
  display: "swap",
});

export const metadata: Metadata = {
  title: "밤의 여자 1화",
  description: "그녀는 모두에게 웃는다. 나이트클럽을 배경으로 한 성인 로맨스 웹툰 제1화.",
};

export default function WebtoonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${sans.variable} ${serif.variable} ${display.variable} ${impact.variable} h-full`}
    >
      {children}
    </div>
  );
}
