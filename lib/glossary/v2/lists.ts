import type { V2 } from "./types";

/** Every glossary entry ends with one link to a list category BeigeLeads sells (owner rule, 24 Dec 2026). */
export const BE = "/lists/business-email-lists";
export const JT = "/lists/job-title-lists";

const JOB = new Set(["Decision Maker", "Account-Based Marketing (ABM)", "Target Audience", "Outbound Sales", "Lead Scoring", "Qualified Lead", "Sales Qualified Lead", "Marketing Qualified Lead (MQL)"]);

const BE_LINES = [
  `See how this applies to real contacts in our [business email lists](${BE}), each with a masked sample you can check first.`,
  `You can look at the data this works on in our [business email lists](${BE}) before you buy anything.`,
  `To see it in practice, open a list in our [business email lists](${BE}) and read the masked sample.`,
  `Our [business email lists](${BE}) are built with this in mind, and every list page shows a masked sample.`,
];
const JT_LINES = [
  `If you sell to specific roles, browse our [job title lists](${JT}) and check a masked sample first.`,
  `Our [job title lists](${JT}) put this into practice for the roles you target, with a masked sample on each page.`,
];

export function withListLink(v: V2, i: number): V2 {
  if (/\]\(\/lists\/[a-z]/.test(v.body)) return v;
  const line = JOB.has(v.term) ? JT_LINES[i % JT_LINES.length] : BE_LINES[i % BE_LINES.length];
  return { ...v, body: `${v.body.trimEnd()}\n\n${line}` };
}
