// Local event queue only. Never include SMS contents, query strings or form values.
type ContactEvent = "call_click" | "text_click" | "ev_text_click" | "email_draft_opened" | "estimate_submitted";

export function trackContact(event: ContactEvent) {
  const host = window as Window & { dataLayer?: unknown[] };
  (host.dataLayer ??= []).push({ event, page_path: location.pathname });
}
