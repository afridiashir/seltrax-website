// Where "Get Started" / "Login" CTAs point. Override with NEXT_PUBLIC_APP_URL / NEXT_PUBLIC_LOGIN_URL.
export const APP_URL =
    process.env.NEXT_PUBLIC_APP_URL ?? "https://admin.seltrax.com";
export const LOGIN_URL =
    process.env.NEXT_PUBLIC_LOGIN_URL ?? `${APP_URL}/login`;
export const REGISTER_URL =
    process.env.NEXT_PUBLIC_REGISTER_URL ?? `${APP_URL}/register`;

// Android app download (APK or Play Store listing). Until NEXT_PUBLIC_ANDROID_APP_URL
// is set, download buttons render as "coming soon" instead of linking nowhere.
export const ANDROID_APP_URL = process.env.NEXT_PUBLIC_ANDROID_APP_URL ?? "";

// The app's Google Play listing.
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.seltrax.mobile";

// Platform health report proxied by /api/health and rendered on /health.
export const HEALTH_URL =
    process.env.HEALTH_URL ?? "https://api.seltrax.com/health/all";
