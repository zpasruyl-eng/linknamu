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
      className="group flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-emerald-500"
    >
      {link.icon && (
        <span className="text-xl" aria-hidden>
          {link.icon}
        </span>
      )}
      <span className="flex-1 text-center font-medium">{link.title}</span>
      <span
        className="text-gray-300 transition group-hover:translate-x-0.5 group-hover:text-emerald-500 dark:text-gray-600"
        aria-hidden
      >
        →
      </span>
    </a>
  );
}
