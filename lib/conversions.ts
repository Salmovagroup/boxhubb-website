/** Google Ads conversion "Quote & booking form submit (website)", fired only after the lead was accepted by the server. */
export function leadConversion() {
  try {
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "conversion", {
      send_to: "AW-18627287898/jFIhCKHaw8odENq2l7JF",
      value: 1.0,
      currency: "GBP",
    });
  } catch {}
}
