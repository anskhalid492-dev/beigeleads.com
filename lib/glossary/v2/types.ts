// Rewritten glossary text (Dec 2026): about 300 words per entry, original wording, public standards cited by link.
// Rules: no statistics, no percentages, no prices, no legal advice, BeigeLeads mentioned only where it genuinely applies and only with facts from its published policies.
export type V2 = {
  term: string; seoTitle: string; meta: string; short: string; body: string; why: string; example: string; related: string[]; kw: string;
};
export const FTC = "[FTC CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)";
export const GDPR_SRC = "[GDPR text on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj)";
export const GOOGLE_SRC = "[Google email sender guidelines](https://support.google.com/a/answer/81126)";
export const RFC5321 = "[RFC 5321 (SMTP)](https://datatracker.ietf.org/doc/html/rfc5321)";
