"use client";

export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "form_submit"
  | "demo_booking";

interface GtagWindow extends Window {
  gtag?: (
    command: "event",
    eventName: string,
    params?: Record<string, string | number | boolean>
  ) => void;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  const gtag = (window as GtagWindow).gtag;
  if (typeof gtag === "function") {
    gtag("event", eventName, params);
  }
}
