import type { V2 } from "./types";
import { FTC, GOOGLE_SRC } from "./types";

export const p5: V2[] = [
{ term: "MX Record", seoTitle: "What Is an MX Record? Mail Exchange Explained", meta: "An MX record is a DNS entry that tells senders which servers receive email for a domain. Learn how it works and why verification checks it.",
short: "An MX record, or mail exchange record, is a DNS entry that names the servers responsible for receiving email for a domain and the order in which to try them.",
body: `When you send an email to someone at a company, your server needs to know where to deliver it. It looks up the domain's MX records in the Domain Name System. Without a valid record, mail has nowhere to go.

## How it works
Each MX record lists a mail server name and a priority number. Servers with lower numbers are tried first, and others act as backups. After finding the server, the sender connects over [SMTP](/glossary/smtp) and offers the message. Domains that use hosted email, such as a business suite, point their MX records to the provider's servers.

## Common mistakes
- Assuming a website domain accepts mail. A domain can host a site and have no MX record.
- Ignoring typos in addresses. A misspelt domain often has no MX record at all, which is easy to catch.
- Confusing MX with SPF. MX says where mail arrives. [SPF](/glossary/spf-record) says who may send for the domain.
- Forgetting to recheck. Companies change providers.

## Role in verification
A domain check is the second step in [email verification](/glossary/email-verification): after the address format passes, the tool confirms that an MX record exists. A missing record means the address cannot receive mail and is marked invalid. A present record does not prove the mailbox exists, which is why SMTP checks follow. See also [non-deliverable email](/glossary/non-deliverable-email) and [catch-all domain](/glossary/catch-all-domain). The mail routing rules are defined in [RFC 5321](https://datatracker.ietf.org/doc/html/rfc5321).`,
why: "An MX check removes addresses that can never receive mail in a fraction of a second, which helps keep your bounce rate low.",
example: "A tool checks the domain in an address. It finds two MX records pointing to a hosted email provider, so it continues to the next check. Another domain has none and is rejected at once.",
related: ["SMTP", "SPF Record", "Email Verification", "Non-Deliverable Email"], kw: "mx record, mail exchange record, mx record email verification" },

{ term: "NAICS Code", seoTitle: "What Is a NAICS Code? Industry Classification", meta: "A NAICS code is a numeric industry classification used in North America. Learn how it is structured and how to use it to segment B2B lists.",
short: "A NAICS code is a numeric code from the North American Industry Classification System that classifies a business by the type of economic activity it carries out.",
body: `NAICS is the standard used by statistical agencies in the United States, Canada and Mexico to group businesses by what they do. Each code identifies an industry, so companies can be compared and counted consistently.

## How it works
Codes have up to six digits, and each added digit makes the category more specific. The first two digits show the broad sector, the third a subsector, the fourth an industry group, the fifth an industry and the sixth a national industry. For example, a code beginning with a given sector number covers every business in that sector, while a six-digit code names a narrow activity. The official lists and search tool are on the [Census Bureau NAICS page](https://www.census.gov/naics/).

## Common mistakes
- Assuming every company has a correct code. Self-reported or assigned codes can be wrong or out of date.
- Using too broad a level. Two-digit sectors mix very different businesses.
- Mixing code versions. NAICS is revised periodically.
- Ignoring what the company says about itself, such as its website, as a check.

## Using it
NAICS is a common field in [firmographic data](/glossary/firmographic-data) and a base for [industry segmentation](/glossary/industry-segmentation). Choose the level that matches how narrowly your offer applies. Outside North America other schemes, such as NACE or SIC, are used. BeigeLeads organises ready-made lists by industry on the [lists page](/lists), and you can ask for a [custom list](/custom-list) if your niche needs a different cut.`,
why: "A standard code gives everyone the same name for the same kind of business, which makes filtering and comparing lists more reliable.",
example: "A supplier of dental equipment filters a database for businesses with a dental-office code, then checks a sample of websites to confirm the codes match what the companies really do.",
related: ["Industry Segmentation", "Firmographic Data", "Data Segmentation", "B2B Database"], kw: "naics code, naics meaning, naics industry classification" },

{ term: "Non-Deliverable Email", seoTitle: "What Is a Non-Deliverable Email? Causes and Fixes", meta: "A non-deliverable email address cannot receive messages. Learn the causes, how verification finds them and how to keep them out of your list.",
short: "A non-deliverable email is an address that cannot receive messages, for example because the mailbox does not exist, the domain is invalid or the server rejects the sender.",
body: `Not every address on a list can receive mail. Non-deliverable addresses cause [hard bounces](/glossary/hard-bounce), waste sending effort and weaken your reputation with mailbox providers.

## How it works
Causes include typos, mailboxes that were closed when a person left, domains that expired, domains with no [MX record](/glossary/mx-record), and servers that reject mail from a particular sender. Verification tools detect many of these by checking syntax, the domain and the mailbox via [SMTP](/glossary/smtp). Results are labelled invalid, risky or unknown.

## Common mistakes
- Assuming a well-formed address works. Format is only the first check.
- Believing "accepts mail" proves a person reads it. See [catch-all domain](/glossary/catch-all-domain).
- Leaving old addresses unchecked. People change jobs, which feeds [data decay](/glossary/data-decay).
- Not removing failures after a send.

## Keeping them out
Verify before you send, remove permanent failures and add them to your [suppression list](/glossary/suppression-list). Watch your [bounce rate](/glossary/bounce-rate) after each campaign. When buying data, check the provider's method and refresh cycle. BeigeLeads checks emails with SMTP checks, refreshes its databases every 90 days and publishes a replacement policy for bounces on the [verification page](/verification). The delivery standard behind failures is described in [RFC 5321](https://datatracker.ietf.org/doc/html/rfc5321).`,
why: "Each non-deliverable address is a wasted send and a small mark against your reputation. Removing them early keeps results and deliverability steady.",
example: "A list of two hundred addresses is run through verification. Eleven are marked invalid because the domains have no mail servers, and nine more are flagged risky and set aside for a small test send.",
related: ["Hard Bounce", "Email Verification", "MX Record", "Bounce Rate"], kw: "non-deliverable email, undeliverable email address, invalid email address" },

{ term: "Open Rate", seoTitle: "What Is Email Open Rate? Meaning and Limits", meta: "Open rate is the share of delivered emails recorded as opened. Learn how it is measured, why privacy features skew it and what to track instead.",
short: "Open rate is the share of delivered emails that are recorded as opened, usually calculated as opens divided by delivered messages.",
body: `Open rate was once the headline email metric. It is still shown by most tools, but it needs careful reading because the way it is measured has become unreliable.

## How it works
A tool inserts a tiny invisible image into the email. When the image loads, the tool counts an open. This means opens only register when images load. Some mail clients block images, so real opens are missed. Others load images automatically, such as privacy features that fetch content in advance, which count opens that never happened.

## Common mistakes
- Treating it as exact. It is an approximation.
- Optimising subject lines only on open rate when privacy features inflate it.
- Comparing open rates across tools or years. Methods differ.
- Ignoring what happens after the open.

## Better measures
Use open rate as a rough trend, but rely more on [response rate](/glossary/response-rate), [click-through rate](/glossary/click-through-rate), meetings booked and [unsubscribe rate](/glossary/unsubscribe-rate). A sudden drop in opens can still signal a placement problem, so check [email deliverability](/glossary/email-deliverability) and [sender reputation](/glossary/sender-reputation). For plain-text [cold email](/glossary/cold-email), many senders turn tracking off to avoid extra images that may hurt placement. Define each [KPI](/glossary/key-performance-indicator-kpi) before you compare it.`,
why: "A metric that is easy to read can still mislead. Knowing how opens are counted stops you drawing wrong conclusions from them.",
example: "A sender sees open rate jump after a mail client update. Replies stay the same, so she concludes the rise came from automatic image loading and starts tracking replies instead.",
related: ["Click-Through Rate", "Response Rate", "Unsubscribe Rate", "Email Deliverability"], kw: "open rate, email open rate, email open tracking" },

{ term: "Opt-Out", seoTitle: "What Is an Opt-Out? Meaning and Legal Duty", meta: "An opt-out is a person's request to stop receiving your messages or to stop their data being used. Learn how to honour opt-outs properly.",
short: "An opt-out is a person's request to stop receiving your messages or to stop you using their personal data for marketing, and it must be honoured.",
body: `Every marketing email needs a clear way to say stop. Under the ${FTC}, a commercial email must include a working opt-out and the sender must honour requests within the stated time. Other laws, such as the GDPR, give people a right to object to direct marketing.

## How it works
The opt-out can be an unsubscribe link, a reply, or a form. When a request arrives, record the address, the date and the source, then add it to your [suppression list](/glossary/suppression-list). Before each send, remove everyone on that list. An opt-out applies to future messages, but you may keep the record that they opted out, so you do not mail them again.

## Common mistakes
- Making people log in to unsubscribe.
- Using wording that hides the link.
- Handling requests slowly or only in one tool.
- Deleting the person completely, which lets an old import add them back.
- Charging a fee or asking for more details than needed.

## Related
An opt-out is different from a request for deletion of data, though people often ask for both. See [data privacy](/glossary/data-privacy) and [GDPR](/glossary/gdpr). Opt-outs are also a signal: a rising [unsubscribe rate](/glossary/unsubscribe-rate) means your targeting or messages need work. This is general information, not legal advice. BeigeLeads accepts removal requests on its [opt-out page](/opt-out) and applies them to future files.`,
why: "Honouring opt-outs is a legal duty and a basic courtesy. It also prevents complaints that damage your sending reputation.",
example: "A recipient clicks unsubscribe in a sales email. The system records the request, adds the address to the suppression list and excludes it from the next campaign automatically.",
related: ["Suppression List", "CAN-SPAM Act", "GDPR", "Unsubscribe Rate"], kw: "opt-out, email opt out, unsubscribe requirements" },

{ term: "Prospecting", seoTitle: "What Is Prospecting? Meaning in Sales and Examples", meta: "Prospecting is finding and starting conversations with people who could become customers. Learn the steps, channels and common mistakes.",
short: "Prospecting is the sales activity of identifying potential customers and starting conversations with them to see whether there is a fit.",
body: `Before a seller can sell, they need people to talk to. Prospecting is the work of finding those people, learning enough about them to make contact relevant and getting a first response.

## How it works
Start with your [ideal customer profile](/glossary/ideal-customer-profile-icp) to decide who is worth contacting. Build a list, either by research or by buying a database. Check the details, then reach out by email, phone or social message. People who respond move to qualification, where the seller confirms need, budget and timing and creates a [qualified lead](/glossary/qualified-lead).

## Common mistakes
- Skipping research. A message that could go to anyone gets ignored.
- Working from an old list. See [data decay](/glossary/data-decay).
- Treating it as a numbers game with no learning. Review which segments reply.
- Giving up after one attempt. Use a short [follow-up](/glossary/follow-up-email).

## Tools and data
Prospectors use lists, a [CRM](/glossary/crm), sequencing tools and verification. Data is the raw material: a [business email list](/glossary/business-email-list) saves research time when it is accurate and fresh. Look for a stated verification method, a refresh cycle and a sample. BeigeLeads offers masked samples on every list page and one-time purchases, and you can start on the [lists page](/lists). Related: [outbound sales](/glossary/outbound-sales) and [cold email](/glossary/cold-email).`,
why: "Prospecting feeds the whole sales process. Better targeting and cleaner data produce more conversations from the same effort.",
example: "A seller picks a segment, checks a sample of ten records, writes a short message for the segment, sends to a small batch and records replies in the CRM before scaling up.",
related: ["Outbound Sales", "Ideal Customer Profile (ICP)", "Qualified Lead", "Cold Email"], kw: "prospecting, sales prospecting, b2b prospecting" },

{ term: "Purchase Intent", seoTitle: "What Is Purchase Intent? Signals and Measurement", meta: "Purchase intent is a buyer's likelihood of buying soon. Learn which signals show it, how to gauge it and why it is never certain.",
short: "Purchase intent is the likelihood that a person or company will buy in the near future, judged from their behaviour or stated plans.",
body: `Sellers want to spend time on people who are about to buy. Purchase intent is the idea of how close someone is, shown by what they do and say.

## How it works
Direct signals are the strongest: asking for a quote, booking a demo, requesting a sample or replying that they have a project. Behaviour signals are weaker: repeat visits to pricing, reading comparison pages or opening several emails. Outside sources of [intent data](/glossary/intent-data) add topic research signals. Sellers combine these into a view of who is closest and contact them first.

## Common mistakes
- Treating weak signals as strong. One click is not a decision.
- Ignoring stated intent because a score was low.
- Overlooking fit. Strong intent from the wrong kind of company rarely turns into a sale.
- Contacting in a way that reveals tracking, which feels intrusive.

## Using it
Purchase intent feeds [lead scoring](/glossary/lead-scoring) and the identification of [high-intent leads](/glossary/high-intent-leads). A confirmed need turns a lead into a [qualified lead](/glossary/qualified-lead). The best evidence is what the person tells you directly, so ask. If someone requests a sample from BeigeLeads, that is a direct signal, and the [sample page](/sample) shows how it works. Respect privacy rules whenever you track behaviour. This is general information, not legal advice.`,
why: "Intent helps you choose who to contact first. It is a guide to timing, never a guarantee, and it must always be read alongside fit.",
example: "Two leads fit equally well. One asked about pricing and timeline in a reply. The other only opened an email. The seller contacts the first today and keeps the second in nurture.",
related: ["Intent Data", "High-Intent Leads", "Lead Scoring", "Qualified Lead"], kw: "purchase intent, buying intent, buyer intent signals" },

{ term: "Qualified Lead", seoTitle: "What Is a Qualified Lead? Criteria and Examples", meta: "A qualified lead matches your target customer and shows real need, budget and timing. Learn how to qualify leads and avoid wasted effort.",
short: "A qualified lead is a prospect who fits your target customer and has shown enough need, authority and timing that a sales conversation is worthwhile.",
body: `Contacts, leads and qualified leads are different. A contact is anyone in your database. A lead has shown some interest. A qualified lead has been checked against criteria that predict a sale.

## How it works
Teams use a short checklist. Common elements are need (do they have the problem?), budget (can they pay?), authority (is this person involved in the decision?) and timing (are they planning to act?). Marketing may mark a [marketing qualified lead](/glossary/marketing-qualified-lead-mql) from behaviour. A seller then asks questions and confirms the rest, creating a [sales qualified lead](/glossary/sales-qualified-lead).

## Common mistakes
- Qualifying too late. Ask early to avoid long conversations with unsuitable leads.
- Using a checklist copied from elsewhere without testing it on your own customers.
- Rejecting leads without noting why, which hides patterns.
- Treating interest as qualification.

## Where it fits
Qualified leads enter the [sales pipeline](/glossary/sales-pipeline). The share of leads that qualify tells you about list and message quality. Starting with accurate, relevant data raises the share, which is why targeting matters. Define your [ideal customer profile](/glossary/ideal-customer-profile-icp) first, then source people who match. See [lead generation](/glossary/lead-generation) and [lead scoring](/glossary/lead-scoring) for earlier stages.`,
why: "Qualifying protects seller time. It separates people who can buy from people who are only curious, and it shows where your targeting needs work.",
example: "A seller asks three questions on a first call: what problem they have, who else is involved and when they hope to start. The answers show a clear need and a start date next month, so she records the lead as qualified.",
related: ["Sales Qualified Lead", "Marketing Qualified Lead (MQL)", "Lead Scoring", "Sales Pipeline"], kw: "qualified lead, lead qualification, what is a qualified lead" },

{ term: "Quality Assurance in Data", seoTitle: "What Is Data Quality Assurance? Checks and Process", meta: "Data quality assurance is the set of checks that keep records accurate, complete and consistent. Learn the main checks and how to apply them.",
short: "Data quality assurance is the set of checks and routines used to keep records accurate, complete, consistent and up to date before and after they are used.",
body: `A database is only useful if people can trust it. Quality assurance, often shortened to QA, is how you earn that trust: you define what good looks like, check against it and fix what fails.

## How it works
Teams usually check several dimensions. Accuracy asks whether the value is true. Completeness asks whether required fields are filled. Consistency asks whether values follow the same format. Uniqueness asks whether a record appears once. Timeliness asks whether it is recent. Checks run at intake, before delivery and on a schedule. Failures are fixed, flagged or removed, and the reason is recorded.

## Common mistakes
- Checking only format. A well-formed value can still be wrong.
- Testing only once. Quality drops over time. See [data decay](/glossary/data-decay).
- Not sampling by hand. Automated checks miss meaning errors.
- Fixing symptoms without finding the source of the problem.

## Typical checks
Examples include [validation rules](/glossary/validation-rules) on formats, [data deduplication](/glossary/data-deduplication), [email verification](/glossary/email-verification) and spot checks of sample records. Good providers explain their process. BeigeLeads describes its steps on the [verification page](/verification) and its sources on the [data sources](/data-sources) page, and offers a replacement policy if a delivered list falls short of the stated thresholds. Related: [unique records](/glossary/unique-records).`,
why: "Quality checks cost far less than the results of bad data: wasted sends, damaged reputation and wrong decisions.",
example: "Before a file is delivered, a team checks formats, removes duplicates, verifies emails and reads fifty random records by hand. The few errors found lead to a fix in the cleaning script.",
related: ["Validation Rules", "Data Deduplication", "Email Verification", "Data Decay"], kw: "data quality assurance, data quality checks, data qa" },

{ term: "Response Rate", seoTitle: "What Is Response Rate? Email Reply Rate Explained", meta: "Response rate is the share of people who reply to your outreach. Learn how to calculate it, what affects it and how to improve it fairly.",
short: "Response rate is the share of people contacted who reply, calculated as replies divided by delivered messages.",
body: `Replies are the clearest sign that an email worked. Unlike opens, which are easily distorted, a reply is a real action by a real person. That makes response rate the most useful measure for outreach.

## How it works
Divide the number of replies by the number of delivered emails. Decide in advance what counts: some teams count all replies, others only positive ones, and others count meetings booked. Track it per segment, per message and per step in an [email sequence](/glossary/email-sequence) so you can see what works.

## Common mistakes
- Dividing by sent instead of delivered, which hides the effect of [bounces](/glossary/bounce-rate).
- Mixing automatic replies and real ones.
- Comparing your rate to someone else's without knowing how they measure it.
- Changing several things at once, so you cannot tell what caused a change.

## What affects it
The list matters most: the right role at the right type of company. Then the message: short, relevant, with a clear ask. Then deliverability. Verified data, careful sending and a respectful [follow-up](/glossary/follow-up-email) help. Add [email personalization](/glossary/email-personalization) where it is genuine. Make sure each [KPI](/glossary/key-performance-indicator-kpi) is defined before comparing. Related: [cold email](/glossary/cold-email) and [open rate](/glossary/open-rate).`,
why: "Reply rate shows whether the right people are reading and caring about your message, and it is the first number to improve when outreach is slow.",
example: "A seller sends the same message to two segments. One gets several replies and the other almost none. She keeps the first segment and rewrites the message for the second before sending again.",
related: ["Email Sequence", "Follow-Up Email", "Open Rate", "Cold Email"], kw: "response rate, email response rate, cold email reply rate" },

{ term: "Role-Based Email Address", seoTitle: "What Is a Role-Based Email Address? Risks and Uses", meta: "A role-based email address, such as info@ or sales@, belongs to a function, not a person. Learn the risks and when to use or avoid them.",
short: "A role-based email address is a shared address tied to a function or team, such as info@, sales@ or support@, rather than to one named person.",
body: `Role-based addresses are common at small businesses and in departments. They are handy for general enquiries, but they behave differently from personal work addresses.

## How it works
Mail sent to a role address is often read by several people, or goes to a shared inbox or a ticket system. Messages may be handled by a person who is not the [decision maker](/glossary/decision-maker). Some systems apply filters to such inboxes, or the group reading them may mark mail as spam more often.

## Common mistakes
- Treating them as equal to personal addresses. Reply rates are often lower.
- Using them for [cold email](/glossary/cold-email) at high volume. Complaints can rise.
- Throwing them all away. For very small local businesses, the general address may be the only working contact, or the owner reads it.
- Not checking them. A role address can still bounce.

## Handling them
Keep role addresses in their own segment and test small. Prefer a named person where you can find one. For local businesses with no staff list, a general address can be reasonable, as long as your message is relevant and includes an opt-out. Verification still applies. See [email verification](/glossary/email-verification) and [bounce rate](/glossary/bounce-rate). Some verification tools mark role addresses as risky, so read the label before sending. Related: [verified email address](/glossary/verified-email-address).`,
why: "Knowing the difference stops you from judging a list by raw count and helps you choose the right message for each type of address.",
example: "A list of local shops has some personal addresses and some info@ addresses. The sender writes a direct note to named owners and a shorter, more general note to the shared addresses.",
related: ["Verified Email Address", "Email Verification", "Decision Maker", "Cold Email"], kw: "role-based email address, role based email, info@ email address" },

{ term: "SMTP", seoTitle: "What Is SMTP? Simple Mail Transfer Protocol", meta: "SMTP is the protocol mail servers use to send and relay email. Learn how it works, how SMTP checks help verification and where they fall short.",
short: "SMTP, or Simple Mail Transfer Protocol, is the standard set of rules that mail servers use to send and pass on email messages across the internet.",
body: `Every email you send travels by SMTP. Your mail program or tool hands the message to a server, which looks up the destination's [MX record](/glossary/mx-record) and connects to the receiving server to deliver it. The protocol is defined in [RFC 5321](https://datatracker.ietf.org/doc/html/rfc5321).

## How it works
The sending server opens a connection and introduces itself. It states who the message is from, then names the recipient. The receiving server answers with a status code: an accepted recipient, a temporary problem or a permanent refusal. If all is well, the sender transmits the message. Codes starting with 5 mean permanent failure and cause a [hard bounce](/glossary/hard-bounce).

## Common mistakes
- Thinking an accepted recipient proves a person reads it. Some servers accept everything. See [catch-all domain](/glossary/catch-all-domain).
- Running many rapid checks from one address, which can lead to being blocked.
- Confusing SMTP with the way you read mail. Reading uses other protocols.
- Skipping authentication such as [SPF](/glossary/spf-record) and [DMARC](/glossary/dmarc).

## SMTP checks
An SMTP check starts the conversation and asks whether a recipient would be accepted, then stops before sending any message. It is one step of [email verification](/glossary/email-verification). Results are strong evidence but not proof, because servers differ in what they reveal. BeigeLeads uses SMTP checks as part of how it verifies emails; see the [verification page](/verification).`,
why: "Understanding SMTP explains why verification works, why it is not perfect and how bounce messages are produced.",
example: "A verification tool connects to a company's mail server, names an address, receives a permanent refusal for it and marks the address invalid without sending any message.",
related: ["MX Record", "Email Verification", "Hard Bounce", "Catch-All Domain"], kw: "smtp, smtp meaning, smtp email verification" },

{ term: "SPF Record", seoTitle: "What Is an SPF Record? Sender Policy Framework", meta: "An SPF record lists the servers allowed to send email for your domain. Learn how it works, how to set one up and common errors to avoid.",
short: "An SPF record, or Sender Policy Framework record, is a DNS entry that lists which mail servers are allowed to send email on behalf of a domain.",
body: `Anyone can write any "From" address on an email. SPF helps receiving servers catch forged mail by letting a domain publish who is allowed to send for it. The standard is [RFC 7208](https://datatracker.ietf.org/doc/html/rfc7208).

## How it works
You add a text record to your domain's DNS that names allowed senders, such as your email provider and your sending tool. When a message arrives, the receiving server checks the sending server's address against that list. If it matches, SPF passes. If not, it fails or soft-fails, depending on how the record ends. Results are used by [DMARC](/glossary/dmarc) to decide what to do.

## Common mistakes
- Having more than one SPF record. A domain must have only one.
- Exceeding the limit of ten DNS lookups, which makes the record invalid.
- Forgetting a sending tool, so its mail fails.
- Treating SPF as enough on its own. It checks the sending server, not the message content.

## Why it matters
Large mailbox providers expect authentication. The ${GOOGLE_SRC} asks bulk senders to set up SPF, DKIM and DMARC. Correct records support [email deliverability](/glossary/email-deliverability) and your [sender reputation](/glossary/sender-reputation). Set it up before sending [cold email](/glossary/cold-email) and complete [warm-up](/glossary/warm-up-email) before volume rises.`,
why: "SPF is one of the three basic checks mailbox providers run. Without it, even good messages are more likely to be filtered.",
example: "A company adds its email provider and its outreach tool to one SPF record. A test message shows SPF passing, and a later check finds a second old record that it removes.",
related: ["DMARC", "Email Deliverability", "Sender Reputation", "Warm-Up (Email)"], kw: "spf record, sender policy framework, what is spf" },
];
