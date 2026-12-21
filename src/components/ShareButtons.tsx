"use client";

import { useState, useSyncExternalStore } from "react";
import { SITE_URL } from "@/lib/site";

const SHARE_TEXT =
  "TokyoLearn — free JLPT N5–N1 kanji, vocabulary, flashcards and past-style exams. No account, no paywall.";

const NETWORKS = [
  {
    id: "x",
    label: "X",
    href: (url: string, text: string) =>
      `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: (url: string) => `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: (url: string, text: string) => `https://wa.me/?text=${text}%20${url}`,
  },
  {
    id: "line",
    label: "LINE",
    href: (url: string, text: string) =>
      `https://social-plugins.line.me/lineit/share?url=${url}&text=${text}`,
  },
  {
    id: "telegram",
    label: "Telegram",
    href: (url: string, text: string) =>
      `https://t.me/share/url?url=${url}&text=${text}`,
  },
] as const;

const buttonClass =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-emerald-600 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400";

function subscribeLocation(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function getLocationSnapshot(): string {
  return typeof window === "undefined" ? SITE_URL : window.location.href;
}

function getServerLocationSnapshot(): string {
  return SITE_URL;
}

function subscribeNoop(): () => void {
  return () => {};
}

function getNativeShareSnapshot(): boolean {
  return typeof navigator !== "undefined" && "share" in navigator;
}

function getServerNativeShareSnapshot(): boolean {
  return false;
}

export function ShareButtons() {
  const url = useSyncExternalStore(
    subscribeLocation,
    getLocationSnapshot,
    getServerLocationSnapshot,
  );
  const canNativeShare = useSyncExternalStore(
    subscribeNoop,
    getNativeShareSnapshot,
    getServerNativeShareSnapshot,
  );
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(SHARE_TEXT);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title: "TokyoLearn", text: SHARE_TEXT, url });
    } catch {
      // The user dismissed the share sheet; nothing to clean up.
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this site">
      <span className="mr-1 text-sm font-bold text-slate-600 dark:text-slate-400">
        Share with friends
      </span>
      {canNativeShare ? (
        <button type="button" onClick={nativeShare} className={buttonClass}>
          Share…
        </button>
      ) : null}
      {NETWORKS.map((network) => (
        <a
          key={network.id}
          href={network.href(encodedUrl, encodedText)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${network.label}`}
          className={buttonClass}
        >
          {network.label}
        </a>
      ))}
      <button type="button" onClick={copyLink} className={buttonClass}>
        {copied ? "Copied!" : "Copy link"}
      </button>
    </div>
  );
}
