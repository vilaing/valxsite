"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

export default function EnterReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={className}>
      <div className="self-center overflow-hidden">
        <div
          className={`transition-transform duration-[700ms] ease-out ${
            visible ? "translate-y-0" : "translate-y-full"
          }`}
          style={{ transitionDelay: `${delay}ms` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
