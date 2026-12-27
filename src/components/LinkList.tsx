"use client";

import { useCallback, useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

type Props = {
  links: LinkItem[];
};

/** 클릭 수는 늘기만 하므로, 응답 순서가 뒤바뀌어도 더 큰 값을 남깁니다. */
function mergeCounts(prev: Counts, next: Counts): Counts {
  const merged = { ...prev };
  for (const [id, count] of Object.entries(next)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: Props) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/click", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then((data: Counts) => setCounts((prev) => mergeCounts(prev, data)))
      .catch((error) => {
        if (!controller.signal.aborted) console.error("클릭 수를 불러오지 못했습니다.", error);
      });
    return () => controller.abort();
  }, []);

  const handleClick = useCallback(async (linkId: string) => {
    try {
      const res = await fetch("/api/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ linkId }),
        // 페이지를 벗어나도 요청이 끊기지 않게 합니다.
        keepalive: true,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { count }: { count: number } = await res.json();
      setCounts((prev) => mergeCounts(prev, { [linkId]: count }));
    } catch (error) {
      console.error("클릭 수를 저장하지 못했습니다.", error);
    }
  }, []);

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={handleClick} />
        </li>
      ))}
    </ul>
  );
}
