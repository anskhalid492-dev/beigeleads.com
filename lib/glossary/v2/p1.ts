import type { V2 } from "./types";
import { FTC, GOOGLE_SRC } from "./types";

export const p1: V2[] = [
{ term: "B2B Database", seoTitle: "What Is a B2B Database? Meaning and Uses", meta: "A B2B database holds business and contact records you can filter and export. Learn how it works, what to check before buying and common mistakes.",
short: "A B2B database is an organised collection of company and contact records that can be searched, filtered and exported by industry, place, size and other fields.",
body: `A B2B database stores information about businesses and the people who work in them. Every record follows the same structure, so you can ask a precise question, such as "independent restaurants in one city", and export only the matching rows. The structure is what separates a database from a loose spreadsheet of names.

## How it works
Records are collected from public sources such as company websites, registries and directories, then cleaned, matched and checked. Good providers remove duplicates, standardise fields like state names, and re-check contact details on a schedule. You then filter by fields such as industry, location, employee range or job title and download the result as a file or load it into a [CRM](/glossary/crm).

## Common mistakes
- Buying on record count alone. A large file with stale emails costs more in bounces than a smaller, fresher one.
- Skipping the sample. Always look at a few rows, with sensitive parts masked, before paying.
- Ignoring the licence. Check what you may do with the data and who else gets it.
- Treating the data as consent. Sending still has to follow the rules where you and the recipient are based.

## What to check
Ask where the records came from, how emails are verified, how often the data is refreshed and what happens when addresses bounce. BeigeLeads states its approach on the [data sources](/data-sources) and [verification](/verification) pages, and every list page has a masked sample. Related reading: [B2B data](/glossary/b2b-data) and [data decay](/glossary/data-decay).`,
why: "The way a database is built decides how much of it you can safely use. Knowing the source, the checks and the refresh cycle helps you judge a file before you spend money or sending reputation on it.",
example: "A recruiter compares two sellers. One shows a masked sample, explains its checks and states a refresh cycle. The other shows nothing. The recruiter picks the first, requests the sample, and sends a small test batch before using the full file.",
related: ["B2B Data", "Contact Database", "Data Decay", "Business Email List"], kw: "b2b database, business database, b2b contact database" },

{ term: "Business Email List", seoTitle: "What Is a Business Email List? How to Use One", meta: "A business email list is a file of work email addresses for companies in a chosen industry, place or role. Learn how to judge and use one.",
short: "A business email list is a file of work or company email addresses for organisations in a chosen industry, place or role, usually with company details for segmenting.",
body: `Unlike a consumer mailing list, a business email list targets people in their working role. Each row normally carries the company name, website and location next to the address, so you can group rows before anyone is contacted. The list is a starting point for outreach, not a guarantee of replies.

## How it works
You choose a segment, for example dentists in one state, and receive a file in CSV, Excel or TXT format. You clean it against your own opt-outs, load it into your sending tool and write a message that fits that group. Sending in small batches first shows you the bounce rate and reply quality before you commit the whole list.

## Common mistakes
- Treating the list as permission. Rules such as CAN-SPAM apply to commercial email sent to business addresses, and you must honour opt-outs. This is general information, not legal advice. See the ${FTC}.
- One message for everyone. A list of mixed roles needs different wording for owners and managers.
- Mailing the whole file at once. A cold domain that suddenly sends thousands of emails risks poor [sender reputation](/glossary/sender-reputation).
- Skipping [email verification](/glossary/email-verification) before a large send.

## Where it fits
A list works best beside a clear offer, a small test and a follow-up plan. You can browse ready-made files on the [lists page](/lists) or ask for a [custom list](/custom-list).`,
why: "Sending to a poor list damages deliverability for every future campaign. A well-sourced, well-segmented list lets a small team reach the right people and measure what works.",
example: "A local SEO agency buys a list of independent restaurants in one city, removes its own opt-outs, splits owners from managers, and sends a short, relevant introduction to fifty addresses first. Only after the bounce rate looks healthy does it send the rest.",
related: ["B2B Database", "Email List", "Email Verification", "CAN-SPAM Act"], kw: "business email list, b2b email list, email list for business" },

{ term: "Contact Database", seoTitle: "What Is a Contact Database? Meaning and Examples", meta: "A contact database stores people's names, roles and contact details linked to companies. Learn how to keep one clean, current and safe to use.",
short: "A contact database stores people's names, roles and contact details, linked to the companies they work for, so each person can be searched and updated as a record.",
body: `A contact database is built around people rather than files. Each person is a record with a role, a work email, a phone number and a link to the company they belong to. Teams keep one inside a [CRM](/glossary/crm), in a spreadsheet, or buy one from a data provider.

## How it works
Records enter from forms, imports, enrichment and manual research. Rules decide how duplicates are matched, usually on email address or on name plus company. When two records describe the same person, the database merges them so activity history stays in one place. Each record also stores consent or opt-out status so nobody is contacted against their wishes.

## Common mistakes
- Importing without [deduplication](/glossary/data-deduplication). The same person then receives the same email several times.
- Never updating records. People change jobs, so details decay and bounce rates rise. See [data decay](/glossary/data-decay).
- Mixing sources without noting where each record came from. You lose the ability to honour a request about that person's data.
- No owner. Without one person responsible for quality, fields drift and the database fills with gaps.

## Keeping it healthy
Run a regular clean: verify emails, remove duplicates, apply your [suppression list](/glossary/suppression-list) and mark anything out of date. A smaller, accurate database beats a large, neglected one.`,
why: "One clean contact database prevents repeated messages to the same person, makes campaigns measurable, and gives you a single place to record opt-outs.",
example: "A sales team merges three spreadsheets into one contact database, removes duplicate people, marks everyone who has opted out, and assigns each contact an owner before planning its next campaign.",
related: ["CRM", "Data Deduplication", "Data Decay", "Suppression List"], kw: "contact database, contact list database, crm contact data" },

{ term: "B2C Data", seoTitle: "What Is B2C Data? Meaning, Types and Rules", meta: "B2C data describes individual consumers: demographics, interests and contact details. See how it differs from B2B data and what to check before use.",
short: "B2C data describes individual consumers, such as their age range, location, interests and contact details, and is used to market products to people rather than companies.",
body: `B2C stands for business to consumer. B2C data is about private individuals, where B2B data is about companies and people in their working role. Typical fields include name, postal area, age band, household details and stated interests.

## How it works
Retailers and brands use consumer data to decide who to advertise to and what to say. Data may come from the company's own customers ([first-party data](/glossary/first-party-data)), from partners ([third-party data](/glossary/third-party-data)), or from information people choose to share ([zero-party data](/glossary/zero-party-data)). Marketers group people into segments using [demographic](/glossary/demographic-data) and [psychographic](/glossary/psychographic-data) fields.

## Common mistakes
- Assuming that having contact details means having permission. Consumer privacy rules are generally stricter than rules for business contacts, and they vary by country.
- Buying lists with no clear source. If you cannot say where the data came from, you cannot answer a person who asks.
- Ignoring [opt-outs](/glossary/opt-out). Consumers expect requests to stop messages to be honoured promptly.
- Using sensitive characteristics for targeting without a clear lawful basis.

## Rules to know
Privacy laws such as the GDPR in Europe and state laws in the United States set conditions for collecting and using consumer data. Read the rules for each place you target. This is general information, not legal advice. BeigeLeads publishes how it handles personal data on its [privacy](/legal/privacy) and [lawful use](/legal/lawful-use) pages.`,
why: "Consumer data carries more privacy risk than business data. Knowing the source and the rules before you buy or collect protects both your customers and your sending reputation.",
example: "A furniture shop collects email addresses at the till with a clear opt-in, groups customers by the room they bought for, and sends each group a relevant seasonal offer with an unsubscribe link.",
related: ["Demographic Data", "Psychographic Data", "First-Party Data", "Third-Party Data"], kw: "b2c data, consumer data, consumer marketing data" },

{ term: "Demographic Data", seoTitle: "What Is Demographic Data? Meaning and Examples", meta: "Demographic data groups people by traits such as age, gender, income and location. Learn how marketers use it and where it falls short.",
short: "Demographic data describes statistical traits of a population or an individual, such as age range, gender, income band, education, household size and location.",
body: `Demographics are the basic descriptive facts used to divide a market into groups. Age, income, education, family status and place of residence are the most common. They answer "who is this person" in broad terms, not "why would they buy".

## How it works
Marketers collect demographics through surveys, customer records, public statistics and partners. They then build segments, for example households with children in a given region, and tailor message, channel and offer to each segment. Demographics pair well with [psychographic data](/glossary/psychographic-data), which adds attitudes and interests, and with behavioural signals such as past purchases.

## Common mistakes
- Treating a demographic group as one person. Two people of the same age and income can want entirely different things.
- Relying on old data. Household and income details change, so stale demographics lead to poor targeting.
- Stereotyping. Assumptions about a group can exclude real buyers and offend others.
- Collecting more than you need. Extra personal details raise privacy duties without improving results.

## Business use
In B2B marketing the equivalent is [firmographic data](/glossary/firmographic-data): industry, company size and location. If you sell to businesses, use firmographics instead of personal demographics.`,
why: "Demographics give a quick first cut of a market. Used with care, they help you narrow a large audience, but they should always be tested against real behaviour.",
example: "A fitness app notices most sign-ups come from adults in one age range who live in cities. It tests two ad messages on that group and keeps the one that produces more trial starts.",
related: ["Psychographic Data", "B2C Data", "Firmographic Data", "Data Segmentation"], kw: "demographic data, demographics in marketing, customer demographics" },

{ term: "Psychographic Data", seoTitle: "What Is Psychographic Data? Meaning and Uses", meta: "Psychographic data describes attitudes, values, interests and lifestyle. See how it differs from demographics and how marketers use it responsibly.",
short: "Psychographic data describes a person's attitudes, values, interests and lifestyle, which helps explain why they choose one product over another.",
body: `Where demographics describe who someone is, psychographics describe how they think and what they care about. Examples include hobbies, values, opinions, buying motives and preferred ways to spend time. Two people with identical demographics can have very different psychographic profiles.

## How it works
Companies gather psychographics from surveys, interviews, reviews, social posts people choose to make public, and the choices customers make on the company's own website. Researchers then group people by shared motives, for example "price-driven" or "quality-driven" buyers, and write messages in the language each group uses.

## Common mistakes
- Guessing instead of asking. Inferred interests are often wrong. Direct answers from customers are stronger. See [zero-party data](/glossary/zero-party-data).
- Over-fitting. A segment built on one survey of a few people may not hold for the whole market.
- Creepy targeting. Messages that show too much knowledge about a person can break trust.
- Mixing in sensitive traits such as health or beliefs without a clear lawful basis.

## Limits
Psychographics are harder to measure than demographics and change faster. Treat segments as hypotheses and confirm them with results from small tests. In B2B work, the nearest idea is understanding a buyer's goals and pressures, which you can learn by research and short conversations rather than bought data.`,
why: "Understanding motives lets you write messages that match what people want, not only who they are. It improves relevance when you already have good basic segments.",
example: "A bike shop splits its newsletter into commuters who want reliability and weekend riders who want performance, then writes different subject lines for each group and compares replies.",
related: ["Demographic Data", "B2C Data", "Zero-Party Data", "Data Segmentation"], kw: "psychographic data, psychographic segmentation, lifestyle data" },

{ term: "First-Party Data", seoTitle: "What Is First-Party Data? Meaning and Examples", meta: "First-party data is information you collect directly from your own customers and audience. Learn why it is trusted, how to use it and its limits.",
short: "First-party data is information a company collects directly from its own customers, visitors and subscribers, through its website, sales, support and forms.",
body: `First-party data comes straight from the relationship between you and the person. Purchase history, newsletter sign-ups, support conversations, website behaviour on your own site and survey answers are all first-party. Because you collected it yourself, you know where it came from and what the person was told.

## How it works
You capture data at points of contact, store it in a [CRM](/glossary/crm) or database, and use it to personalise messages and measure results. Clear notice about what you collect and why is part of collecting it properly, and your privacy policy should match what you actually do.

## Common mistakes
- Collecting without telling people. Notice and a lawful basis come first.
- Letting records go stale. A customer's role or address from three years ago may no longer be true.
- Keeping data in separate tools, so no one has a full view of a person.
- Forgetting deletion. People may ask you to remove or correct their data, and you need a process to do it.

## Compared with other data
[Third-party data](/glossary/third-party-data) is collected by someone else and sold on. [Zero-party data](/glossary/zero-party-data) is what a person tells you on purpose. First-party data is usually the most accurate for your own customers but cannot reach people who have never dealt with you, which is why teams combine it with purchased or enriched data.`,
why: "It is the most reliable data you have about people who already know you, and it is the safest to explain and defend. Strong first-party data reduces your dependence on outside sources.",
example: "An online shop notes which categories each customer buys, then emails a back-in-stock notice only to people who bought something similar, with a clear unsubscribe link.",
related: ["Third-Party Data", "Zero-Party Data", "CRM", "Data Privacy"], kw: "first-party data, first party data meaning, owned customer data" },

{ term: "Third-Party Data", seoTitle: "What Is Third-Party Data? Meaning and Risks", meta: "Third-party data is information collected by one company and sold to another. Learn where it comes from, what to ask and the risks.",
short: "Third-party data is information collected by an organisation that has no direct relationship with the people in it, then licensed or sold to other companies.",
body: `Third-party data is gathered by a provider and passed on to buyers. The people in it have usually never dealt with the buyer. Purchased business lists, audience segments from data brokers and licensed company databases all fall into this group.

## How it works
Providers collect records from public sources, partners and their own research, then clean and package them. Buyers filter by the fields they need and receive a file or access to a platform. Because the buyer did not collect the data, trust depends on the provider's honesty about sources, checks and refresh cycles.

## Common mistakes
- Not asking where the data came from. Reputable sellers can describe their sources in plain terms.
- Assuming it is legal to use everywhere. Rules differ by country, data type and use. This is general information, not legal advice.
- Never testing. A small send tells you how many addresses bounce before you commit the full list.
- Expecting it to be exclusive. Many buyers may hold the same records.

## Checking a seller
Ask for a sample, the verification method, the refresh cycle and the replacement policy for bounced emails. BeigeLeads describes its approach on the [data sources](/data-sources) page and its replacement terms in the [refund and replacement policy](/legal/refund-replacement). Compare with [first-party data](/glossary/first-party-data), which you collect yourself.`,
why: "Third-party data lets you reach people you have never met, but you carry the risk of using it. Knowing its source and checking it before use protects your reputation.",
example: "A software seller has no leads in a new region, so it buys a regional business list, asks for a masked sample, removes known opt-outs and sends to a small batch to test bounces before scaling.",
related: ["First-Party Data", "Zero-Party Data", "B2B Database", "Data Privacy"], kw: "third-party data, third party data meaning, purchased data" },

{ term: "Sales Qualified Lead", seoTitle: "What Is a Sales Qualified Lead (SQL)? Meaning", meta: "A sales qualified lead is a prospect vetted by sales as ready for a direct conversation. See how SQLs differ from MQLs and how to define them.",
short: "A sales qualified lead, or SQL, is a prospect that sales has reviewed and judged ready for a direct sales conversation, based on fit and clear buying interest.",
body: `An SQL sits late in the funnel. Marketing may have found the person, and the [MQL](/glossary/marketing-qualified-lead-mql) label said they looked interesting. A sales qualified lead is one a salesperson has checked and accepted as worth active selling effort.

## How it works
Teams agree a short checklist. Common checks are: the company fits the [ideal customer profile](/glossary/ideal-customer-profile-icp), the person can influence or make the decision, a real need exists, and some timing or budget signal is present. When a lead passes, it is marked SQL in the [CRM](/glossary/crm) and assigned to a seller with a next step and date.

## Common mistakes
- No shared definition. If marketing and sales disagree about what an SQL is, leads bounce between teams.
- Qualifying on interest alone. Opening an email is not a need.
- Leaving SQLs untouched. Speed matters, and a lead with no next step slips away.
- Counting volume instead of outcomes. Track how many SQLs become meetings and deals.

## Related ideas
[Lead scoring](/glossary/lead-scoring) can help flag likely SQLs, but a person should confirm. A [qualified lead](/glossary/qualified-lead) is the broader term, and your [sales pipeline](/glossary/sales-pipeline) tracks what happens next.`,
why: "A clear SQL definition stops sellers wasting time on weak leads and stops good leads waiting. It also makes marketing and sales results comparable.",
example: "A rep checks a lead from a form: the company is the right size, the person manages the relevant team, and they mention a deadline. The rep marks the lead SQL and books a call.",
related: ["Marketing Qualified Lead (MQL)", "Qualified Lead", "Lead Scoring", "Sales Pipeline"], kw: "sales qualified lead, sql lead, sql vs mql" },

{ term: "Email Marketing", seoTitle: "What Is Email Marketing? Definition and Basics", meta: "Email marketing is sending commercial or informational messages to people by email. Learn how it works, key metrics and the mistakes to avoid.",
short: "Email marketing is the practice of sending messages by email to promote products, share information or keep customers engaged, measured by delivery, opens, clicks and replies.",
body: `Email marketing covers newsletters, promotions, announcements, onboarding series and automated follow-ups. It is a direct channel: you reach a person's inbox without an algorithm deciding who sees the message, but the recipient still decides whether to read it.

## How it works
You build a list of people who have agreed to hear from you, segment it by interest or behaviour, write a message and send it through an email service. The service handles delivery and reports results. Over time you improve subject lines, timing and content by comparing small tests.

## Common mistakes
- Sending to people who did not expect the message. Complaints damage [sender reputation](/glossary/sender-reputation).
- Skipping authentication. Mailbox providers expect SPF, DKIM and [DMARC](/glossary/dmarc). See the ${GOOGLE_SRC}.
- Hiding the unsubscribe link. Laws such as CAN-SPAM require a working opt-out. See the ${FTC}.
- Judging success by opens alone. Opens are an unreliable signal, so look at replies, clicks and conversions.

## Email marketing and cold email
Newsletters go to people who subscribed. [Cold email](/glossary/cold-email) goes to people who have not, and it carries more legal and reputation risk. Keep the two separate, with different domains and sending practices. Plan your [email deliverability](/glossary/email-deliverability) from the start.`,
why: "Email stays one of the most controllable channels because you own the list and the message. Done carelessly, it also harms your ability to reach inboxes at all.",
example: "A software company sends a monthly product update to subscribers, tests two subject lines on small groups, then sends the better one to the rest and tracks which readers click through to a trial.",
related: ["Email List", "Email Deliverability", "Sender Reputation", "Cold Email"], kw: "email marketing, what is email marketing, email campaigns" },

{ term: "Email List", seoTitle: "What Is an Email List? Meaning and Best Practice", meta: "An email list is a collection of addresses you can send messages to. Learn how lists are built, kept clean and used within the rules.",
short: "An email list is a collection of email addresses, often with names and other details, that a sender uses to deliver newsletters, offers or outreach.",
body: `An email list is the working asset behind email marketing and outreach. It can be as simple as subscribers who signed up on your website or as detailed as a segmented file with company, role and location fields. Its value comes from how accurate it is and how the people on it came to be there.

## How it works
Addresses are collected through sign-up forms, customer records, events or purchased files. A tool stores them with fields for segmentation and an opt-out status. Before each campaign you remove unsubscribed addresses, check for invalid ones and choose the segment to mail.

## Common mistakes
- Growing the list with poor sources. Quantity without quality raises bounces and complaints.
- Never cleaning it. Addresses go bad over time. See [data decay](/glossary/data-decay) and [email verification](/glossary/email-verification).
- Forgetting the [suppression list](/glossary/suppression-list). People who opted out must stay out of future sends.
- Mixing audiences. A list of customers and a list of cold prospects need different handling.

## Kinds of list
A permission-based list holds people who agreed to hear from you. A purchased [business email list](/glossary/business-email-list) holds people who did not, so extra care applies. Whichever you use, send in small batches first and watch the [bounce rate](/glossary/bounce-rate).`,
why: "Your list shapes every result you get from email. A clean, well-sourced list protects deliverability and makes small sending volumes go further.",
example: "A consultant exports a list from her CRM, removes unsubscribed contacts, verifies the remaining addresses and sends her quarterly update only to those who engaged in the past year.",
related: ["Business Email List", "Email Marketing", "Suppression List", "Email Verification"], kw: "email list, email list meaning, build an email list" },

{ term: "Click-Through Rate", seoTitle: "What Is Click-Through Rate (CTR)? Formula", meta: "Click-through rate is the share of people who click a link out of those who saw it. Learn the formula, how to use it and what it does not tell you.",
short: "Click-through rate, or CTR, is the number of clicks on a link divided by the number of times it was shown or delivered, usually written as a percentage.",
body: `CTR measures how often people act on what they see. In email, it is clicks divided by delivered emails. In ads, it is clicks divided by impressions. A higher CTR means more of the audience found the message or link worth following.

## How it works
Email tools add tracking to links so each click is counted. You can count total clicks or unique clickers, so state which you use. To compare campaigns fairly, use the same definition each time and compare similar audiences and offers.

## Common mistakes
- Comparing across channels. A good number in ads may be poor in email, so benchmark against your own history.
- Ignoring what happens next. A click that does not lead to a visit, reply or sale has limited value.
- Misreading automated clicks. Security scanners can open links in some mailboxes and inflate counts.
- Chasing clicks with misleading wording. It lifts CTR and lowers trust.

## Using it well
Treat CTR as a diagnostic. A low rate suggests a weak offer, a confusing link or the wrong audience. Pair it with [response rate](/glossary/response-rate) for outreach and conversions for marketing. For a related measure on opening, see [open rate](/glossary/open-rate).`,
why: "CTR shows whether your message makes people act, not just read. It is a quick way to compare two versions of the same email.",
example: "An email goes to two thousand people. Sixty click the link. The team divides sixty by two thousand to get the rate, then tests a clearer button to see if more people click next time.",
related: ["Open Rate", "Response Rate", "Email Marketing", "Key Performance Indicator (KPI)"], kw: "click through rate, ctr formula, email ctr" },

{ term: "Email Sequence", seoTitle: "What Is an Email Sequence? Structure and Examples", meta: "An email sequence is a planned series of messages sent over time. Learn how to structure one, space the steps and stop when someone replies.",
short: "An email sequence is a planned series of emails sent to the same person over days or weeks, usually moving from an introduction to follow-ups.",
body: `A sequence replaces a single message with a short conversation plan. The first email introduces you, and later emails add a point, a question or a different angle. Sequences are used in sales outreach, onboarding and nurturing.

## How it works
You write each step, set the gap between them, and define what stops the sequence. The usual stop rules are a reply, a booked meeting, an unsubscribe or a bounce. A sending tool runs the schedule and pauses the contact automatically when a stop rule triggers.

## Common mistakes
- Repeating the same message. Each [follow-up email](/glossary/follow-up-email) should add something new.
- Too many steps. Long chains irritate people and raise complaints.
- Not stopping on reply. Sending a scheduled follow-up after someone has answered looks careless.
- No unsubscribe path. Every commercial email needs a way to opt out. See the ${FTC}.

## Planning one
Keep it short, personal and relevant. Segment recipients so the wording fits their role. Start with a small test group, then check bounces and replies before scaling. Sequences differ from a [drip campaign](/glossary/drip-campaign), which is usually automated marketing to people who already know you.`,
why: "Most replies in outreach come after a follow-up, not the first email. A planned sequence gives people a fair chance to respond without becoming spam.",
example: "A three-step sequence sends an introduction on day one, a short question on day four and a brief closing note on day nine. It stops the moment the person replies or unsubscribes.",
related: ["Follow-Up Email", "Cold Email", "Drip Campaign", "Lead Nurturing"], kw: "email sequence, cold email sequence, outreach sequence" },

{ term: "Email Personalization", seoTitle: "What Is Email Personalization? Meaning and Tips", meta: "Email personalization tailors a message to the recipient using details like role, company or behaviour. Learn what works, what feels creepy and why.",
short: "Email personalization is adapting the content of an email to the recipient, using details such as their name, role, company, location or past behaviour.",
body: `Personalization ranges from inserting a first name to changing the whole offer based on what you know about the recipient's business. The aim is relevance: the person should feel the message was written for someone in their position.

## How it works
Your data supplies fields such as job title, industry or city. The email tool inserts those values into a template or chooses between versions of a paragraph. Stronger personalization comes from research, such as a real observation about the company's website or recent news.

## Common mistakes
- Relying on merge tags only. "Hi {name}" followed by a generic pitch is obvious and adds little.
- Using wrong data. A mismatched company name or title ruins credibility. Check fields before sending.
- Over-personalizing. Quoting details the person never shared feels intrusive.
- Spending time on the wrong people. Segment well first, then personalise within the segment.

## Data quality
Personalization depends on accurate fields. Missing values should fall back to neutral wording rather than blank spaces. Good [segmentation](/glossary/data-segmentation) means one clear message per group, with personal lines added where research makes them honest. Combine it with a tested [cold email](/glossary/cold-email) structure and a plan for [follow-ups](/glossary/follow-up-email).`,
why: "Relevant emails are more likely to be read and answered, and generic ones are more likely to be reported. Accurate data is what makes personalization safe to use.",
example: "A seller of scheduling software writes one version for dental practices and another for physiotherapy clinics, each mentioning the booking problems common in that trade, and adds a short line about each recipient's own website.",
related: ["Data Segmentation", "Cold Email", "Job Title Targeting", "Industry Segmentation"], kw: "email personalization, personalized cold email, personalise emails" },
];
