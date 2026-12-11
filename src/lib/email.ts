import { Resend } from "resend";

// Resend's constructor throws on a missing/empty key, which would crash at import
// time (500-ing every route that imports this module) when RESEND_API_KEY isn't set
// locally. Fall back to a placeholder so imports never throw; actual .send() calls
// are always wrapped in try/catch and will no-op/fail gracefully without a real key.
export const isEmailConfigured = Boolean(process.env.RESEND_API_KEY);

export const resend = new Resend(process.env.RESEND_API_KEY || "re_missing_key_placeholder");

// Sender for every notification email. feedinbox.com has expired, so once its DNS
// (and the Resend domain verification) lapses, sends from it will fail. Set
// FEEDINBOX_FROM_EMAIL to an address on a domain verified in Resend to switch.
export const FROM_EMAIL =
    process.env.FEEDINBOX_FROM_EMAIL || "Feedinbox <support@feedinbox.com>";
