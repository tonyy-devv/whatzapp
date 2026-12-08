/* Notification + service-worker helpers (client-only). */

export function notifSupported() {
  return typeof window !== "undefined" && "Notification" in window;
}

export function notifPermission(): NotificationPermission | "unsupported" {
  if (!notifSupported()) return "unsupported";
  return Notification.permission;
}

export async function requestNotif(): Promise<NotificationPermission | "unsupported"> {
  if (!notifSupported()) return "unsupported";
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

export async function registerSW() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return null;
  try {
    return await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
  } catch {
    return null;
  }
}

/* Show a notification. Prefers the service worker (shows on lock/home screen on
   supported platforms); falls back to a page Notification. */
export async function showNotif(title: string, body: string, tag?: string) {
  if (!notifSupported() || Notification.permission !== "granted") return false;
  const opts: NotificationOptions = {
    body,
    tag,
    icon: "/icons/icon-192.png",
    badge: "/icons/badge-72.png",
    // @ts-expect-error vibrate is valid on Android
    vibrate: [60, 40, 60],
    data: { tag, url: "/" },
  };
  try {
    if ("serviceWorker" in navigator) {
      const reg = await Promise.race<ServiceWorkerRegistration | null>([
        navigator.serviceWorker.ready,
        new Promise((r) => setTimeout(() => r(null), 800)),
      ]);
      if (reg) { await reg.showNotification(title, opts); return true; }
    }
  } catch {
    /* fall through */
  }
  try {
    new Notification(title, opts);
    return true;
  } catch {
    return false;
  }
}
