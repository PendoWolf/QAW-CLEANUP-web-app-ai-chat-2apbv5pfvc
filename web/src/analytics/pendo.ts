// Sends Pendo Track Events from the browser. The Pendo agent attaches the visitor
// and account, so properties carry only event context.
type TrackProperties = Record<string, string | number | boolean>;

interface PendoAgent {
  track: (eventName: string, properties?: TrackProperties) => void;
}

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

/** Sends a Pendo Track Event, and never lets tracking break the app. */
export function trackEvent(eventName: string, properties?: TrackProperties): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch {
    // Tracking is best effort.
  }
}

/** Whole days from a trip's start date to its end date. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const days = (Date.parse(endDate) - Date.parse(startDate)) / 86_400_000;
  return Number.isFinite(days) ? Math.round(days) : 0;
}
