"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroBackground({
  src,
  alt = "",
  overlay,
}: {
  src: string;
  alt?: string;
  overlay?: string;
}) {
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 30);
    return () => clearTimeout(t);
  }, []);

  const ready = visible && loaded;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[var(--color-maroon-950)]">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        onLoad={() => setLoaded(true)}
        className={`object-cover transition-all duration-[880ms] ease-out ${
          ready ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
        }`}
      />
      {overlay && (
        <div
          className={`absolute inset-0 transition-all duration-[880ms] ease-out ${
            ready ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
          }`}
          style={{ background: overlay }}
        />
      )}
    </div>
  );
}
