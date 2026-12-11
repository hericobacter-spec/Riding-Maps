"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArtDefs, PanelArt } from "./Frame";
import { panels } from "./episode";
import type { Bubble, Panel, PhoneMessage } from "./types";
import "./webtoon.css";

function sideOf(bubble: Bubble): "start" | "end" | "center" {
  if (bubble.align) return bubble.align;
  if (bubble.who === "narration" || bubble.who === "dohyun") return bubble.who === "narration" ? "center" : "end";
  if (bubble.who === "minjae") return "start";
  return "end";
}

function BubbleView({ bubble }: { bubble: Bubble }) {
  const side = sideOf(bubble);
  const align = side === "start" ? "self-start" : side === "end" ? "self-end" : "self-center";
  if (bubble.who === "narration") {
    return (
      <p
        className={`max-w-[94%] rounded-sm bg-black/75 px-4 py-3 text-center font-serif text-[15px] leading-relaxed text-white ${align}`}
      >
        {bubble.text}
      </p>
    );
  }
  const tone =
    bubble.who === "yuri"
      ? "bg-white text-[#1b1218]"
      : bubble.who === "dohyun"
        ? "bg-[#241910]/95 text-[#f6e7c8] ring-1 ring-[#e4c27a]/45"
        : "bg-[#14131a]/92 text-white ring-1 ring-white/15";
  const tail =
    bubble.who === "yuri" ? "bg-white" : bubble.who === "dohyun" ? "bg-[#241910]" : "bg-[#14131a]";
  const tailSide = side === "end" ? "right-5" : "left-5";
  return (
    <div className={`relative max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[16.5px] font-medium leading-snug ${align} ${tone}`}>
      <p>{bubble.text}</p>
      {side !== "center" && (
        <span className={`absolute -bottom-1.5 h-3 w-3 rotate-45 ${tailSide} ${tail}`} />
      )}
    </div>
  );
}

function Phone({ messages }: { messages: PhoneMessage[] }) {
  return (
    <div className="mx-auto w-full max-w-[320px] rounded-[26px] border border-white/10 bg-[#0b0b10]/95 p-3">
      <div className="mb-2 flex items-center justify-between px-1 text-[11px] text-white/45">
        <span>새벽 3시</span>
        <span>유리</span>
      </div>
      <div className="flex flex-col gap-1.5">
        {messages.map((msg, index) => (
          <p
            key={`${msg.from}-${index}`}
            className={
              msg.from === "yuri"
                ? "ml-8 rounded-2xl rounded-br-md bg-[#ffd6e6] px-3 py-2 text-[15px] font-medium leading-snug text-[#2a121c]"
                : "mr-8 rounded-2xl rounded-bl-md bg-[#2c2c34] px-3 py-2 text-[15px] font-medium leading-snug text-white"
            }
          >
            {msg.text}
          </p>
        ))}
      </div>
    </div>
  );
}

function TitleCard() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-7 text-center">
      <p className="text-[11px] tracking-[0.32em] text-[#ff9ab8]">성인 멜로 · 19</p>
      <p className="font-display mt-6 text-sm tracking-[0.28em] text-white/70">제1화</p>
      <h1 className="font-display mt-3 text-[56px] leading-none text-white">밤의 여자</h1>
      <p className="mt-4 text-lg text-white/90">그녀는 모두에게 웃는다</p>
      <div className="mt-5 h-px w-14 bg-[#ff4d8d]" />
      <ul className="mt-6 space-y-1.5 text-sm text-white/70">
        <li>강민재 · 28 · 웨이터</li>
        <li>한유리 · 25 · 댄서</li>
        <li>차도현 · 34 · VIP</li>
      </ul>
      <p className="mt-10 text-[11px] tracking-[0.22em] text-white/45">아래로 내리기</p>
    </div>
  );
}

function FinalCard() {
  return (
    <div className="absolute inset-x-0 top-[14%] px-8 text-center">
      <p className="text-[11px] tracking-[0.24em] text-[#ffb3cc]">유리</p>
      <p className="font-display mt-4 text-[28px] leading-snug text-white">나 좋아하는 남자들한테는</p>
      <p className="font-display mt-2 text-[28px] leading-snug text-[#ffd0e2]">잘 못해주거든.</p>
    </div>
  );
}

function EndCard() {
  return (
    <section data-nav="제1화 끝" data-cut="end" className="px-6 py-20 text-center">
      <p className="text-[11px] tracking-[0.28em] text-white/40">제1화</p>
      <h2 className="font-display mt-3 text-4xl text-white">끝</h2>
      <p className="mt-4 text-white/70">그녀는 모두에게 웃는다</p>
    </section>
  );
}

function PreviewCard() {
  return (
    <section data-nav="다음 화" data-cut="preview" className="px-6 pb-24 pt-4">
      <p className="text-[11px] tracking-[0.22em] text-[#ff9ab8]">다음 화 예고</p>
      <h2 className="font-display mt-2 text-3xl text-white">제2화</h2>
      <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-white/80">
        <p>
          민재가 유리의 말을 무시하려 하지만, 유리가 VIP 손님과 함께 출근하는 장면을 목격한다. 그리고
          유리는 민재가 질투한다는 사실을 알면서도 일부러 그에게 부탁한다.
        </p>
        <blockquote className="border-l-2 border-[#ff4d8d] pl-4 font-serif text-[17px] leading-relaxed text-white">
          오빠, 오늘 나 좀 도와줘. 저 손님이랑 같이 있어야 하거든.
        </blockquote>
        <p>민재는 거절하지 못한다.</p>
        <p>그날 밤, 세 사람 사이의 관계가 처음으로 꼬이기 시작한다.</p>
      </div>
    </section>
  );
}

function Cut({ panel }: { panel: Panel }) {
  if (panel.special === "end") return <EndCard />;
  if (panel.special === "preview") return <PreviewCard />;

  const cropH = panel.cropH ?? 640;
  const tall = panel.special === "title" || panel.special === "final";
  const top = (panel.bubbles ?? []).filter((bubble) => (bubble.slot ?? "bottom") === "top");
  const bottom = (panel.bubbles ?? []).filter((bubble) => (bubble.slot ?? "bottom") === "bottom");

  return (
    <section
      data-nav={panel.nav}
      data-cut={panel.id}
      className={
        tall
          ? "relative mb-3 min-h-[100dvh] w-full overflow-hidden bg-black"
          : "relative mb-3 w-full overflow-hidden bg-black"
      }
      style={tall ? undefined : { aspectRatio: `360 / ${cropH}` }}
    >
      <PanelArt panel={panel} />
      {panel.alt && <p className="sr-only">{panel.alt}</p>}
      {panel.special === "title" && <TitleCard />}
      {panel.special === "final" && <FinalCard />}
      {panel.sfx && <p className={panel.sfxQuiet ? "sfx quiet" : "sfx"}>{panel.sfx}</p>}
      {panel.special !== "title" && panel.special !== "final" && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-4 pt-14 pb-5">
          <div className="flex flex-col gap-2">
            {panel.kicker && (
              <p className="self-start text-[11px] tracking-[0.18em] text-white/75">{panel.kicker}</p>
            )}
            {panel.stamp && <p className="font-display self-start text-[40px] leading-none text-white">{panel.stamp}</p>}
            {top.map((bubble) => (
              <BubbleView key={bubble.text} bubble={bubble} />
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            {panel.special === "phone" && panel.phone && <Phone messages={panel.phone} />}
            {bottom.map((bubble) => (
              <BubbleView key={bubble.text} bubble={bubble} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function Reader() {
  const [progress, setProgress] = useState(0);
  const [nav, setNav] = useState(panels[0]?.nav ?? "제1화");

  useEffect(() => {
    const root = document.getElementById("webtoon-scroll");
    if (!root) return;

    const onScroll = () => {
      const max = root.scrollHeight - root.clientHeight;
      setProgress(max <= 0 ? 0 : root.scrollTop / max);
    };
    onScroll();
    root.addEventListener("scroll", onScroll, { passive: true });

    const nodes = root.querySelectorAll<HTMLElement>("[data-nav]");
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        const label = hit?.target instanceof HTMLElement ? hit.target.dataset.nav : undefined;
        if (label) setNav(label);
      },
      { root, rootMargin: "-18% 0px -58% 0px", threshold: 0 },
    );
    nodes.forEach((node) => observer.observe(node));

    const cut = new URLSearchParams(window.location.search).get("cut");
    if (cut) {
      root.querySelector(`[data-cut="${CSS.escape(cut)}"]`)?.scrollIntoView();
    }

    return () => {
      root.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div id="webtoon-scroll" className="webtoon-scroll fixed inset-0 overflow-x-hidden overflow-y-auto bg-[#050308] text-white">
      <ArtDefs />
      <header className="sticky top-0 z-30 bg-[#050308]/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[440px] items-center justify-between px-4 py-2">
          <Link href="/" className="text-[11px] tracking-wide text-white/55">
            지도
          </Link>
          <div className="text-center">
            <p className="font-display text-sm leading-none">밤의 여자</p>
            <p className="mt-1 text-[10px] text-white/55">{nav}</p>
          </div>
          <span className="text-[10px] tracking-wide text-white/50">1화</span>
        </div>
        <div className="h-0.5 bg-white/10">
          <div className="h-full bg-[#ff4d8d]" style={{ width: `${Math.round(progress * 1000) / 10}%` }} />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[440px] pb-[env(safe-area-inset-bottom)]">
        {panels.map((panel) => (
          <Cut key={panel.id} panel={panel} />
        ))}
      </main>
    </div>
  );
}
