import type { V2 } from "./types";
import { FTC, GDPR_SRC, GOOGLE_SRC } from "./types";

export const p3: V2[] = [
{ term: "Data Privacy", seoTitle: "What Is Data Privacy? Meaning and Business Duties", meta: "Data privacy is about how personal information is collected, used, stored and shared. Learn the core principles and what businesses must do.",
short: "Data privacy is the set of rules and practices that govern how personal information is collected, used, stored and shared, and what rights people have over it.",
body: `Personal data is anything that identifies a person, such as a name, an email address or a phone number. Data privacy asks three things of an organisation: collect only what you need, use it only in ways people would reasonably expect or have agreed to, and look after it properly.

## How it works
Different places apply different laws. The GDPR in Europe and the UK, CCPA and CPRA in California, and CASL in Canada all set rules on notice, lawful basis, security and people's rights. A business usually needs a privacy notice, a way to handle requests to see, correct or delete data, and a process for opting out of marketing. Business contact details such as a work email still count as personal data in many laws.

## Common mistakes
- Collecting data "just in case". Keep only what you will use.
- Having no process for requests. People can ask to see or erase their data, and deadlines apply.
- Copying a privacy policy that does not match what you really do.
- Treating purchased data as clean. You still need a lawful reason to use it. This is general information, not legal advice.

## Where to start
Read the ${GDPR_SRC} if you handle European data and the ${FTC} for commercial email in the United States. BeigeLeads publishes its approach on its [privacy](/legal/privacy), [GDPR](/legal/gdpr) and [lawful use](/legal/lawful-use) pages. Related entries: [opt-out](/glossary/opt-out), [GDPR](/glossary/gdpr) and [legitimate interest](/glossary/legitimate-interest).`,
why: "Breaking privacy rules can lead to fines and lost trust. Respecting them also makes your data cleaner, because you hold only what you can justify.",
example: "A company reviews its contact database, deletes records it has no reason to keep, adds an unsubscribe link to every email and sets a simple process to answer requests about personal data.",
related: ["GDPR", "Opt-Out", "Legitimate Interest", "CAN-SPAM Act"], kw: "data privacy, data protection, personal data meaning" },

{ term: "CAN-SPAM Act", seoTitle: "What Is the CAN-SPAM Act? Rules for Email Senders", meta: "The CAN-SPAM Act sets rules for commercial email in the United States, including B2B. Learn the requirements, opt-out duties and common mistakes.",
short: "The CAN-SPAM Act is a United States law that sets rules for commercial email, including accurate sender details, a visible opt-out and honouring opt-out requests.",
body: `CAN-SPAM covers any email whose main purpose is to promote a product or service. The FTC states that it applies to business-to-business email as well as consumer email. It does not require prior permission to send, but it does set clear conditions for how you send.

## How it works
Under the FTC's guide, commercial emails must not use false or misleading header information or deceptive subject lines. They should identify the message as an advertisement where required, include a valid physical postal address, and give a clear way to opt out. Opt-out requests must be honoured within a stated number of business days, and the opt-out mechanism should work for a period after sending. If you use a service to send for you, you remain responsible for compliance.

## Common mistakes
- Assuming business addresses are exempt. They are not.
- Hiding or breaking the unsubscribe link.
- Continuing to email people who opted out, or passing their details on.
- Forgetting that other laws apply in other countries, such as GDPR, PECR and CASL.

## Practical steps
Read the ${FTC}. Keep a [suppression list](/glossary/suppression-list) and apply it before every send. Use a simple opt-out that works by return email or a link, and record the date. BeigeLeads explains how it handles this on its [CAN-SPAM](/legal/can-spam) page. This is general information, not legal advice. See also [opt-out](/glossary/opt-out) and [cold email](/glossary/cold-email).`,
why: "Breaking the rules can mean penalties and, almost as bad, damaged sender reputation. A visible opt-out and quick handling of requests keep outreach clean.",
example: "A sender adds its company address and an unsubscribe link to a sales email. When a recipient asks to stop, the sender adds the address to its suppression list and excludes it from every future send.",
related: ["Opt-Out", "Suppression List", "Cold Email", "Data Privacy"], kw: "can-spam act, can spam rules, can-spam b2b" },

{ term: "Suppression List", seoTitle: "What Is a Suppression List? How It Protects Senders", meta: "A suppression list holds addresses you must never email, such as opt-outs and bounces. Learn how to keep one and apply it before every send.",
short: "A suppression list is a list of email addresses or domains that you must not contact, such as people who opted out, asked to be removed or whose addresses always bounce.",
body: `A suppression list is a safety net. Even when a person is in your CRM, a purchased file or an old export, their presence on the suppression list means they are excluded from every send. It is how you keep a promise to stop.

## How it works
Whenever someone opts out, complains, bounces permanently or asks you to stop, you add the address to the list. Before each campaign, your sending tool compares the recipients with the list and removes matches. Many teams store a one-way hash of each address so the list can be applied without keeping the original text, as BeigeLeads does for its own opt-outs.

## Common mistakes
- Keeping separate lists in separate tools. One missing list means one person gets emailed again.
- Deleting opted-out contacts. If you erase the record, a later import can add them back. Keep the suppression entry instead.
- Applying it only to your own list. Check purchased files too.
- Not recording the reason or date, which makes disputes hard to answer.

## Rules and tools
The ${FTC} requires opt-outs to be honoured, and similar duties exist elsewhere. This is general information, not legal advice. You can request removal from BeigeLeads data on the [opt-out page](/opt-out). A related concept is the [opt-out](/glossary/opt-out) itself, and a suppression list supports [CAN-SPAM compliance](/glossary/can-spam-act) and healthy [sender reputation](/glossary/sender-reputation).`,
why: "Mailing someone who asked you to stop causes complaints and legal risk. A single, always-applied suppression list is the simplest way to prevent it.",
example: "A team imports a new list of prospects. Before sending, it runs the file through its suppression list and removes forty addresses that opted out last year.",
related: ["Opt-Out", "CAN-SPAM Act", "Data Deduplication", "Sender Reputation"], kw: "suppression list, email suppression list, do not email list" },

{ term: "Legitimate Interest", seoTitle: "What Is Legitimate Interest Under GDPR? Meaning", meta: "Legitimate interest is a GDPR lawful basis for processing personal data when your purpose is justified and does not override people's rights.",
short: "Legitimate interest is one of the lawful bases under the GDPR that allows processing personal data when you have a justified purpose and it does not override the person's rights.",
body: `The GDPR lists several lawful bases for using personal data, including consent, contract and legitimate interest. Legitimate interest is flexible, but it is not a loophole. You must be able to show that your reason is real, that the data is needed for it, and that people's rights and expectations do not outweigh your reason.

## How it works
Regulators describe a three-part test. First, identify the interest, for example marketing to relevant businesses. Second, check necessity: is the processing needed for that purpose, or is there a less intrusive way? Third, balance: would the person reasonably expect this use, and what impact does it have on them? Record the assessment. Separate rules on electronic marketing also apply and can require consent in some cases.

## Common mistakes
- Treating it as automatic permission. The test must be done and written down.
- Ignoring the right to object. People can object to direct marketing, and you must stop.
- Forgetting separate email rules. Legitimate interest under the GDPR does not override ePrivacy rules in each country.
- Using it for sensitive data without extra safeguards.

## Learn more
Read the ${GDPR_SRC} and the guidance from your local regulator. This is general information, not legal advice. For related ideas see [GDPR](/glossary/gdpr), [data privacy](/glossary/data-privacy) and [opt-out](/glossary/opt-out). BeigeLeads sets out its own position on its [GDPR](/legal/gdpr) page.`,
why: "Choosing the right lawful basis is the foundation of compliant outreach in Europe. A documented assessment shows that you thought about people's rights before you started.",
example: "A company wants to email IT managers at European firms about security software. It writes down its purpose, checks that a work email is needed, weighs the impact, and includes a clear way to object.",
related: ["GDPR", "Data Privacy", "Opt-Out", "Double Opt-In"], kw: "legitimate interest, gdpr legitimate interest, lawful basis" },

{ term: "Double Opt-In", seoTitle: "What Is Double Opt-In? Meaning and How It Works", meta: "Double opt-in asks a new subscriber to confirm by email before joining a list. Learn how it works, its benefits and its small trade-offs.",
short: "Double opt-in is a sign-up method in which a person first submits their email address and then confirms it by clicking a link in a message sent to that address.",
body: `With single opt-in, anyone who types an address into a form is added to the list. With double opt-in, the address only counts once its owner confirms. This proves that the person who signed up controls the mailbox and really wants the emails.

## How it works
A visitor enters an address. The system sends a short confirmation email with a link, and nothing else is sent until the link is clicked. The click is recorded with the time and the source, which creates a clear record of consent. People who never confirm stay off the list.

## Common mistakes
- A confirmation message that looks like spam. Make it short and clear about what the person is signing up for.
- Never recording the confirmation date and source.
- Using it as an excuse for weak content. Confirmed subscribers still need relevant emails.
- Adding the address to the list before confirmation.

## Benefits and trade-offs
The list is smaller than with single opt-in, but cleaner. There are fewer typos, fewer fake addresses and fewer complaints, which supports [sender reputation](/glossary/sender-reputation) and [email deliverability](/glossary/email-deliverability). It also helps show valid consent where laws expect it, such as under the [GDPR](/glossary/gdpr). Every email still needs an [opt-out](/glossary/opt-out). Double opt-in suits newsletters and nurture lists, not [cold email](/glossary/cold-email).`,
why: "Confirmation keeps typos, bots and other people's addresses off your list, which protects deliverability and gives you a clear record of consent.",
example: "A visitor signs up for a newsletter and receives a message asking to confirm. She clicks the button, the system records the time, and only then does the welcome email arrive.",
related: ["Opt-Out", "GDPR", "Email List", "Sender Reputation"], kw: "double opt-in, confirmed opt-in, double opt in email" },

{ term: "Account-Based Marketing (ABM)", seoTitle: "What Is Account-Based Marketing (ABM)? Meaning", meta: "Account-based marketing focuses effort on a defined list of target companies. Learn how it works, how it differs from broad outreach and its limits.",
short: "Account-based marketing, or ABM, focuses sales and marketing effort on a defined list of target companies instead of a broad audience, tailoring messages to each account.",
body: `ABM treats each chosen company as a market of its own. You decide which accounts you want, find the people who influence the purchase there, and prepare messages that speak to that company's situation. It is the opposite of sending one message to a large list.

## How it works
Start with your [ideal customer profile](/glossary/ideal-customer-profile-icp) and choose a short list of accounts that fit it. Map the roles in each account, such as an owner, a department head and a user. Research each account, prepare tailored messages and coordinate sales and marketing so the account hears one consistent story. Track engagement per account, not just per email.

## Common mistakes
- Believing ABM is only for very large firms. A small team can run it with a short list.
- Inserting a company name into a generic email and calling it ABM.
- Choosing accounts by size alone. Pick those with a real need.
- Reaching only one person. Several roles often share the decision. See [decision maker](/glossary/decision-maker).

## Data needs
ABM depends on correct contact details for the right people, plus [firmographic data](/glossary/firmographic-data) to pick accounts. A purchased [business email list](/glossary/business-email-list) can give you a starting account list, for example businesses of one type in one place, though it does not replace the research each account needs. ABM pairs with [prospecting](/glossary/prospecting) and [outbound sales](/glossary/outbound-sales).`,
why: "Focusing on accounts most likely to buy avoids spending effort on companies that will never fit and makes each message more relevant.",
example: "A software seller picks twenty regional logistics firms, researches each one's routes and writes a message for each that mentions its own operations before contacting two roles at every firm.",
related: ["Ideal Customer Profile (ICP)", "Prospecting", "Firmographic Data", "Decision Maker"], kw: "account based marketing, abm meaning, abm strategy" },

{ term: "API", seoTitle: "What Is an API? Application Programming Interface", meta: "An API lets one program request data or actions from another. Learn how it works, what limits apply and how it relates to data delivery.",
short: "An API, or application programming interface, is a defined way for one piece of software to ask another for data or actions, such as pulling contacts from a system.",
body: `An API lets programs talk to each other without a person clicking through a website. The provider publishes rules for what can be asked and how. Many CRM and email tools offer one, so data can flow between them automatically.

## How it works
A program sends a request to an address called an endpoint, with a key that identifies it. The service checks the key and the request, then sends back a response, usually structured data in a format such as JSON. Providers limit how many requests are allowed, so that one user cannot overload the service.

## Common mistakes
- Treating an API as a database. It is the door to one.
- Sharing keys. Treat them like passwords and keep them out of public code.
- Assuming access means any use is allowed. Terms of service and privacy rules still apply.
- Ignoring change. Providers update APIs, which can break an integration.

## Where it fits
An API helps when you want data to update automatically, for example a [CRM](/glossary/crm) fetching new contacts each night. When no API is offered, you import files by hand. BeigeLeads delivers lists as CSV, Excel or TXT files through an emailed link and does not offer a data API, so list files are loaded into your CRM by [file import](/glossary/crm-data-import). The [help centre](/help-center) explains how to open purchased files. See also [contact data enrichment](/glossary/contact-data-enrichment) for a common API use.`,
why: "Knowing whether a data source has an API tells you whether it can feed your tools automatically or needs a manual step each time.",
example: "A sales team's CRM calls a provider's API each night to fetch new contacts and adds them to its own records, skipping any that already exist.",
related: ["CRM", "Contact Data Enrichment", "Data Append", "CRM Data Import"], kw: "api meaning, what is an api, api integration" },

{ term: "B2B Data", seoTitle: "What Is B2B Data? Definition, Types and Sources", meta: "B2B data describes companies and the professionals in them: names, locations, industries and work contacts. Learn types, sources and quality checks.",
short: "B2B data describes companies and the professionals who work in them, such as company names, locations, industries, job titles and work contact details.",
body: `B2B stands for business to business. B2B data describes organisations and people in their working role rather than private consumers. A typical record includes a company name, website, industry, size and location, plus a contact person with a role and a work email.

## How it works
Providers gather records from public sources such as company websites, registries, directories and licensed data, then clean them, enrich missing fields and check emails. Buyers filter by fields like industry, place and role and load the result into a [CRM](/glossary/crm) or sending tool. The main types are [firmographic data](/glossary/firmographic-data) about the company, contact data about the person, and [technographic data](/glossary/technographic-data) about the tools they use.

## Common mistakes
- Judging only by size. A smaller, fresher file often performs better.
- Not checking the source or last-checked date. See [data decay](/glossary/data-decay).
- Using it without a plan. Data does not replace a clear offer.
- Forgetting the rules. Work emails can still be personal data under some laws. See [data privacy](/glossary/data-privacy).

## Quality signals
Look for a stated verification method, a refresh cycle, a masked sample and a replacement policy. BeigeLeads checks emails with SMTP checks, refreshes its databases every 90 days and lets you view a masked sample on every list page. Browse the [lists](/lists) or learn what a [B2B database](/glossary/b2b-database) is.`,
why: "Good B2B data lets a small team contact the right companies instead of guessing, while bad data wastes effort and can hurt your sending reputation.",
example: "A web design agency wants to reach independent dental practices in one state. A B2B file gives it practice names, websites, phone numbers and the practice email, so it can write to each practice directly.",
related: ["B2B Database", "Firmographic Data", "Technographic Data", "Business Email List"], kw: "b2b data, what is b2b data, b2b contact data" },

{ term: "Bounce Rate", seoTitle: "What Is Bounce Rate in Email? Hard vs Soft Bounces", meta: "Email bounce rate is the share of sent messages that were not delivered. Learn hard and soft bounces, causes and how to reduce them.",
short: "Email bounce rate is the share of sent emails that could not be delivered to the recipient, calculated as bounced messages divided by messages sent.",
body: `A bounce means the receiving server refused or could not deliver the message. Every send produces some, and mailbox providers pay attention to how many. A high bounce rate suggests you are mailing a poor or outdated list.

## How it works
There are two kinds. A [hard bounce](/glossary/hard-bounce) is permanent, such as an address that does not exist. A soft bounce is temporary, such as a full mailbox or a server that is down. Your sending tool records the type and reason. Hard bounces should be removed at once and added to your [suppression list](/glossary/suppression-list). Soft bounces can be retried, but repeated ones are treated like hard bounces.

## Common mistakes
- Sending a big batch to an unchecked list. Test with a small group first.
- Ignoring the reason codes. They tell you whether to fix the list, the domain or the content.
- Counting only total bounces. Look at hard bounces separately.
- Never removing failed addresses, which keeps hurting your [sender reputation](/glossary/sender-reputation).

## Reducing it
Run [email verification](/glossary/email-verification) before sending, remove old addresses, and refresh data on a schedule. Check the ${GOOGLE_SRC} for current expectations. BeigeLeads states a refund and replacement policy that applies if more than 5 in 100 emails bounce on a delivered list; the full terms are on the [refund and returns](/legal/refund-replacement) page. See also [email deliverability](/glossary/email-deliverability).`,
why: "Bounces tell you how clean your list is. Keeping them low protects deliverability and saves sending effort.",
example: "A sender mails one hundred addresses from a new list. Seven bounce. She removes them, checks the reasons, verifies the rest and sends the next batch only after the numbers improve.",
related: ["Hard Bounce", "Email Verification", "Sender Reputation", "Email Deliverability"], kw: "bounce rate, email bounce rate, hard bounce vs soft bounce" },

{ term: "Cold Email", seoTitle: "What Is Cold Email? Meaning, Rules and Best Practice", meta: "Cold email is a first message to someone who has not heard from you. Learn how it works, the rules that apply and how to avoid spam complaints.",
short: "Cold email is an unsolicited first email sent to a person who has had no earlier contact with the sender, usually to start a business conversation.",
body: `A cold email introduces you to someone who did not ask to hear from you. Done well, it is short, relevant and respectful. Done badly, it is spam. The difference lies in who you send to, what you say and how you handle replies and opt-outs.

## How it works
You identify a group that fits your offer, write a brief message explaining why you are contacting them and what you propose, and send it in small batches from a warmed-up domain. Replies are handled by a person. A short [follow-up](/glossary/follow-up-email) often brings more answers, and each message includes an easy [opt-out](/glossary/opt-out).

## Common mistakes
- Mailing a purchased list at full volume. Start small and watch the [bounce rate](/glossary/bounce-rate).
- Long, vague messages. Say who you are, why them, and one clear ask.
- Hiding who you are or tricking people into opening. See the ${FTC}.
- Using your main company domain, which puts ordinary email at risk.

## Rules
Rules differ by country. In the United States, CAN-SPAM covers commercial email including B2B. In Europe and the UK, extra privacy and electronic marketing rules apply. This is general information, not legal advice. For setup, see [email deliverability](/glossary/email-deliverability), [warm-up](/glossary/warm-up-email) and [DMARC](/glossary/dmarc). Related: [email sequence](/glossary/email-sequence) and [outbound sales](/glossary/outbound-sales).`,
why: "Cold email is a low-cost way to reach new buyers, but it carries legal and reputation risk. Good targeting, clean data and honest wording keep it effective.",
example: "A seller of booking software writes three sentences to restaurant owners in one city, mentions a specific problem, offers a short call and includes an unsubscribe link before sending to fifty addresses.",
related: ["Email Sequence", "Follow-Up Email", "CAN-SPAM Act", "Email Deliverability"], kw: "cold email, cold emailing, cold email rules" },

{ term: "Contact Data Enrichment", seoTitle: "What Is Contact Data Enrichment? Meaning and Process", meta: "Contact data enrichment adds missing details to records, such as roles, emails or company size. Learn how it works, benefits and quality risks.",
short: "Contact data enrichment is the process of adding missing or updated details to existing contact records, such as job title, work email, phone number or company size.",
body: `Most contact lists start with gaps. You may have a name and a company but no email, or an email but no role. Enrichment fills those gaps from other sources so each record is more useful and easier to segment.

## How it works
A tool or team takes your records, matches them against other data sources using fields such as company domain or name, and returns new values. Typical additions are job titles, emails, phone numbers, industry, size and location. The best processes check each new value, for example by running [email verification](/glossary/email-verification), and keep a note of where it came from.

## Common mistakes
- Matching on weak keys. Two people with the same name at different companies can be mixed up.
- Overwriting good data with worse data. Set rules for which source wins.
- Trusting unverified results.
- Skipping the legal check. Using enriched personal data needs a lawful basis. This is general information, not legal advice.

## Methods
Enrichment can use one source, a [waterfall](/glossary/waterfall-enrichment) of several, or a [data append](/glossary/data-append) from a provider. BeigeLeads describes on its [data sources](/data-sources) page how it appends and enriches records, finds missing owners and emails, and checks them. Enrichment slows [data decay](/glossary/data-decay) but does not stop it, so refresh records regularly.`,
why: "Enrichment makes records usable for segmenting and personalising, but it is only as good as its sources and checks.",
example: "A team has a list of company names and websites. It enriches each record with an industry and a work email, verifies the emails and flags records where no email could be found.",
related: ["Waterfall Enrichment", "Data Append", "Email Verification", "Data Decay"], kw: "contact data enrichment, data enrichment, b2b enrichment" },

{ term: "Data Append", seoTitle: "What Is a Data Append? Meaning and How It Works", meta: "A data append adds new fields, such as emails or phone numbers, to records you already hold by matching them to another database.",
short: "A data append is a service or process that adds new fields to records you already have, such as email addresses or phone numbers, by matching them to another database.",
body: `With an append, you send a provider the records you hold, for example company names and websites. The provider matches them against its own data and returns your file with extra columns filled in. It is a common way to turn partial records into complete ones.

## How it works
Matching uses a shared key, such as a company domain, an address or a name plus location. Strong keys give reliable matches, weak ones create errors. The provider returns the new fields and often a match confidence. You should check a sample before loading the whole file into your [CRM](/glossary/crm).

## Common mistakes
- Appending without cleaning your own data first. Bad input produces bad matches.
- Not checking appended emails. Run [email verification](/glossary/email-verification).
- Forgetting the rules. You still need a lawful basis to use appended personal data.
- Skipping a sample test.

## Compared with enrichment
A data append is one method of [contact data enrichment](/glossary/contact-data-enrichment). [Waterfall enrichment](/glossary/waterfall-enrichment) tries several sources. Appends work best when your starting records have a reliable company website or address. Keep a copy of the original file and record the source and date for every new field so you can respond to questions later. BeigeLeads explains its sourcing on the [data sources](/data-sources) page.`,
why: "An append saves hours of research by filling gaps in bulk, but results depend on how well records are matched and checked.",
example: "A recruiter has two thousand company websites. A provider returns an industry and a general contact email for most of them. She verifies the emails and sets the rest aside for manual research.",
related: ["Contact Data Enrichment", "Waterfall Enrichment", "Email Verification", "CRM Data Import"], kw: "data append, email append, data appending" },

{ term: "Data Deduplication", seoTitle: "What Is Data Deduplication? Meaning and Methods", meta: "Data deduplication finds and merges duplicate records so each person or company appears once. Learn matching rules, risks and best practice.",
short: "Data deduplication is the process of finding records that describe the same person or company and merging or removing them so each appears only once.",
body: `Duplicates enter databases through repeated imports, manual entry and merged lists. They cause practical problems: the same person is emailed twice, activity history is split, and reports overcount contacts.

## How it works
A deduplication process compares records using match rules. Exact rules use a unique field, such as a work email or a company domain. Fuzzy rules compare names and addresses that look similar but are spelled differently. Matches are either merged automatically or listed for review. When merging, you decide which values to keep, usually the most recent or the most complete.

## Common mistakes
- Matching on name alone. Two people can share a name.
- Deleting instead of merging, which loses history.
- Running it once. New imports bring new duplicates.
- Ignoring the [suppression list](/glossary/suppression-list). A merged record must keep its opt-out status.

## Where to apply it
Deduplicate before importing a file into your [CRM](/glossary/crm), after merging lists, and on a regular schedule. It belongs in a wider cleaning routine with [email verification](/glossary/email-verification). BeigeLeads removes duplicates as part of preparing its databases; see the [verification page](/verification). Related terms are [unique records](/glossary/unique-records) and [contact database](/glossary/contact-database).`,
why: "Fewer duplicates mean fewer repeated emails, cleaner reports and a more accurate picture of who you have contacted.",
example: "A team merges two spreadsheets and finds three hundred people listed twice. It matches on work email, keeps the record with the newest data and checks the merged opt-out status before sending.",
related: ["Unique Records", "Contact Database", "CRM Data Import", "Suppression List"], kw: "data deduplication, remove duplicates, dedupe contacts" },

{ term: "DMARC", seoTitle: "What Is DMARC? Email Authentication Explained", meta: "DMARC tells receiving servers what to do with email that fails SPF and DKIM checks, and sends you reports. Learn how it works and how to set it up.",
short: "DMARC is an email authentication standard that lets a domain owner publish a policy telling receiving servers how to treat messages that fail SPF or DKIM checks, and to send reports.",
body: `DMARC stands for Domain-based Message Authentication, Reporting and Conformance. It builds on two earlier checks. [SPF](/glossary/spf-record) says which servers may send for your domain. DKIM adds a signature that proves a message was not changed. DMARC adds the policy and the reporting.

## How it works
You publish a DMARC record in your domain's DNS. The record states a policy: none (monitor only), quarantine (treat failures with suspicion) or reject (refuse failures). It also names an address that should receive reports. The receiving server checks whether the visible "From" domain aligns with the domain that passed SPF or DKIM, then applies your policy.

## Common mistakes
- Jumping straight to reject. Start with none, read the reports, fix legitimate senders, then tighten.
- Forgetting third-party senders such as a newsletter tool, so their mail fails.
- Never reading the reports.
- Assuming DMARC alone guarantees inbox placement. It does not.

## Why senders need it
Large mailbox providers now expect authentication from bulk senders. See the ${GOOGLE_SRC} and the standard in [RFC 7489](https://datatracker.ietf.org/doc/html/rfc7489). Proper setup supports [email deliverability](/glossary/email-deliverability) and [sender reputation](/glossary/sender-reputation), and helps stop others forging your domain. Pair it with [warm-up](/glossary/warm-up-email) when you start sending.`,
why: "DMARC protects your domain from being forged and shows mailbox providers that your mail is legitimate. Without it, cold and bulk email is more likely to be filtered.",
example: "A company publishes a DMARC record with a monitor-only policy, reads the weekly reports, finds its survey tool was not authorised, fixes it and then moves the policy to quarantine.",
related: ["SPF Record", "Email Deliverability", "Sender Reputation", "Warm-Up (Email)"], kw: "dmarc, what is dmarc, dmarc record" },

{ term: "Email Deliverability", seoTitle: "What Is Email Deliverability? How to Reach the Inbox", meta: "Email deliverability is your ability to land messages in the inbox rather than spam. Learn what affects it and how to improve it.",
short: "Email deliverability is the ability of your emails to reach the recipient's inbox, rather than being blocked, rejected or sent to the spam folder.",
body: `Sending an email and delivering it are different things. A message can be accepted by a server and still land in spam. Deliverability describes how often your mail reaches the place where a person will see it.

## How it works
Mailbox providers decide using several signals. They check authentication (SPF, DKIM and [DMARC](/glossary/dmarc)), your [sender reputation](/glossary/sender-reputation), the quality of your list, how recipients react, and the content of the message. A good result needs all of these to line up.

## Common mistakes
- Skipping authentication and sending from a new domain at high volume.
- Mailing an unchecked list. See [email verification](/glossary/email-verification).
- Ignoring complaints and bounces. Watch your [bounce rate](/glossary/bounce-rate).
- Using spammy wording or hiding the unsubscribe link.
- Measuring by sends instead of inbox placement.

## Improving it
Authenticate your domain, [warm it up](/glossary/warm-up-email) slowly, send to verified and relevant people, keep messages short and plain, and honour opt-outs quickly. The ${GOOGLE_SRC} sets out current expectations for senders. For outreach, keep volume modest and separate cold sending from ordinary company email. Related reading: [cold email](/glossary/cold-email) and [email marketing](/glossary/email-marketing).`,
why: "Good copy and a good list achieve nothing if the message lands in spam. Deliverability is the base every email result sits on.",
example: "A sender sees opens fall. She checks authentication, finds a missing DMARC record, fixes it, verifies her list and reduces volume for two weeks. Replies return as inbox placement improves.",
related: ["Sender Reputation", "DMARC", "Warm-Up (Email)", "Bounce Rate"], kw: "email deliverability, improve deliverability, inbox placement" },

{ term: "Email Verification", seoTitle: "What Is Email Verification? Methods and Limits", meta: "Email verification checks whether an address is likely to receive mail before you send. Learn the checks, their limits and how it cuts bounces.",
short: "Email verification is the process of checking whether an email address is correctly formatted, belongs to a working domain and is likely to accept mail, before you send to it.",
body: `Verification is a series of checks that estimate whether a message to an address will be delivered. It reduces bounces and protects your [sender reputation](/glossary/sender-reputation), but it cannot give a guarantee.

## How it works
A typical process runs several steps. First a syntax check confirms the address is correctly formed. Then a domain check looks up the [MX record](/glossary/mx-record) to confirm the domain can receive mail. Finally an [SMTP](/glossary/smtp) check asks the receiving server whether it would accept the address, without sending a message. The result is labelled valid, invalid, risky or unknown.

## Common mistakes
- Treating "valid" as a promise. Some servers accept everything, such as a [catch-all domain](/glossary/catch-all-domain), and some hide the answer.
- Verifying once and forgetting. People change jobs, so re-check on a schedule. See [data decay](/glossary/data-decay).
- Ignoring "risky" results and mailing them at full volume.
- Using a tool that sends real messages to test addresses.

## At BeigeLeads
BeigeLeads checks emails with SMTP checks, refreshes its databases every 90 days, and states a replacement policy if bounces exceed 5 in 100 on a delivered list. Read how the process works on the [verification page](/verification), and see the technical standard in ${"[RFC 5321](https://datatracker.ietf.org/doc/html/rfc5321)"}. Related: [bounce rate](/glossary/bounce-rate) and [non-deliverable email](/glossary/non-deliverable-email).`,
why: "Verification is the cheapest way to avoid bounces. It keeps your sending reputation intact and lets you spend effort on addresses that can actually be reached.",
example: "A team verifies a new file and finds some addresses invalid and some risky. It removes the invalid ones, sends a small test to the risky group and keeps only those that deliver cleanly.",
related: ["SMTP", "MX Record", "Catch-All Domain", "Bounce Rate"], kw: "email verification, verify email address, email validation" },
];
