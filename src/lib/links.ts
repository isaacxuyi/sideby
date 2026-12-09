/**
 * Centralized app store and waitlist URLs.
 * Sideby is currently live on Google Play; iOS is in pre-launch waitlist (/join).
 */
export const PLAY_STORE_URL =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
  "https://play.google.com/store/apps/details?id=org.sideby&pcampaignid=web_share";

export const ANDROID_PACKAGE_NAME = "org.sideby";

export const IOS_WAITLIST_PATH = "/join";
export const IS_IOS_LIVE = false;
