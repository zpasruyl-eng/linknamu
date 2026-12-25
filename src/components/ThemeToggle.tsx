"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className="glass flex h-11 w-11 items-center justify-center rounded-full text-lg outline-none transition duration-300 hover:bg-white/65 focus-visible:ring-2 focus-visible:ring-orange-400 dark:hover:bg-white/10"
    >
      {/* 마운트 전에는 아이콘을 숨겨 서버/클라이언트 불일치를 피합니다 */}
      <span className={isDark === null ? "invisible" : ""}>{isDark ? "☀️" : "🌙"}</span>
    </button>
  );
}
