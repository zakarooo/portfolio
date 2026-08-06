"use client";

import { useEffect, useState } from "react";

interface PreviewImageProps {
  url: string;
  title: string;
  className?: string;
}

const screenshotCache = new Map<string, string>();

function getHost(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export default function PreviewImage({ url, title, className = "" }: PreviewImageProps) {
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(
    screenshotCache.get(url) ?? null
  );
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (screenshotCache.has(url)) {
      setScreenshotUrl(screenshotCache.get(url) ?? null);
      return;
    }

    let active = true;
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(
          `https://api.microlink.io/?url=${encodeURIComponent(
            url
          )}&screenshot=true&meta=false&viewport=1440x900&inset=0&fullpage=false`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("microlink request failed");
        const json = await res.json();
        const shot: string | undefined = json?.data?.screenshot?.url;
        if (!active) return;
        if (shot) {
          screenshotCache.set(url, shot);
          setScreenshotUrl(shot);
        } else {
          setFailed(true);
        }
      } catch (err) {
        if (active && (err as Error).name !== "AbortError") {
          setFailed(true);
        }
      }
    }

    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [url]);

  const showSkeleton = !loaded && !failed;

  return (
    <div className={`relative overflow-hidden bg-[#161616] ${className}`}>
      {screenshotUrl && !failed && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={screenshotUrl}
            alt={`Aperçu de ${title}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ${
              loaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
        </>
      )}

      {showSkeleton && (
        <div className="absolute inset-0 flex flex-col gap-3 p-5 animate-pulse">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          </div>
          <div className="h-4 w-1/3 rounded bg-white/5" />
          <div className="h-3 w-2/3 rounded bg-white/5" />
          <div className="mt-auto h-28 w-full rounded-lg bg-white/[0.03]" />
        </div>
      )}

      {failed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d]">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <span className="text-2xl font-bold text-blue-400">{title.charAt(0)}</span>
          </div>
          <span className="text-xs text-gray-500">Aperçu indisponible</span>
          <span className="text-[10px] font-mono text-gray-600">{getHost(url)}</span>
        </div>
      )}
    </div>
  );
}
