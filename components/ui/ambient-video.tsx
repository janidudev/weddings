"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SiteVideo } from "@/content/images";

/**
 * Ambient looping background film that lazy-loads when scrolled into view
 * and gracefully displays the still poster under reduced-motion preferences.
 */
export function AmbientVideo({ video }: { video: SiteVideo }) {
  const host = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || !host.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { rootMargin: "220px" },
    );
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={host} className="absolute inset-0 overflow-hidden bg-obsidian">
      <Image
        src={video.poster.src}
        alt=""
        fill
        sizes="100vw"
        quality={60}
        loading="eager"
        fetchPriority="low"
        decoding="async"
        placeholder="blur"
        blurDataURL={video.poster.blur}
        className="object-cover"
        aria-hidden="true"
      />
      {play && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={video.poster.src}
          aria-hidden="true"
        >
          <source src={video.src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
