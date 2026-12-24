import type { V2 } from "./types";
import { FTC, GDPR_SRC, GOOGLE_SRC } from "./types";

export const p6: V2[] = [
{ term: "Technographic Data", seoTitle: "What Is Technographic Data? Meaning and Uses", meta: "Technographic data shows which software and tools a company uses. Learn how it is gathered, how sellers use it and where it can mislead.",
short: "Technographic data describes the technology a company uses, such as its website platform, email provider, customer relationship system and analytics tools.",
body: `If you sell a tool that works with a certain platform, the best prospects are companies that already use that platform. Technographic data tells you which ones do.

## How it works
Providers detect technology by scanning public signals: code on a website, DNS records, job postings that mention tools and public integrations directories. The result is a list of tools per company, often with a rough date of detection. You filter a database to companies using, or not using, a given product.

## Common mistakes
- Treating detection as certain. A tool may have been removed since the scan.
- Relying on website scans for internal software that leaves no public trace.
- Ignoring fit. Using a tool does not mean the company needs yours.
- Using it as the only filter. Combine with [firmographic data](/glossary/firmographic-data) such as size and industry.

## Uses
Typical uses are finding companies on a competitor's product, finding users of a complementary tool, and tailoring messages to the stack the company already has. It sits beside [intent data](/glossary/intent-data) as a way to rank accounts for [account-based marketing](/glossary/account-based-marketing-abm). Technology fields vary in how complete they are, so check a sample first. BeigeLeads lists can carry website technology fields where the data was found; read how fields are gathered on the [data sources](/data-sources) page. Related: [B2B data](/glossary/b2b-data).`,
why: "Knowing a prospect's tools lets you write messages that start from their real setup, which feels more relevant than a generic pitch.",
example: "A plug-in vendor filters for companies running a certain website platform, then writes an email that mentions that platform and a task its plug-in simplifies.",
related: ["Firmographic Data", "Intent Data", "B2B Data", "Account-Based Marketing (ABM)"], kw: "technographic data, technographics, tech stack data" },

{ term: "Target Audience", seoTitle: "What Is a Target Audience? Definition and Examples", meta: "A target audience is the group of people or companies you aim your message at. Learn how to define one and use it to choose a list.",
short: "A target audience is the specific group of people or companies you want to reach with your product or message, defined by shared traits such as role, industry and location.",
body: `Messages written for everyone tend to land with no one. Defining a target audience, which BeigeLeads often calls your prospects, tells you who to write to, what to say and where to find them.

## How it works
Start with who gains most from your offer. Describe them by company traits (industry, size, place) and by role traits (title, responsibilities, goals). For companies this becomes an [ideal customer profile](/glossary/ideal-customer-profile-icp). Then check how many such people exist and whether you can reach them with accurate contact data. Test the definition with a small send and refine it.

## Common mistakes
- Defining it as "anyone who might want this".
- Mixing very different groups under one message. Use [data segmentation](/glossary/data-segmentation).
- Guessing instead of checking against your real customers.
- Forgetting reach. A perfect audience you cannot contact is no use.

## Using it
Your audience decides your list. Choose a ready-made database by [industry](/glossary/industry-segmentation) and place, or request a [custom list](/custom-list) when your group is narrow. Then adapt wording to each group, such as with [email personalization](/glossary/email-personalization). Review results by segment and update the definition. See [firmographic data](/glossary/firmographic-data) and [job title targeting](/glossary/job-title-targeting) for the fields that define it.`,
why: "A clear audience makes every later choice easier: the list, the message, the channel and the way you measure results.",
example: "A bookkeeping service first targets \"small businesses\", gets few replies, then narrows to independent restaurants with one location and sees replies rise.",
related: ["Ideal Customer Profile (ICP)", "Data Segmentation", "Firmographic Data", "Job Title Targeting"], kw: "target audience, target audience meaning, define target audience" },

{ term: "Unsubscribe Rate", seoTitle: "What Is Unsubscribe Rate? Meaning and Benchmarks", meta: "Unsubscribe rate is the share of recipients who opt out after an email. Learn how to calculate it, what it signals and how to keep it low.",
short: "Unsubscribe rate is the share of delivered emails that lead the recipient to opt out, calculated as unsubscribes divided by delivered messages.",
body: `Every unsubscribe is a person telling you the email was not for them. A small number is normal. A rise means something about your targeting, frequency or content needs attention.

## How it works
Divide the number of unsubscribes from a campaign by the number of delivered emails. Track it per send and per segment. Compare against your own history first. Remember that some people mark mail as spam rather than unsubscribe, so also watch complaints, which hurt [sender reputation](/glossary/sender-reputation) far more.

## Common mistakes
- Hiding the unsubscribe link to lower the number. This raises complaints and breaks the rules in the ${FTC}.
- Treating every unsubscribe as a failure. It keeps your list engaged.
- Ignoring segment differences. A spike in one segment points to a targeting problem.
- Not applying the request in every tool, so the person is emailed again.

## Reducing it
Send to relevant people, set expectations at the start, keep frequency reasonable and write useful messages. Make leaving easy and honour it at once through your [suppression list](/glossary/suppression-list). For reading results see [open rate](/glossary/open-rate), [response rate](/glossary/response-rate) and [bounce rate](/glossary/bounce-rate). Each unsubscribe is also an [opt-out](/glossary/opt-out) you must respect in future files.`,
why: "It is an early warning. A rising rate tells you the audience, the message or the schedule is off before complaints damage deliverability.",
example: "After switching to a new list segment, a sender sees unsubscribes triple. She checks the segment, finds the roles do not match her offer and replaces them.",
related: ["Opt-Out", "Suppression List", "Sender Reputation", "Response Rate"], kw: "unsubscribe rate, email unsubscribe rate, opt out rate" },

{ term: "Unique Records", seoTitle: "What Are Unique Records? Counting Without Duplicates", meta: "Unique records are distinct entries counted once after removing duplicates. Learn why the count matters when you compare or buy databases.",
short: "Unique records are the distinct entries in a database after duplicates have been removed, so each person or company is counted once.",
body: `A file with one hundred thousand rows may hold far fewer real people if many rows repeat the same contact. The unique record count tells you how many distinct entries you really have.

## How it works
To count unique records, you decide what makes a record unique, such as a work email, a company domain plus a person's name, or a company registration number. You then compare records on that key. Rows that match are duplicates, and only one is kept. [Data deduplication](/glossary/data-deduplication) is the process that does this.

## Common mistakes
- Choosing the wrong key. Names alone can merge two real people.
- Counting rows in a purchased file as unique contacts without checking.
- Forgetting overlaps between files. Two lists you buy may share many entries.
- Counting several contacts at one company as duplicates when they are different people.

## Why buyers should ask
When comparing databases, ask how the figure is counted and whether it excludes duplicates and invalid addresses. A smaller file with all entries distinct and verified may serve you better than a larger file with repeats. Related checks include [email verification](/glossary/email-verification) and [data quality assurance](/glossary/quality-assurance-in-data). BeigeLeads states record counts per list on its product pages and lets you view a masked sample first. Browse the [lists page](/lists). See also [contact database](/glossary/contact-database).`,
why: "The headline row count can overstate what you get. Knowing how uniqueness is defined makes comparisons fair.",
example: "Two files each list fifty thousand rows. After matching on work email, one has forty-eight thousand distinct entries and the other thirty-one thousand, so the first is worth more.",
related: ["Data Deduplication", "Contact Database", "Quality Assurance in Data", "Email Verification"], kw: "unique records, unique contacts, deduplicated records" },

{ term: "Verified Email Address", seoTitle: "What Is a Verified Email Address? Meaning and Limits", meta: "A verified email address has passed checks that suggest it can receive mail. Learn what verified does and does not mean, and its limits.",
short: "A verified email address is one that has passed automated checks, such as format, domain and mailbox tests, suggesting it can receive messages.",
body: `The word "verified" sounds like a guarantee. It is better read as "checked and likely to work at the time of checking". The check says the address was reachable then, not that a particular person reads it.

## How it works
A verification process tests syntax, looks up the [MX record](/glossary/mx-record) for the domain and asks the mail server through [SMTP](/glossary/smtp) whether it would accept the address. Results are grouped: valid, invalid, risky (such as a [catch-all domain](/glossary/catch-all-domain) or a role address) and unknown. Only addresses in the valid group are normally called verified.

## Common mistakes
- Assuming verified means permanent. People leave jobs, so the check ages. See [data decay](/glossary/data-decay).
- Believing it means the person agreed to receive mail. Verification says nothing about permission.
- Comparing providers by the word "verified" without asking how and when.
- Mailing risky addresses at full volume.

## What to ask a provider
Ask which checks are run, when the data was last checked and what happens if emails bounce. BeigeLeads checks emails with SMTP checks, refreshes databases every 90 days and applies a replacement policy when more than 5 in 100 emails bounce on a delivered list, with terms on the [refund and returns](/legal/refund-replacement) page. Read the full process on the [verification page](/verification). Related: [email verification](/glossary/email-verification) and [bounce rate](/glossary/bounce-rate).`,
why: "Understanding what verified really means helps you set expectations, test lists sensibly and judge claims from any data provider.",
example: "A buyer receives a verified file, sends to a small batch first, sees two bounces in a hundred and proceeds, keeping a record of the date of verification in case she needs to claim a replacement.",
related: ["Email Verification", "SMTP", "Catch-All Domain", "Bounce Rate"], kw: "verified email address, verified emails, email verification meaning" },

{ term: "Validation Rules", seoTitle: "What Are Validation Rules? Data Quality Checks", meta: "Validation rules are automatic checks that stop wrong values entering a database. Learn common rules for contact data and how to apply them.",
short: "Validation rules are automatic checks that test whether a value meets defined requirements, such as format, range or required content, before a record is accepted.",
body: `Validation catches mistakes at the door. A rule states what a field must look like, and any record that fails is rejected or flagged for review.

## How it works
Rules can be simple or complex. A format rule checks that an email contains one at sign and a valid domain part. A required rule says a company name cannot be empty. A range rule keeps an employee count above zero. A reference rule checks that a country value matches an approved list. Rules run when data is typed, imported or delivered, and failures are logged with the reason.

## Common mistakes
- Making rules too strict. Names with accents or hyphens, or long phone formats, get rejected wrongly.
- Making them too loose, so bad values pass.
- Never updating them. Formats and standards change.
- Treating validation as proof. A correctly formatted phone number can still belong to no one.

## Examples for contact data
Typical rules cover email format, phone number length and country code, postal code patterns, a valid website address and standard spellings for states. Validation is one part of [data quality assurance](/glossary/quality-assurance-in-data) and comes before deeper checks such as [email verification](/glossary/email-verification) and [data deduplication](/glossary/data-deduplication). When importing a file into a [CRM](/glossary/crm), set validation first so errors do not spread. Related: [CRM data import](/glossary/crm-data-import).`,
why: "Fixing a wrong value at entry is cheap. Fixing it after it has been mailed, reported on and copied between tools is not.",
example: "An import rule rejects rows where the email has no domain or the country is not on the approved list. The rejected rows are saved in a separate file with the reason beside each one.",
related: ["Quality Assurance in Data", "Data Deduplication", "Email Verification", "CRM Data Import"], kw: "validation rules, data validation rules, data validation" },

{ term: "Warm-Up (Email)", seoTitle: "What Is Email Warm-Up? How to Warm a Domain", meta: "Email warm-up is gradually raising send volume from a new domain so providers learn to trust it. Learn the process and the mistakes to avoid.",
short: "Email warm-up is the practice of gradually increasing the volume of messages sent from a new domain or address so mailbox providers build trust in it.",
body: `A brand new sending domain has no history. If it suddenly sends hundreds of messages, providers treat that as suspicious. Warm-up builds a record of normal, wanted email before volume grows.

## How it works
You start with a small number of messages a day to people likely to engage, then raise the number over several weeks if bounces and complaints stay low. Real, relevant mail is best, for example messages to colleagues or contacts who reply. Some tools simulate this with automated exchanges, but providers can detect patterns that look artificial, so treat tools as a supplement rather than a shortcut.

## Common mistakes
- Jumping to full volume in the first week.
- Warming up and then mailing an unverified list. See [email verification](/glossary/email-verification).
- Skipping authentication. Set up [SPF](/glossary/spf-record) and [DMARC](/glossary/dmarc) first.
- Using the main company domain for [cold email](/glossary/cold-email), which puts normal mail at risk.
- Stopping sending for long periods and then restarting at high volume.

## Watching results
Track [bounce rate](/glossary/bounce-rate), replies and complaints at each step, and slow down if they worsen. The ${GOOGLE_SRC} sets out what providers expect, including keeping spam complaints low. Warm-up supports [sender reputation](/glossary/sender-reputation) and overall [email deliverability](/glossary/email-deliverability), but it is not a guarantee of inbox placement.`,
why: "A careful ramp protects a new domain from being filtered in its first weeks, when a poor start is hardest to undo.",
example: "A new domain sends ten messages a day to engaged contacts, doubles the volume every few days while bounces stay low, and begins outreach only after several steady weeks.",
related: ["Sender Reputation", "Email Deliverability", "SPF Record", "DMARC"], kw: "email warm-up, domain warm up, warm up email address" },

{ term: "WHOIS", seoTitle: "What Is WHOIS? Domain Lookup Explained", meta: "WHOIS is a public lookup of domain registration details. Learn what it shows, how privacy changed it and how it helps check a company's domain.",
short: "WHOIS is a public lookup service and protocol that shows registration details for a domain name, such as the registrar, creation date and sometimes the registrant.",
body: `Every domain is registered with a registrar. WHOIS data records who registered it, with which company and when. It is a quick way to check whether a domain is old or new, and sometimes who is behind it.

## How it works
You enter a domain in a lookup tool. It returns fields such as the registrar, the creation and expiry dates, name servers and status. Historically it also listed the owner's name and contact details. Since privacy rules such as the GDPR, many registrars hide personal details or replace them with a proxy. The standard lookup for registration data is now RDAP, and you can use the official [ICANN lookup](https://lookup.icann.org/).

## Common mistakes
- Expecting to find the owner's email. Often it is hidden.
- Treating a recent creation date as proof of fraud. New businesses register new domains.
- Using WHOIS data for marketing. Collecting personal contact data this way can break privacy rules. This is general information, not legal advice.
- Forgetting that the registrant and the operator may differ.

## Uses in outreach
Researchers use WHOIS to confirm a domain still exists before sending, to spot recently expired domains that explain [bounces](/glossary/bounce-rate), and to confirm a company's domain matches its website during [email verification](/glossary/email-verification). A domain with no [MX record](/glossary/mx-record) or an expired registration cannot receive mail. See also [non-deliverable email](/glossary/non-deliverable-email).`,
why: "A quick registration check can explain why a domain bounces and helps you confirm that an address belongs to a live company domain.",
example: "A set of addresses all bounce. A lookup shows their shared domain expired last month, so the sender removes them rather than retrying.",
related: ["MX Record", "Email Verification", "Non-Deliverable Email", "Data Privacy"], kw: "whois, whois lookup, domain registration lookup" },

{ term: "XML Sitemap", seoTitle: "What Is an XML Sitemap? Purpose and Best Practice", meta: "An XML sitemap lists the pages you want search engines to find. Learn what it contains, how to submit it and what it cannot do.",
short: "An XML sitemap is a file that lists the URLs of a website's pages, optionally with dates, to help search engines find and crawl them.",
body: `Search engines usually find pages by following links. A sitemap gives them a direct list, which is especially useful for large sites, new sites with few links and pages deep in a structure.

## How it works
The file follows the [sitemaps.org protocol](https://www.sitemaps.org/protocol.html). Each entry holds a page address and may include the date it was last modified. A single file can hold up to fifty thousand addresses, and larger sites use a sitemap index that points to several files. You submit the address in tools such as Google Search Console and can also list it in the robots.txt file.

## Common mistakes
- Including pages that redirect, return errors or are marked noindex. A sitemap should list only pages you want indexed.
- Listing duplicate versions of the same page.
- Forgetting to update it when pages are added or removed.
- Expecting inclusion to guarantee indexing. It is a hint, not a command.

## Why it matters for data and lists
Sites with many category and location pages, such as a catalogue of databases by industry and place, rely on a sitemap to surface them. Only pages with real, unique content should appear. BeigeLeads lists category and place pages in its sitemap only when they hold real data. For lead data work the concept is unrelated to email, but it helps when you publish [lead generation](/glossary/lead-generation) content. See the [Search Central guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview).`,
why: "A clean sitemap helps search engines discover the pages that matter and shows you which pages you consider important enough to list.",
example: "A site publishes a sitemap that lists only indexable pages, submits it in Search Console and checks the report for pages that were found but not indexed.",
related: ["Lead Generation", "Data Deduplication", "Target Audience", "B2B Database"], kw: "xml sitemap, what is a sitemap, sitemap xml" },

{ term: "Year-over-Year Growth", seoTitle: "What Is Year-over-Year Growth? How to Calculate", meta: "Year-over-year growth compares a result with the same period a year earlier. Learn the formula, when it helps and its limits for sales data.",
short: "Year-over-year growth is the change in a measure compared with the same period one year earlier, usually shown as a percentage increase or decrease.",
body: `Comparing this month with last month can mislead when sales are seasonal. Comparing this month with the same month last year removes much of that effect, which is why year-over-year, often written YoY, is common in reports.

## How it works
Subtract last year's value from this year's value, divide the difference by last year's value and express the result as a percentage. For example, going from eighty to ninety-two is a rise of twelve, divided by eighty, which gives fifteen in a hundred. The same method applies to revenue, leads, replies or any other count.

## Common mistakes
- Comparing different period lengths or a partial period with a full one.
- Ignoring a very small starting number. A jump from two to four looks large but means little.
- Forgetting one-off events in either year, such as a campaign or a market shock.
- Using it alone. Pair it with month-to-month trends to see recent change.

## Using it with sales data
Teams track YoY growth of [lead generation](/glossary/lead-generation) volume, [qualified leads](/glossary/qualified-lead), [response rate](/glossary/response-rate) and pipeline value. Treat each as a [key performance indicator](/glossary/key-performance-indicator-kpi) with a fixed definition so the comparison holds. Keep the underlying data steady too: a change in list quality or [data decay](/glossary/data-decay) can alter results without a real change in demand.`,
why: "It gives a fairer view of progress for seasonal businesses, but only if the periods and definitions match.",
example: "A seller had forty qualified leads in one quarter last year and fifty-two in the same quarter this year. The change is twelve, which is thirty in a hundred of the earlier figure.",
related: ["Key Performance Indicator (KPI)", "Lead Generation", "Qualified Lead", "Response Rate"], kw: "year over year growth, yoy growth formula, yoy meaning" },

{ term: "Yield Rate", seoTitle: "What Is Yield Rate in Data and Outreach?", meta: "Yield rate is the share of input records that produce a usable result, such as a verified email or a reply. Learn how to calculate and improve it.",
short: "Yield rate is the share of input items that produce a usable result, such as the share of records that end up with a verified email or the share of contacts that reply.",
body: `The word yield comes from production: how much good output you get from what you put in. In data and outreach work it measures how much of a list, a search or a campaign turns into something useful.

## How it works
Divide the number of useful results by the number of inputs. In enrichment, if you submit one thousand companies and find a working email for six hundred, the yield is six hundred in a thousand. In verification, it is the share of addresses marked valid. In outreach, it can be the share of delivered emails that produce replies. Always state what counts as useful.

## Common mistakes
- Not stating the denominator. Yield changes meaning if you divide by sent, delivered or attempted.
- Measuring only quantity. A high yield of poor emails helps no one. Pair it with accuracy.
- Comparing methods on different lists. Results vary by industry and country.
- Chasing yield by loosening checks, which raises [bounce rate](/glossary/bounce-rate) later.

## Where it appears
Yield is a useful number for [contact data enrichment](/glossary/contact-data-enrichment), [waterfall enrichment](/glossary/waterfall-enrichment), [email verification](/glossary/email-verification) and [response rate](/glossary/response-rate). Track it per source so you know which source earns its cost, and record it as a [KPI](/glossary/key-performance-indicator-kpi). The aim is a high yield of correct results, not just a high count.`,
why: "Yield shows which sources and methods really work and where effort is lost, so you can spend on what produces usable results.",
example: "A team runs two enrichment sources on the same five hundred companies. Source A finds working emails for most and Source B for fewer, so it uses A first and B only for the leftovers.",
related: ["Contact Data Enrichment", "Waterfall Enrichment", "Email Verification", "Response Rate"], kw: "yield rate, data yield, enrichment yield rate" },

{ term: "Zero-Party Data", seoTitle: "What Is Zero-Party Data? Meaning and Examples", meta: "Zero-party data is information a customer shares on purpose, such as preferences. Learn how it differs from first-party data and how to collect it.",
short: "Zero-party data is information a person intentionally and proactively shares with a business, such as stated preferences, interests or purchase plans.",
body: `With most data, a business infers what someone wants from what they do. With zero-party data, the person simply says so. It is volunteered, which makes it clear and usually more accurate than a guess.

## How it works
Businesses ask directly through preference centres, short quizzes, polls, onboarding questions and sign-up forms. The person knows why they are asked and what they get in return, such as better recommendations or fewer irrelevant emails. The answers are stored with a note of when and how they were given.

## Common mistakes
- Asking too many questions at once. Ask a few useful ones.
- Collecting answers and not using them, which wastes goodwill.
- Forgetting consent. Say what you will do with the answers. See [data privacy](/glossary/data-privacy) and the ${GDPR_SRC}.
- Treating old answers as permanent. Preferences change, so let people update them.

## How it differs
[First-party data](/glossary/first-party-data) is what you observe from a person's actions with you. [Third-party data](/glossary/third-party-data) comes from outside sources. Zero-party data is declared by the person and sits closest to their wishes. It is useful for [data segmentation](/glossary/data-segmentation) and [email personalization](/glossary/email-personalization). BeigeLeads, for example, asks buyers what lists they need through its [custom list](/custom-list) form, and uses those answers only to respond to the request.`,
why: "Because people share it willingly, zero-party data is clear, consent-friendly and a strong basis for messages that feel relevant.",
example: "A new subscriber picks two topics from a short list. Later emails cover only those topics, and the subscriber can change the choice from a link in every message.",
related: ["First-Party Data", "Third-Party Data", "Data Segmentation", "Email Personalization"], kw: "zero-party data, zero party data meaning, zero party data examples" },

{ term: "Zero-Bounce List Hygiene", seoTitle: "What Is Zero-Bounce List Hygiene? A Practical Guide", meta: "Zero-bounce list hygiene means cleaning a list so sends produce no hard bounces. Learn the steps, limits and why zero is a goal, not a promise.",
short: "Zero-bounce list hygiene is the practice of cleaning and maintaining an email list so that sends produce as few bounces as possible, ideally none.",
body: `Perfection is rarely reachable, since mailboxes change between a check and a send. But the aim of a list with almost no bounces is a useful one: it shows where your processes need to be strong.

## How it works
A routine has several parts. Verify addresses before the first send. Remove [hard bounces](/glossary/hard-bounce) immediately and add them to your [suppression list](/glossary/suppression-list). Recheck the list on a schedule, since [data decay](/glossary/data-decay) continues. Separate risky groups, such as [catch-all domains](/glossary/catch-all-domain) and [role-based addresses](/glossary/role-based-email-address), and send to them in small tests.

## Common mistakes
- Believing that "zero bounce" is a guarantee from a tool.
- Cleaning once and forgetting.
- Ignoring soft bounces that repeat.
- Importing new files without [deduplication](/glossary/data-deduplication) and verification.

## Targets and checks
Aim for a very low [bounce rate](/glossary/bounce-rate) on every send and investigate any rise. The ${GOOGLE_SRC} expects senders to keep complaints low, and clean lists support that. Hygiene supports [email deliverability](/glossary/email-deliverability) and [sender reputation](/glossary/sender-reputation). When buying data, ask how it is checked and refreshed. BeigeLeads checks emails with SMTP checks, refreshes databases every 90 days and applies a replacement policy when bounces exceed its stated threshold; details are on the [verification page](/verification). See also [email verification](/glossary/email-verification).`,
why: "A clean list protects your domain and makes results easier to read, because bounces are not hiding the effect of your message.",
example: "A sender verifies a new file, removes invalid addresses, sends a small test batch, deletes any bounces and repeats the check every quarter before large campaigns.",
related: ["Bounce Rate", "Email Verification", "Suppression List", "Data Decay"], kw: "zero bounce list hygiene, email list hygiene, clean email list" },
];
