"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ANDROID_PACKAGE_NAME,
  IOS_WAITLIST_PATH,
  IS_IOS_LIVE,
  PLAY_STORE_URL,
} from "@/lib/links";
import styles from "./page.module.css";

/**
 * This page is only ever reached when the OS did NOT hand the tap
 * straight to the app — either the app isn't installed, App/Universal
 * Links aren't verified yet, or (very commonly) the link was opened
 * inside WhatsApp's or Instagram's in-app browser, which iOS/Android
 * deliberately don't treat as a trusted context for automatic app
 * hand-off. So on top of the visible buttons, this makes one best-effort
 * attempt at a custom URL scheme in case the app ever registers one.
 */
export function OpenInApp({ splitId }: { splitId: string }) {
  const [platform, setPlatform] = useState<"ios" | "android" | "other">("other");

  useEffect(() => {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) setPlatform("android");
    else if (/iphone|ipad|ipod/i.test(ua)) setPlatform("ios");

    // Best-effort custom-scheme attempt (see doc comment above).
    const timer = setTimeout(() => {
      window.location.href = `sideby://split/${splitId}`;
    }, 50);
    return () => clearTimeout(timer);
  }, [splitId]);

  const joinUrl =
    platform === "android"
      ? `intent://sideby.org/split/${encodeURIComponent(splitId)}#Intent;scheme=https;package=${ANDROID_PACKAGE_NAME};S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};end`
      : `https://sideby.org/split/${encodeURIComponent(splitId)}`;

  const showIosWaitlistPrimary = platform === "ios" && !IS_IOS_LIVE;

  return (
    <div className={styles.actions}>
      {showIosWaitlistPrimary ? (
        <Link className={styles.primaryButton} href={IOS_WAITLIST_PATH}>
          iOS coming soon — Join waitlist
        </Link>
      ) : (
        <a className={styles.primaryButton} href={PLAY_STORE_URL}>
          Get sideby on Google Play
        </a>
      )}
      <a className={styles.joinButton} href={joinUrl}>
        Join my split
      </a>
      {platform === "other" && (
        <div className={styles.storeRow}>
          <Link href={IOS_WAITLIST_PATH} className={styles.secondaryLink}>
            iOS waitlist
          </Link>
          <a href={PLAY_STORE_URL} className={styles.secondaryLink}>
            Google Play
          </a>
        </div>
      )}
    </div>
  );
}
