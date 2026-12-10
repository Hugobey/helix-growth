import { getCalApi } from "@calcom/embed-react";
import { bookingConfig, bookingPath } from "./booking-modal";

const warmed = new Set<string>();
let ready: ReturnType<typeof getCalApi> | null = null;

function api() {
  ready ??= getCalApi().then((cal) => {
    cal("ui", {
      hideEventTypeDetails: false,
      layout: "month_view",
      theme: "light",
      styles: { branding: { brandColor: "#ff4d1c" } },
    });
    return cal;
  });
  return ready;
}

export function preloadBooking(href: string) {
  const path = bookingPath(href);
  if (!path || warmed.has(path)) return;
  warmed.add(path);
  void api()
    .then((cal) => {
      cal("preload", { calLink: path, type: "modal" });
    })
    .catch(() => {
      warmed.delete(path);
    });
}

export async function openBookingModal(href: string): Promise<boolean> {
  const path = bookingPath(href);
  if (!path) return false;
  try {
    const cal = await api();
    cal("modal", { calLink: path, config: bookingConfig(href) });
    return true;
  } catch {
    return false;
  }
}
