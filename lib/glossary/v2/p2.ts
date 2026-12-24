import type { V2 } from "./types";
import { FTC, GOOGLE_SRC } from "./types";

export const p2: V2[] = [
{ term: "Sender Reputation", seoTitle: "What Is Sender Reputation? How It Works and Tips", meta: "Sender reputation is how mailbox providers score your domain and IP for trust. Learn what affects it, how to protect it and how to recover.",
short: "Sender reputation is the trust score mailbox providers assign to a sending domain or IP address, based on past behaviour such as bounces, complaints and engagement.",
body: `Every provider that receives your email, such as Gmail or Outlook, keeps its own view of how safe your messages have been. A good reputation sends mail to the inbox. A poor one sends it to spam or blocks it. You cannot see the score directly, but you can see its effects in delivery and placement.

## How it works
Providers watch signals: how many addresses do not exist, how many recipients mark mail as spam, whether people open, reply or delete without reading, and whether your domain is authenticated with SPF, DKIM and [DMARC](/glossary/dmarc). Reputation is built over time and tied to the domain and the sending address, so a new domain starts with little history.

## Common mistakes
- Sending a large volume from a new domain. [Warm-up](/glossary/warm-up-email) means increasing slowly.
- Mailing unverified lists. High bounces signal careless sending. See [bounce rate](/glossary/bounce-rate) and [email verification](/glossary/email-verification).
- Ignoring complaints. Honour opt-outs fast and keep a [suppression list](/glossary/suppression-list).
- Using your main company domain for cold outreach, which puts everyday email at risk.

## Protecting it
Follow the ${GOOGLE_SRC}, keep spam complaints low, send relevant messages and stop sending to addresses that bounce. If reputation drops, reduce volume, clean the list and send only to engaged people until placement improves. Good habits support [email deliverability](/glossary/email-deliverability) overall.`,
why: "Reputation decides whether anyone sees your emails. It takes weeks to build and can be damaged in one careless send, so protecting it is cheaper than repairing it.",
example: "A team notices replies dropping. It checks its bounce rate, finds an unverified batch caused many failures, pauses outreach, cleans the list and restarts at low volume over several weeks.",
related: ["Email Deliverability", "Bounce Rate", "Warm-Up (Email)", "DMARC"], kw: "sender reputation, email sender reputation, domain reputation" },

{ term: "Catch-All Domain", seoTitle: "What Is a Catch-All Domain? Email Verification Risk", meta: "A catch-all domain accepts mail for any address, so a check cannot confirm a person exists. Learn how it affects verification and bounce risk.",
short: "A catch-all domain is configured to accept email sent to any address at that domain, even if no such mailbox exists, which makes individual addresses hard to confirm.",
body: `Most mail servers reject mail for a mailbox that does not exist. A catch-all server does the opposite: it says yes to everything and sorts the mail later, or discards it. This makes a normal [SMTP](/glossary/smtp) check unreliable, because the server accepts the test address whether or not a person uses it.

## How it works
When a verification tool asks the server about an address, a catch-all domain answers that it accepts it. The tool cannot tell a real mailbox from a made-up one, so it labels the result "accept-all" or "unknown". Some such addresses are fine and some will bounce after delivery, or reach a shared inbox no one reads.

## Common mistakes
- Treating every catch-all address as valid. The risk is real even if the server accepted it.
- Throwing them all away. Many small businesses use catch-all setups, so a blanket removal loses good contacts.
- Sending to them at full volume. Test a small group first and watch the [bounce rate](/glossary/bounce-rate).
- Assuming one result applies forever. Settings change, so recheck over time.

## Handling them
Separate catch-all addresses into their own segment. Send smaller batches, prefer addresses found on the company's own site, and stop sending when you see bounces. Our page on [email verification](/verification) explains how checks work and their limits, and the related concepts of the [spam trap](/glossary/spam-trap) and [non-deliverable email](/glossary/non-deliverable-email) show why caution pays.`,
why: "Catch-all domains hide the true status of an address. Handling them separately protects your sending reputation without discarding contacts that may be valid.",
example: "A verified list returns a few addresses marked accept-all. The sender puts them in a small test batch, sees two bounces, and removes those two while keeping the rest for later sends.",
related: ["SMTP", "Email Verification", "Bounce Rate", "Spam Trap"], kw: "catch-all domain, accept-all email, catch all email verification" },

{ term: "Spam Trap", seoTitle: "What Is a Spam Trap? Types, Risks and Prevention", meta: "A spam trap is an address used to catch senders with poor list practices. Learn the types, how they hurt reputation and how to avoid them.",
short: "A spam trap is an email address set up or repurposed by mailbox providers and anti-spam groups to identify senders who mail people without permission or with unclean lists.",
body: `A spam trap looks like a normal address but belongs to no real reader. Because nobody signed up, any mail it receives suggests the sender did not collect addresses properly or never cleaned the list.

## How it works
There are two common kinds. A pristine trap is an address that was never used by a person and was published somewhere a scraper could find it. A recycled trap is an old address that a provider closed, left unused for a long time and then turned into a trap. When you send to either, the provider may mark your domain, block mail or list you on a blocklist.

## Common mistakes
- Buying or scraping lists with unknown sources. Unknown origin is the main way pristine traps get into a list.
- Mailing very old addresses. Recycled traps are in lists that were never cleaned.
- Assuming verification finds them. A verification tool cannot reliably tell a trap from a real mailbox.
- Ignoring sudden deliverability drops, which can be the first sign.

## Reducing the risk
Collect addresses with clear permission, remove addresses that have not engaged for a long time, and use sources you can explain. Check [bounce rate](/glossary/bounce-rate) after each send. A transparent source matters: BeigeLeads describes where its data comes from on the [data sources](/data-sources) page. Protecting [sender reputation](/glossary/sender-reputation) means never sending to lists you cannot account for. See also [email list](/glossary/email-list) hygiene.`,
why: "Hitting spam traps can lead to blocks and long recovery. Prevention is simple in principle: know your sources and keep lists current.",
example: "After buying an old list, a sender mails it all at once and finds its messages blocked. It later learns the file held many outdated addresses and rebuilds its list from sources it can explain.",
related: ["Sender Reputation", "Bounce Rate", "Email List", "Email Deliverability"], kw: "spam trap, spam trap email, recycled spam trap" },

{ term: "Waterfall Enrichment", seoTitle: "What Is Waterfall Enrichment? Meaning and Process", meta: "Waterfall enrichment checks several data sources in order until a missing field is found. Learn how it works, its benefits and where it can mislead.",
short: "Waterfall enrichment is a method of filling missing contact fields by querying several data sources one after another and stopping at the first reliable answer.",
body: `No single data source has every email address or phone number. Waterfall enrichment solves this by ranking sources. The first is asked for a missing value. If it has nothing, the next is asked, and so on, until a result arrives or the list of sources ends.

## How it works
You decide an order, often cheapest or most accurate first. For each record, the system requests the missing field from source one. A found value is then checked, for example by running [email verification](/glossary/email-verification), and the process stops. If the value fails the check or the source has nothing, the system tries source two. The final record notes which source supplied each value.

## Common mistakes
- Trusting the first answer without checking. A returned email is a candidate, not a fact.
- No stop rule. Querying every source for every record wastes time and money.
- Mixing sources with different rules about personal data. Make sure each source is lawful for your use.
- Not recording the source, which makes later corrections and requests impossible to handle.

## How it relates
Waterfall enrichment is one way of doing [contact data enrichment](/glossary/contact-data-enrichment), and it resembles a [data append](/glossary/data-append) with fallbacks. BeigeLeads lists that carry emails found by published sources, pattern inference or waterfall steps are checked with SMTP checks, as described on the [data sources](/data-sources) page.`,
why: "A waterfall raises the share of records with a usable value without relying on one vendor. The cost is complexity, so rules and checks matter.",
example: "A team needs work emails for forty companies. Source one finds twenty-six. Source two finds nine more. The remaining five stay blank and are researched by hand.",
related: ["Contact Data Enrichment", "Data Append", "Email Verification", "Data Decay"], kw: "waterfall enrichment, data waterfall, contact enrichment waterfall" },

{ term: "Data Decay", seoTitle: "What Is Data Decay? Why Contact Data Goes Stale", meta: "Data decay is the gradual loss of accuracy as people change jobs and companies change details. Learn the causes, effects and how to slow it down.",
short: "Data decay is the gradual loss of accuracy in stored records as people change jobs, companies move or close, and contact details change.",
body: `A contact record is correct on the day it is checked and starts ageing immediately. People leave roles, email systems are replaced, companies merge or shut down, and phone numbers change. The longer a record sits unchecked, the greater the chance something in it is wrong.

## How it works
Decay is not even. Fast-moving fields such as job titles and work emails go stale sooner than a company's founding year or its address. Records for small businesses may change differently from those at large firms. The effect shows up as bounces, wrong names in greetings and calls that reach the wrong person.

## Common mistakes
- Assuming a bought file stays good. Check the date it was last verified before using it.
- Cleaning once and forgetting. Accuracy needs a regular cycle.
- Judging only by bounces. An address can accept mail while the person has left.
- Ignoring signals such as returned mail or an out-of-office note that names a replacement.

## Slowing it down
Re-verify on a schedule, remove addresses that fail, update records from replies and apply [data deduplication](/glossary/data-deduplication). Tell buyers how fresh the data is. BeigeLeads states that it refreshes its databases every 90 days and publishes a replacement policy for bounces on the [verification](/verification) page. Related concepts include [email verification](/glossary/email-verification) and [bounce rate](/glossary/bounce-rate).`,
why: "Decay quietly turns a good list into a risky one. Knowing it exists is why freshness and re-checking belong in every buying decision.",
example: "A list verified a year ago is sent to full volume. Many messages fail because contacts changed employers. A fresh check on a small sample would have shown the problem first.",
related: ["Email Verification", "Bounce Rate", "Data Deduplication", "Contact Database"], kw: "data decay, contact data decay, b2b data decay" },

{ term: "Decision Maker", seoTitle: "Who Is a Decision Maker? Meaning in B2B Sales", meta: "A decision maker has the authority to approve a purchase. Learn how to find them, how they differ from influencers and common outreach mistakes.",
short: "A decision maker is the person with authority to approve or reject a purchase, such as an owner, a department head or an executive with budget responsibility.",
body: `In B2B selling, the person who uses a product is often not the person who buys it. The decision maker signs off on the cost and the choice. In a small business this is usually the owner. In a larger company, it may be a department head, a director or a committee.

## How it works
Researchers identify the right person by job title, department and company size. A small firm points to the owner or manager. A larger one needs a role linked to the problem you solve, for example operations for logistics tools. Many purchases also involve influencers and users who shape the decision without final authority, so reaching more than one person can help.

## Common mistakes
- Assuming the top title is always right. A chief executive at a large company rarely handles small tools.
- Writing to the wrong department. Match the role to the problem.
- Ignoring influencers. A user who likes your product can become your champion.
- Using out-of-date titles. People change roles. See [data decay](/glossary/data-decay).

## Finding them
Use [job title targeting](/glossary/job-title-targeting) and [firmographic data](/glossary/firmographic-data) to shortlist roles, then check the company website for the real person. For small local businesses, the owner is often the decision maker, and a [business email list](/glossary/business-email-list) built around owners can save research time. Link your search to your [ideal customer profile](/glossary/ideal-customer-profile-icp).`,
why: "Messages to people without buying authority rarely turn into deals. Finding the right role first saves effort and shortens the sales cycle.",
example: "A seller of cleaning software finds that dental clinics are owned by the dentist, so it writes to the owner directly, while for a hospital group it writes to the facilities manager.",
related: ["Job Title Targeting", "Ideal Customer Profile (ICP)", "Prospecting", "Outbound Sales"], kw: "decision maker, b2b decision maker, how to find decision makers" },

{ term: "Outbound Sales", seoTitle: "What Is Outbound Sales? Meaning, Methods, Examples", meta: "Outbound sales means a seller starts contact with prospects, by email, phone or social. Learn how it works, its channels and common mistakes.",
short: "Outbound sales is an approach where the seller starts the conversation with prospects, using channels such as cold email, phone calls and social messages.",
body: `In outbound, you choose who to approach rather than waiting for people to find you. This is the opposite of inbound, where buyers contact you after seeing content or ads. Outbound suits businesses that know exactly who their customer is and can describe the value quickly.

## How it works
A team defines its [ideal customer profile](/glossary/ideal-customer-profile-icp), builds a target list, researches each segment, then contacts people through an [email sequence](/glossary/email-sequence) and other channels. Replies are handled by a seller, qualified and moved into the [sales pipeline](/glossary/sales-pipeline). Results are reviewed weekly and the message changed based on what gets answers.

## Common mistakes
- Starting without a list that fits. Weak targeting wastes the best message.
- Sending the same email to everyone. Segment by role and industry.
- Ignoring the rules. Commercial email and calls are regulated. See the ${FTC}. This is general information, not legal advice.
- Giving up after one email. A short [follow-up](/glossary/follow-up-email) often brings more replies.

## Channels and tools
Email is the cheapest to test, calls are fast but need skill, and social messages suit roles active online. A tested [cold email](/glossary/cold-email) process, clean data and a clear offer matter most. A starting list can come from a [business email list](/glossary/business-email-list); BeigeLeads sells such lists as one-time purchases.`,
why: "Outbound lets you create demand instead of waiting for it, but only works when the list, the offer and the sending practice are all sound.",
example: "A small agency lists plumbers in one county, writes a short offer about booking software, sends to a test batch, reviews replies after a week and adjusts the wording before sending the rest.",
related: ["Cold Email", "Prospecting", "Email Sequence", "Sales Pipeline"], kw: "outbound sales, outbound prospecting, outbound vs inbound" },

{ term: "CRM", seoTitle: "What Is a CRM? Customer Relationship Management", meta: "A CRM stores contacts, companies and sales activity in one place. Learn what it does, what data it needs and the mistakes that make it useless.",
short: "A CRM, or customer relationship management system, is software that stores contacts, companies, conversations and deals so a team can track every relationship in one place.",
body: `A CRM is the working record of who you talk to and what happened. Each person is linked to a company, emails and calls are logged, and each opportunity sits at a stage in the [sales pipeline](/glossary/sales-pipeline). It replaces scattered spreadsheets and memory.

## How it works
Data enters from forms, manual entry, email logging and imports. See [CRM data import](/glossary/crm-data-import). Fields hold information such as role, source and status. Reports and reminders help sellers decide who to contact next. Many CRMs connect to email and calendar tools and can trigger tasks automatically.

## Common mistakes
- Importing messy data. Duplicates and wrong fields make the system untrustworthy.
- Too many custom fields. People stop filling them in.
- No data owner. Without one person responsible, quality drops.
- Treating it as a filing cabinet. A CRM only helps if people use it daily.

## Data and compliance
Store the source and opt-out status of each contact so you can respond to requests. Remove or update records regularly. Purchased lists should be cleaned, checked and deduplicated before import. BeigeLeads delivers files as CSV, Excel or TXT, which most CRMs import directly; the [help centre](/help-center) explains how to access purchased files. Related: [contact database](/glossary/contact-database).`,
why: "A CRM turns scattered contacts into a repeatable process. It only works as well as the data you put in and the habits of the people using it.",
example: "A two-person agency imports its prospect list, tags each contact by source, logs every reply and sets a reminder to follow up with anyone who has not answered after one week.",
related: ["Contact Database", "CRM Data Import", "Sales Pipeline", "Data Deduplication"], kw: "crm, what is crm, customer relationship management" },

{ term: "Sales Pipeline", seoTitle: "What Is a Sales Pipeline? Stages and Examples", meta: "A sales pipeline shows every deal by stage, from first contact to won or lost. Learn the usual stages, how to measure it and common mistakes.",
short: "A sales pipeline is a visual or structured view of all open deals, grouped by stage from first contact through to closing, so a team can see what to do next.",
body: `The pipeline answers a simple question: where is each deal right now? Every opportunity sits at a stage, and moving it forward is the seller's job. A clear pipeline also shows where deals stall.

## How it works
Teams define stages that match how they sell. A common set is new lead, contacted, qualified, proposal, negotiation, won and lost. Each stage has an exit rule, such as "budget confirmed". The [CRM](/glossary/crm) records stage changes and dates, so you can see how long deals stay in each stage.

## Common mistakes
- Vague stages. If "interested" means different things to different sellers, reports mislead.
- Never closing out dead deals. Old items inflate the picture.
- Counting every lead as pipeline. Use [qualified leads](/glossary/qualified-lead) so numbers mean something.
- Ignoring early stages. A thin top of the pipeline leads to empty months later.

## Measures to watch
Useful measures include the number of deals per stage, the time spent in each stage, how many move to the next stage and the value of deals expected to close. These are [key performance indicators](/glossary/key-performance-indicator-kpi) you can compare week to week. Good [lead generation](/glossary/lead-generation) keeps the pipeline full, and good [lead scoring](/glossary/lead-scoring) helps decide where to spend time.`,
why: "Without a pipeline, sales runs on memory. With one, you can forecast, spot weak stages and see whether you have enough opportunities to meet goals.",
example: "A seller sees many deals waiting at the proposal stage. She reviews them, finds the quote is slow to send, and adds a same-day proposal template that moves more deals forward.",
related: ["CRM", "Qualified Lead", "Lead Generation", "Key Performance Indicator (KPI)"], kw: "sales pipeline, sales pipeline stages, pipeline management" },

{ term: "CRM Data Import", seoTitle: "What Is CRM Data Import? Steps and Best Practice", meta: "CRM data import loads contacts from a file into your CRM. Learn the steps, how to map fields and avoid duplicates and damaged data.",
short: "CRM data import is the process of loading contacts, companies or deals from a file, such as CSV, into a customer relationship management system.",
body: `Importing moves records from a spreadsheet or purchased file into your CRM. Done well, it saves hours. Done badly, it fills the system with duplicates, broken fields and contacts you may not be allowed to message.

## How it works
Prepare the file first. Check column headers, remove empty rows and confirm the encoding so names with accents display correctly. Then map each column to a CRM field, choose how duplicates are handled and run a small test import. Review the results before importing the full file.

## Common mistakes
- Skipping the test. Import ten rows first and check every field.
- Mapping to the wrong fields. Phone numbers in a text field or states in a country field cause trouble later.
- Importing without [data deduplication](/glossary/data-deduplication). Existing records get duplicated.
- Forgetting the [suppression list](/glossary/suppression-list). People who opted out can be added back by mistake.
- Losing the source. Store where each file came from.

## Before you import
Clean and verify emails, standardise names and phone formats, and add a source and date column. A file in CSV, Excel or TXT format is accepted by most systems; BeigeLeads lists use these formats. If you buy a list, see how to access it in the [help centre](/help-center), and keep a copy of the original file in case you need to restore. Related: [CRM](/glossary/crm) and [contact database](/glossary/contact-database).`,
why: "A careful import protects data quality from day one. Cleaning errors after thousands of records are loaded takes far longer than preparing the file.",
example: "Before importing a purchased list, a team removes blank rows, maps columns, adds a source field, runs a ten-row test, and only then loads the file with duplicate matching on email address.",
related: ["CRM", "Data Deduplication", "Suppression List", "Contact Database"], kw: "crm data import, import contacts csv crm, import list into crm" },

{ term: "Data Segmentation", seoTitle: "What Is Data Segmentation? Meaning and Examples", meta: "Data segmentation splits a list or customer base into groups with shared traits. Learn common ways to segment and how it improves messages.",
short: "Data segmentation is dividing a list or customer base into smaller groups that share traits, such as industry, location, role or behaviour, so each group can get a fitting message.",
body: `A broad list rarely responds well to one message. Segmentation breaks it into groups where the same wording makes sense. The groups can be based on who people are, where they are or what they do.

## How it works
Common bases are [firmographic data](/glossary/firmographic-data) for companies, [demographic data](/glossary/demographic-data) for people, location, [job title](/glossary/job-title-targeting), and behaviour such as past purchases or replies. You choose one or two attributes, create a segment in your tool, and write a message for it. Small segments let you adjust faster.

## Common mistakes
- Too many segments. If you cannot write something different for each, merge them.
- Segmenting on poor data. Wrong fields place people in wrong groups.
- Never testing. Compare segment results to learn which groups respond.
- Forgetting overlap. A person can fall in two segments, so set a rule to avoid double emails.

## Practical use
Start with the simplest useful split, for example industry and country, and check results after one send. Combine segments with [email personalization](/glossary/email-personalization). Related approaches are [industry segmentation](/glossary/industry-segmentation) and [geographic targeting](/glossary/geographic-targeting). When you buy data, choose a provider whose fields support the segments you need; BeigeLeads lists are organised by industry and place on the [lists page](/lists).`,
why: "Relevant messages get better responses and fewer complaints. Segmenting lets a small team be specific without writing hundreds of individual emails.",
example: "A recruiter splits a list into software firms and accounting firms, writes one short email about developer hires and another about finance roles, and compares the reply rate for each.",
related: ["Industry Segmentation", "Geographic Targeting", "Firmographic Data", "Email Personalization"], kw: "data segmentation, list segmentation, customer segmentation" },

{ term: "Industry Segmentation", seoTitle: "What Is Industry Segmentation? Meaning and Examples", meta: "Industry segmentation groups companies by sector so you can tailor messages. Learn how NAICS codes help and what mistakes to avoid.",
short: "Industry segmentation is grouping companies by the sector they operate in, such as dentistry, logistics or restaurants, so messages can reflect each sector's needs.",
body: `Companies in the same industry share problems, vocabulary and regulations. A message that names those problems feels informed. A general one does not. Industry is usually the first and most useful cut for business lists.

## How it works
Each company is assigned a category, often from a standard such as NAICS, the system used by statistical agencies in North America. You then pick the categories that match your market and write messages around their specific challenges. Narrow groups, for example "independent dental practices", work better than wide ones, for example "healthcare".

## Common mistakes
- Using categories that are too broad. Narrow them until the same message applies to everyone.
- Trusting labels blindly. Companies are sometimes mis-tagged, so check a sample.
- Mixing very different businesses under one name. A hotel and a hostel have different buyers.
- Ignoring size. A small local business and a national chain in the same industry need different approaches.

## Standards and sources
See the [NAICS code](/glossary/naics-code) entry and the [Census Bureau's NAICS page](https://www.census.gov/naics/). Combine industry with location using [geographic targeting](/glossary/geographic-targeting) and with [firmographic data](/glossary/firmographic-data) for size. BeigeLeads organises ready-made lists by industry on the [lists page](/lists), and you can ask for a [custom list](/custom-list) if your niche is missing.`,
why: "Industry-specific wording shows you understand the buyer's work. It is often the simplest way to lift relevance without any advanced tools.",
example: "A software seller writes one email for dental practices about appointment reminders and another for restaurants about table bookings, then measures which industry replies more.",
related: ["Data Segmentation", "NAICS Code", "Geographic Targeting", "Firmographic Data"], kw: "industry segmentation, segment by industry, naics segmentation" },

{ term: "Marketing Automation", seoTitle: "What Is Marketing Automation? Meaning and Examples", meta: "Marketing automation uses software to run repeated tasks such as emails and lead scoring. See how it works, its limits and common mistakes.",
short: "Marketing automation is software that runs repeated marketing tasks, such as sending emails on a schedule or after an action, scoring leads and updating records.",
body: `Automation takes tasks a person would repeat and runs them from rules. When a person signs up, an email is sent. When they click a certain link, they are tagged. When they reach a score, a seller is notified. The aim is consistency and speed, not replacing judgement.

## How it works
You define triggers, such as a form submission, and actions, such as sending a [trigger email](/glossary/trigger-email) or adding a tag. Conditions decide who follows which path. The tool logs everything so you can see what each person received. It often connects to a [CRM](/glossary/crm).

## Common mistakes
- Automating a weak message. Automation scales whatever you build, good or bad.
- Too many flows. Complex paths are hard to fix. Start small.
- No review. Check each flow regularly, because offers and links change.
- Ignoring consent. Automated emails still need a lawful basis and an opt-out. See the ${FTC}.

## Where it fits
Typical uses are [drip campaigns](/glossary/drip-campaign), [lead nurturing](/glossary/lead-nurturing) and [lead scoring](/glossary/lead-scoring). Automation suits people who already know you. Cold outreach needs more care, because replies should be handled by a person, and a poorly set flow can harm [sender reputation](/glossary/sender-reputation).`,
why: "Automation saves time and keeps follow-up consistent, but it can also repeat mistakes at scale. Good data and a clear plan come first.",
example: "A new subscriber receives a welcome email at once, a guide two days later and a short question after a week. If they click the pricing page, a seller gets a notification.",
related: ["Drip Campaign", "Lead Nurturing", "Trigger Email", "CRM"], kw: "marketing automation, email automation, automated marketing" },

{ term: "Drip Campaign", seoTitle: "What Is a Drip Campaign? Meaning and Examples", meta: "A drip campaign sends a planned series of emails over time, often after a sign-up. Learn how to build one, space it and measure results.",
short: "A drip campaign is a series of pre-written messages sent automatically at set intervals or after specific actions, to guide someone gradually towards a goal.",
body: `The name comes from a slow, steady feed rather than a flood. Each email gives a small piece of value and moves the reader a step along, for example from sign-up to first purchase. It suits situations where people need time or information before acting.

## How it works
You choose a starting event, such as a download, then plan three to six messages with clear gaps. Each message has one job: welcome, teach, show proof or invite action. The tool sends them in order and removes people who convert, reply or unsubscribe, so nobody receives mail that no longer applies.

## Common mistakes
- Too many messages too soon. Space them so people can read.
- Same content for everyone. Use [segmentation](/glossary/data-segmentation) to match the sequence to the group.
- No exit rules. Stop sending after the goal is reached.
- Using one for cold contacts without care. That behaves like an [email sequence](/glossary/email-sequence) for [cold email](/glossary/cold-email) and needs consent and opt-out handling. See the ${FTC}.

## Measuring it
Track delivery, [click-through rate](/glossary/click-through-rate), replies and conversions per step, and edit the weakest message first. A drip campaign is a common use of [marketing automation](/glossary/marketing-automation) and supports [lead nurturing](/glossary/lead-nurturing).`,
why: "A planned series keeps people engaged without manual work, and lets you learn which step loses readers.",
example: "A person downloads a checklist. They get the file immediately, a worked example two days later, a short case story after five days and an invitation to talk after nine.",
related: ["Lead Nurturing", "Marketing Automation", "Email Sequence", "Trigger Email"], kw: "drip campaign, email drip campaign, drip marketing" },

{ term: "Lead Nurturing", seoTitle: "What Is Lead Nurturing? Meaning and Strategies", meta: "Lead nurturing is building a relationship with prospects who are not ready to buy yet. Learn tactics, timing and mistakes to avoid.",
short: "Lead nurturing is the ongoing process of staying useful to prospects who are interested but not yet ready to buy, until their timing and needs match your offer.",
body: `Many prospects say "not now". Nurturing keeps your name familiar through helpful content and well-timed contact so you are the obvious choice later. It treats a lead as a relationship, not a one-time attempt.

## How it works
You group leads by interest and stage, then send useful material: a guide, an example, a short update. Replies and clicks tell you who is warming up. [Lead scoring](/glossary/lead-scoring) can flag people who should hear from a seller. Contact stays light, because pressure pushes people away.

## Common mistakes
- Only sending promotions. Share something the reader can use.
- Treating everyone the same. Different stages need different content.
- No hand-off. When a lead looks ready, a seller must follow up fast. See [sales qualified lead](/glossary/sales-qualified-lead).
- Overlooking consent and opt-out, which keep nurturing lawful and welcome.

## Channels
Email is the most common channel, often through [drip campaigns](/glossary/drip-campaign) and [marketing automation](/glossary/marketing-automation). Useful material includes guides, checklists and short case notes. Nurture works best with accurate records in a [CRM](/glossary/crm), so each person receives material for their stage.`,
why: "Most leads are not ready on day one. Steady, relevant contact keeps them warm and lowers the cost of winning them later.",
example: "A buyer asks for a sample but does not purchase. Over two months she receives a short guide to testing a list, an example campaign and one check-in, then replies asking for a quote.",
related: ["Drip Campaign", "Marketing Automation", "Lead Scoring", "Sales Qualified Lead"], kw: "lead nurturing, nurture leads, lead nurturing strategy" },

{ term: "Trigger Email", seoTitle: "What Is a Trigger Email? Meaning and Examples", meta: "A trigger email is sent automatically after a specific action or event, such as a sign-up or purchase. Learn common types and how to build them.",
short: "A trigger email is a message sent automatically when a person takes a specific action or reaches a specific condition, such as signing up, buying or abandoning a form.",
body: `Unlike a scheduled newsletter, a trigger email responds to what someone just did. Because it arrives while the action is fresh, it is usually more relevant and more likely to be read.

## How it works
You choose an event, such as a completed order, and write the message that should follow. The email system watches for the event and sends the email within moments. Transactional messages, like receipts and delivery notices, are triggers that people expect. Marketing triggers, like a reminder after an abandoned form, need clear consent and an opt-out.

## Common mistakes
- Firing at the wrong moment. A message that arrives late feels random.
- Overlapping triggers. A person who acts twice can receive several emails at once.
- Mixing promotion into a receipt. Keep transactional mail clear and useful. See the ${FTC}.
- Not testing. Send test messages before switching a trigger on.

## Common types
Welcome messages, order confirmations, payment received notices, delivery links, reminders and re-engagement notes are typical. Trigger emails are a building block of [marketing automation](/glossary/marketing-automation) and a good fit for a [drip campaign](/glossary/drip-campaign). They also depend on clean data, so check each address with [email verification](/glossary/email-verification).`,
why: "Messages that respond to real actions feel timely and helpful, and they handle routine communication without manual effort.",
example: "After a buyer pays for a list, the system emails a confirmation and the file link within minutes. If the buyer has not opened it, a short reminder follows the next day.",
related: ["Marketing Automation", "Drip Campaign", "Email Marketing", "Email Verification"], kw: "trigger email, triggered emails, event triggered email" },
];
