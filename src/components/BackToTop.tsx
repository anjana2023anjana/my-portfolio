"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border border-slate-200/50 dark:border-white/10 text-brand-600 dark:text-brand-400 shadow-xl hover:shadow-[0_12px_40px_rgba(13,124,102,0.2)] dark:hover:shadow-[0_12px_40px_rgba(32,175,147,0.15)] hover:scale-110 active:scale-95 transition-all duration-500 cursor-pointer ${
        visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-75 pointer-events-none"
      }`}
      aria-label="Back to Top"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}
