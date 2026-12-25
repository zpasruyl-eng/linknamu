"use client";

import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
};

function trackClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon을 우선 사용합니다.
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
  } else {
    fetch("/api/click", { method: "POST", body, keepalive: true }).catch(() => {});
  }
}

export default function LinkCard({ link }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(link.id)}
      className="glass group flex min-h-[4.25rem] w-full items-center gap-3 rounded-3xl px-5 py-4 outline-none transition duration-300 ease-out hover:bg-white/65 focus-visible:ring-2 focus-visible:ring-orange-400 motion-safe:hover:-translate-y-0.5 dark:hover:bg-white/10"
    >
      {/* 좌우 폭을 같게 두어 제목이 카드 정중앙에 오도록 합니다 */}
      <span className="w-7 shrink-0 text-center text-xl" aria-hidden>
        {link.icon}
      </span>
      <span className="min-w-0 flex-1 text-center font-semibold tracking-tight">{link.title}</span>
      <span
        className="w-7 shrink-0 text-center text-stone-400 transition-colors duration-300 group-hover:text-orange-500 dark:text-stone-500 dark:group-hover:text-orange-300"
        aria-hidden
      >
        →
      </span>
    </a>
  );
}
