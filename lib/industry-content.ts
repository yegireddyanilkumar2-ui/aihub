/**
 * Editorial content for each industry page.
 *
 * WHY THIS EXISTS
 * AdSense turned the site down for "low value content" on 8 Aug 2026. The
 * industry pages were the reason: each rendered about 153 visible words, and
 * nearly all of it was interface — ten tool names with a one-line tagline
 * apiece. Eleven of them shared the same template and differed only by the
 * industry word, which is the shape Google treats as low value by design.
 *
 * So each industry gets real writing: what the job actually involves, where
 * these tools genuinely help, and — just as important — where they do not.
 * The honest limits are the part that makes a page worth reading rather than
 * worth skipping, and they are what stops eleven pages reading as one page
 * rewritten eleven times.
 *
 * Keep every entry specific to its trade. If a paragraph would still be true
 * after swapping the industry name, it is not pulling its weight.
 */

export interface IndustrySection {
  heading: string;
  /** Paragraphs of prose. Rendered in order. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[];
}

export interface IndustryContent {
  /** One or two sentences under the page title. */
  intro: string;
  sections: IndustrySection[];
  faq: { q: string; a: string }[];
}

export const industryContent: Record<string, IndustryContent> = {
  "real-estate": {
    intro:
      "Most of an agent's week is not spent selling. It goes on listing copy, follow-up emails, offer paperwork and the same twenty questions from buyers who are still three months away from moving. These tools are aimed squarely at that administrative middle — the writing you have to do before anyone sees a property.",
    sections: [
      {
        heading: "Where AI actually saves an agent time",
        body: [
          "Listing descriptions are the obvious one. A property has a fixed set of facts — bedrooms, square footage, the renovated kitchen, the school catchment — and turning those facts into three paragraphs that read well is pattern work. It is also work most agents dislike, which is why so many listings open with \"Welcome to this stunning home.\" Feeding the specifics in and editing what comes back is faster than facing a blank page, and the result is usually more concrete because you were forced to list the features first.",
          "The second real win is correspondence volume. A mid-sized agent might send forty near-identical emails a week: viewing confirmations, price-reduction notices, nudges to a buyer who has gone quiet, updates to a vendor who wants to hear something even when nothing has happened. Drafting those from a situation description rather than from scratch removes a genuine hour or two from the week.",
          "Neighbourhood summaries sit somewhere in between. They are useful for out-of-area buyers and they are tedious to write repeatedly for the same six suburbs. The caution is that an AI model does not know your local market — it knows how neighbourhoods are generally described. Treat the output as a structure to correct, not a source of facts.",
        ],
        bullets: [
          "Listing copy — fastest payback, lowest risk, you are editing facts you supplied",
          "Routine client email — highest volume, so the saved minutes compound",
          "Open house and flyer copy — short-form, repetitive, easy to review at a glance",
          "Rent-vs-buy explanations — the arithmetic is yours; the plain-English framing is the slow part",
        ],
      },
      {
        heading: "Where it will get you into trouble",
        body: [
          "Anything that touches a number a client will rely on needs checking by you, every time. A rent-versus-buy breakdown or an investment return figure is only as good as the assumptions fed in, and a language model will produce a confident, well-formatted answer from assumptions that do not hold in your market. Use the output as a way to present your own numbers clearly, never as the source of them.",
          "Offer letters and contract language are the sharper edge. Generated drafts are useful for getting a first version onto the page, but real estate contract requirements vary by state, province and country, and a clause that is standard in one jurisdiction is unenforceable in another. Anything with legal weight goes past your broker or a lawyer before it goes to a client. That is not a limitation of these tools specifically — it is true of any template you did not write.",
          "Fair housing is the one worth being blunt about. Descriptive language that steers — references to the kind of family a home suits, the character of a neighbourhood, who would \"fit in\" — can breach fair housing rules even when nobody intended it. AI-generated copy will happily produce that language because it reads naturally. Read every listing description specifically for it.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "The quality gap between a mediocre result and a good one is almost entirely in how much specific detail you supply. \"Three-bed house, nice kitchen\" produces generic copy. \"Three-bed 1940s bungalow, original parquet floors, kitchen rebuilt 2024 with a six-burner range, south-facing garden backing onto parkland\" produces something you can actually send after a light edit.",
          "It also helps to say who the buyer is. Copy aimed at a first-time buyer stretching their budget should not read like copy aimed at a downsizer paying cash. Naming the audience changes the register of the whole piece more reliably than asking for a particular tone.",
        ],
      },
    ],
    faq: [
      {
        q: "Will listing descriptions written this way hurt my SEO on portals?",
        a: "Portals rank on price, location, freshness and engagement far more than prose quality. The real risk is not search — it is sending out copy that reads identically to every other listing you have posted. Vary the detail you feed in and edit the result, and that does not happen.",
      },
      {
        q: "Can I use this for contracts and offer letters?",
        a: "For a first draft, yes. As the final document, no. Contract requirements vary by jurisdiction and generated clauses can be unenforceable or simply wrong for your area. Have anything binding reviewed by your broker or a lawyer.",
      },
      {
        q: "Do I need to tell clients that copy was AI-assisted?",
        a: "There is no general legal requirement in most markets, but check your brokerage policy and local board rules, which increasingly do have guidance. In practice, since you are editing and signing off on the final text, it is your copy.",
      },
      {
        q: "Is anything I type stored?",
        a: "No. Everything runs in the browser against the model and nothing you enter is saved to an account, because there is no account. Even so, do not paste a client's financial details or anything you would not put in an email.",
      },
    ],
  },

  restaurant: {
    intro:
      "Restaurants run on thin margins and thinner time. The writing still has to happen — menu descriptions, the reply to a one-star review, the supplier chase, the post that goes out before Friday service — and it usually happens at eleven at night by whoever is left. These tools are for that work, not for the cooking.",
    sections: [
      {
        heading: "The jobs worth handing over",
        body: [
          "Menu descriptions are the clearest case. You know what is in the dish; the hard part is describing it without reaching for \"succulent\" and \"mouth-watering\" for the fourth time. Listing the actual ingredients and the cooking method and asking for two lines is faster than writing it, and it tends to produce more specific copy because the specifics went in.",
          "Review responses are the highest-value use, and not for the reason most people assume. The value is not speed — it is distance. Replying to an unfair one-star review an hour after service, in your own voice, rarely goes well. Generating a measured first draft gives you something to edit rather than something to vent into, and the edited version is almost always the one you should have sent.",
          "Then there is the recurring administrative writing nobody enjoys: supplier emails chasing a short delivery, catering proposals that need to look professional, staff training notes for a new starter, the daily special posted across three platforms in three slightly different formats. None of it is skilled work. All of it eats evenings.",
        ],
        bullets: [
          "Menu and daily special copy — repetitive, high volume, easy to check",
          "Review replies — the draft buys you the pause you need before responding",
          "Supplier and catering correspondence — professional tone without the drafting time",
          "Staff training and checklists — a solid starting structure to adapt to your kitchen",
        ],
      },
      {
        heading: "Where you must not rely on it",
        body: [
          "Allergens are the hard line. A generated menu description can omit an allergen, invent one, or describe a dish as suitable for a diet it is not. Allergen information is a legal obligation in most countries and a safety matter everywhere. Every allergen statement on your menu must come from your own records and be checked by a human who knows the recipe. Never let generated copy be the source of it.",
          "Food cost and portion calculations deserve the same scepticism. The arithmetic a model performs on ingredient costs is only as sound as the prices and yields you supplied, and it will not know that your supplier changed pack sizes last month. Use it to lay out a calculation, then check the numbers against your actual invoices.",
          "Health and hygiene checklists are a useful prompt for what to think about, but they are not a compliance document. Inspection requirements are set locally and change; your environmental health officer's checklist is the one that counts, not a generated approximation of it.",
        ],
      },
      {
        heading: "Making the output sound like your restaurant",
        body: [
          "The default register of generated food writing is effusive and slightly generic — it reads like a chain. If your place is a neighbourhood trattoria or a twelve-seat counter, say so, and say how you would describe a dish to a regular. Supplying one menu item you already wrote and liked, as an example to match, works better than any instruction about tone.",
          "For review replies, name the specifics the reviewer raised. A response that addresses the cold starter and the long wait reads as a real reply; one that thanks them for their valued feedback reads as a form letter, and other diners can tell the difference immediately.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I trust it with allergen or dietary labelling?",
        a: "No. Allergen information is a legal requirement and a safety issue, and generated text can omit or invent allergens. Every allergen claim must come from your own recipe records and be checked by someone who knows the dish.",
      },
      {
        q: "Will diners notice that a review reply was AI-assisted?",
        a: "They will if you send it unedited, because the default tone is formal and vague. Edit it to reference the specific dish or visit they mentioned and it reads as what it is — a considered reply you signed off.",
      },
      {
        q: "Is this useful for a single small restaurant, or only chains?",
        a: "It is more useful to a single site, because a chain has a marketing function and you do not. The time saved on menus, posts and replies comes straight back to the owner-operator doing all of it after close.",
      },
      {
        q: "Do I need an account or a subscription?",
        a: "Neither. The tools run without a login and nothing you type is stored. That also means nothing is saved for you, so copy anything you want to keep before leaving the page.",
      },
    ],
  },

  education: {
    intro:
      "Studying is mostly compression and recall: turning fifty pages of lecture notes into something you can hold in your head, then testing whether it stuck. These tools are aimed at the compression step and the testing step — not at producing work you hand in.",
    sections: [
      {
        heading: "What these are genuinely good for",
        body: [
          "Summarising your own notes is the strongest use. You attended the lecture, you have the material, and the slow part is condensing it into something revisable. Feeding in notes and getting bullet points back is faster than rewriting them by hand, and the act of checking the summary against what you remember is itself revision.",
          "Quiz and flashcard generation is the second. Active recall beats rereading by a wide margin, and the reason most students reread anyway is that writing good questions is tedious. Generating twenty questions from a chapter removes that friction entirely. The questions will not all be good — discard the weak ones, which is a useful exercise in spotting what actually matters.",
          "Explaining a concept at a stated level is useful when a textbook is pitched above where you are. Asking for an explanation aimed at someone who already knows X but not Y often unblocks a specific confusion faster than rereading the chapter.",
        ],
        bullets: [
          "Summarising notes you took yourself",
          "Generating practice questions and flashcards for recall",
          "Rephrasing a concept you are stuck on at a different level",
          "Structuring a study timetable around real exam dates",
        ],
      },
      {
        heading: "The line you should not cross",
        body: [
          "Essay outlines are a legitimate planning aid. Essays written for you are academic misconduct at essentially every institution, and increasingly detectable — not mainly by detection software, which is unreliable in both directions, but by the gap between submitted work and what you can defend in a viva or produce under exam conditions.",
          "Treat the outliner as what it is: a structure to argue with. If it proposes three sections and you can explain why the second is wrong, you now understand your own argument better than when you started. If you accept all three because they sound plausible, you have learned nothing and the essay will read like it.",
          "Check your institution's policy before using any of this for assessed work. Rules vary sharply — some departments permit AI for planning and require a declaration, others prohibit it entirely for certain modules. \"I did not know\" is not a defence anybody accepts.",
        ],
      },
      {
        heading: "Facts, citations and the confidence problem",
        body: [
          "A language model will produce a plausible citation for a paper that does not exist. This is the single most common way students get caught out, and it happens because the fabricated reference looks exactly like a real one — correct author-style name, believable journal, plausible year. The citation formatter here reformats details you supply; it cannot verify that the source is real. Check every reference against the actual database.",
          "The same caution applies to dates, figures and attributions in any generated summary. If a fact matters to your argument, confirm it in your source material. The model is reliable at restructuring what you give it and unreliable at recalling what you did not.",
          "Maths is a special case. Step-by-step working is genuinely useful for seeing a method, but arithmetic slips happen. Follow the logic rather than trusting the final number, and check it independently.",
        ],
      },
    ],
    faq: [
      {
        q: "Is using this for homework cheating?",
        a: "It depends entirely on your institution and what you use it for. Summarising your own notes or generating practice questions is study support. Submitting generated prose as your own writing is misconduct almost everywhere. Read your course policy — they are specific now, and they differ.",
      },
      {
        q: "Can I trust the citations it produces?",
        a: "Only if you supplied the source details. Language models routinely invent realistic-looking references. Verify every citation against the actual journal or database before it goes in a bibliography.",
      },
      {
        q: "Will my teacher be able to tell?",
        a: "Detection tools are unreliable in both directions, so that is the wrong thing to optimise for. What gives it away is being unable to explain your own argument when asked, which happens in seminars and vivas regardless of software.",
      },
      {
        q: "Is my coursework stored anywhere?",
        a: "No. Nothing you type is saved, because there is no account. Still, avoid pasting unpublished research or anything covered by a confidentiality agreement.",
      },
    ],
  },

  marketing: {
    intro:
      "Marketing has always had a volume problem: the same message needs rewriting for six channels, each with its own length, tone and conventions, and all of it needs doing again next week. That reformatting work is where these tools earn their place — not in deciding what to say.",
    sections: [
      {
        heading: "The work worth automating",
        body: [
          "Channel adaptation is the clearest win. You have a campaign message. It now needs to exist as a LinkedIn post, an Instagram caption, a Google ad within character limits, and an email subject line. The thinking happened once; the reformatting is mechanical, repetitive and genuinely faster to edit than to write.",
          "Volume variation is the second. Good ad testing needs five headlines, not one, and the fifth is always the hardest to write because you have exhausted the obvious angles. Generating a batch and discarding the weak ones gets you to testable variety much faster than grinding them out.",
          "Then there is the correspondence nobody budgets time for: influencer outreach, testimonial requests, press releases for a launch that is not quite newsworthy enough to justify an afternoon. These are formulaic by nature, which is precisely what makes them suitable.",
        ],
        bullets: [
          "Reformatting one message across platforms",
          "Generating headline and ad-copy variants for testing",
          "Outreach and testimonial-request emails",
          "First-draft campaign structure to react against",
        ],
      },
      {
        heading: "Where it quietly damages your brand",
        body: [
          "The failure mode is not bad copy — it is average copy, at scale. Generated marketing text defaults to a confident, upbeat, slightly generic register that sounds like every other brand using the same approach. If you publish it unedited across every channel for six months, you will have trained your audience to skim past you.",
          "The fix is supplying your own voice as raw material. Paste two or three things you have written that performed well and ask for the new piece to match them. That works far better than any adjective — \"friendly\", \"professional\", \"bold\" all produce roughly the same output.",
          "Be careful with claims. Generated ad copy will cheerfully assert that a product is the best, the fastest or clinically proven, because that is how advertising language reads. Substantiation rules are real in most markets and the penalty falls on you, not the tool. Strip anything you cannot evidence.",
        ],
      },
      {
        heading: "Hashtags, SEO and other things it cannot actually know",
        body: [
          "A model has no access to live search volume, current hashtag reach or what your competitors ranked for this morning. Hashtag suggestions are informed guesses from training data, not research. Use them as a starting list to validate in your platform's own tools, not as a strategy.",
          "The same applies to anything framed as SEO advice. Generated keyword suggestions are plausible rather than measured. They are a reasonable way to broaden a brainstorm and a poor way to allocate budget.",
        ],
      },
    ],
    faq: [
      {
        q: "Will Google penalise AI-assisted marketing copy?",
        a: "Google's stated position is that it rewards helpful content regardless of how it was produced, and penalises content made primarily to game rankings. Edited, specific, genuinely useful copy is fine. Bulk-generated pages that say nothing are not.",
      },
      {
        q: "Can it tell me which hashtags are trending?",
        a: "No. It has no live data. Suggestions come from patterns in training data and should be validated in the platform's own search before you rely on them.",
      },
      {
        q: "How do I stop everything sounding the same?",
        a: "Supply examples of your own best-performing copy and ask for output that matches them. Describing a tone in adjectives barely moves the result; showing an example moves it a lot.",
      },
      {
        q: "Is it safe to paste client campaign details?",
        a: "Nothing is stored and there is no account, but treat it like any third-party tool — avoid unreleased product details, client names under NDA, or anything your contract forbids sharing.",
      },
    ],
  },

  healthcare: {
    intro:
      "This section is for understanding and organising your own health information — decoding what a report says, preparing for an appointment, keeping track of symptoms. It is explicitly not for diagnosis, and the distinction matters more here than anywhere else on this site.",
    sections: [
      {
        heading: "Read this before anything else",
        body: [
          "Nothing here is medical advice, and none of it replaces a clinician. A language model does not examine you, does not know your history, cannot order a test, and will produce a fluent, confident answer whether or not it has any basis for one. That combination — authoritative tone, no accountability — is genuinely dangerous when applied to health decisions.",
          "If you have symptoms that are severe, sudden or worsening, contact a doctor or emergency service. Do not use a symptom organiser as a triage step. The specific risk is that a plausible-sounding explanation for chest pain or a severe headache delays you by the hours that mattered.",
          "Treat everything in this section as preparation for a conversation with a professional, never as a substitute for one.",
        ],
      },
      {
        heading: "What it is legitimately useful for",
        body: [
          "Decoding terminology is the strongest case. Discharge summaries and test results are written for other clinicians, and being told you have \"mild hepatic steatosis\" without explanation is unhelpful at best. Translating that into plain English so you can ask informed questions is a real benefit — and the aim is better questions for your doctor, not a conclusion you reach alone.",
          "Appointment preparation is the second. Most consultations are short and most people leave having forgotten the thing they most wanted to ask. Organising symptoms into a timeline, listing current medications, and drafting the three questions that matter makes a ten-minute appointment considerably more productive.",
          "Symptom journalling has similar value. Patterns across weeks are hard to hold in memory and genuinely useful to a clinician. Structuring what you have recorded is a documentation task, not a diagnostic one.",
        ],
        bullets: [
          "Translating medical terminology into plain English",
          "Organising symptoms into a timeline before an appointment",
          "Listing questions so you leave having asked them",
          "Laying out a medication schedule you have been prescribed",
        ],
      },
      {
        heading: "Fitness, nutrition and sleep",
        body: [
          "General wellbeing content is lower stakes but not no stakes. A generic workout plan does not know about your old knee injury, and a nutrition breakdown does not know you are on a medication with dietary interactions. Both will answer anyway.",
          "If you have a diagnosed condition, are pregnant, take regular medication, or are returning from injury, run any plan past a professional before starting. For everyone else, treat these as a structured starting point to adapt, and stop if something hurts.",
          "Medication schedules deserve particular care. The tool can lay out timings you have been given; it must never be the source of a dose. Confirm every schedule against your prescription label and your pharmacist.",
        ],
      },
    ],
    faq: [
      {
        q: "Can this tell me what is wrong with me?",
        a: "No, and you should not use it that way. It cannot examine you or access your history, and it will produce confident answers without any basis. Use it to prepare questions for a clinician, not to reach a conclusion.",
      },
      {
        q: "Is it safe to paste my test results?",
        a: "Nothing is stored and there is no account. Even so, consider removing your name and identifiers out of habit — that is good practice with any online tool handling health information.",
      },
      {
        q: "Can I follow the workout or meal plans directly?",
        a: "If you are generally healthy, treat them as a reasonable starting structure and adapt. If you have a diagnosed condition, an injury, are pregnant or take regular medication, check with a professional first.",
      },
      {
        q: "Should I stop a medication based on what it says?",
        a: "Never. Medication changes are a decision for your prescriber. The schedule organiser is for laying out timings you have already been given.",
      },
    ],
  },

  legal: {
    intro:
      "Legal documents are written in a register designed for precision rather than comprehension, which leaves most people signing things they have not fully understood. These tools are aimed at that gap — explaining documents and producing first drafts — and they are not a substitute for a lawyer.",
    sections: [
      {
        heading: "Understanding a document you have been handed",
        body: [
          "This is the most defensible use by a wide margin. You have been given a lease, an employment contract or a terms-of-service document, and you want to know what it actually says before you sign. Having it rendered into plain English, clause by clause, genuinely helps — and crucially, the source document is real and in front of you, so you can check the explanation against the text.",
          "The employment contract checklist and lease summariser work the same way: they tell you what to look for and what a clause commonly means, which converts a wall of text into a short list of things to ask about. That is a good outcome even when the answer is \"ask a solicitor about clause 14.\"",
          "Where it helps most is in spotting what you did not know to look for — notice periods, automatic renewals, restrictive covenants, who pays costs in a dispute. You still need advice on whether those terms are acceptable; you now know they exist.",
        ],
        bullets: [
          "Plain-English explanations of a contract you already hold",
          "Spotting clauses worth asking a professional about",
          "Understanding general concepts before a consultation",
          "Drafting a first version of a routine letter",
        ],
      },
      {
        heading: "The limits, stated plainly",
        body: [
          "This is not legal advice and using it does not create any professional relationship. A language model has no knowledge of your jurisdiction's current law, no awareness of recent judgments, and no duty to you. It produces text that reads like legal writing, which is not the same as text that is legally correct.",
          "Jurisdiction is the recurring failure. Contract, employment, tenancy and privacy law differ substantially between countries and often between states or provinces within them. A generated NDA or privacy policy reflects a blurred average of everything in training data, which may match nowhere exactly. A generated privacy policy in particular is not a compliance assessment — GDPR and CCPA obligations depend on what data you actually collect and how you process it, which the tool cannot know.",
          "Anything adversarial deserves professional review before it leaves your hands. A cease-and-desist or dispute letter that overstates your position, misstates the law, or threatens action you cannot take can damage your case and occasionally expose you to liability. Use the draft to organise your facts, then have a solicitor check it.",
        ],
      },
      {
        heading: "Using the drafts sensibly",
        body: [
          "The realistic value of a generated NDA or terms of service is that it gets a structure onto the page and shows you the clauses such a document normally contains. That shortens the conversation with a lawyer, and shortening that conversation is where the actual saving is.",
          "For anything with money, employment or property attached, budget for review. The cost of having a professional check a draft is almost always lower than the cost of discovering a year later that a clause did not do what you assumed.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I use a generated contract or NDA as-is?",
        a: "For something low-stakes and internal, possibly. For anything involving money, employment, property or IP, have it reviewed. Requirements vary by jurisdiction and generated clauses can be unenforceable or simply absent.",
      },
      {
        q: "Is the privacy policy generator GDPR compliant?",
        a: "It produces a document in the shape of a compliant policy, but compliance depends on what data you actually collect and how you process it. That is an assessment of your business, which no generator can perform.",
      },
      {
        q: "Does this count as legal advice?",
        a: "No. It is general information only, and no professional relationship is created. For advice on your situation, speak to a qualified lawyer in your jurisdiction.",
      },
      {
        q: "Is it safe to paste a confidential contract?",
        a: "Nothing is stored and there is no account. But if the document is under an NDA, pasting it into any third-party tool may itself breach that agreement. Check before you do.",
      },
    ],
  },

  finance: {
    intro:
      "Bookkeeping and personal finance share a problem: the maths is rarely the hard part. The hard part is turning a pile of transactions into a sentence you can act on, and writing the invoice, the summary or the explanation that has to go with it. That is the gap these tools sit in.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Explaining. An investment term, a line on a tax form, the difference between two account types — these are well-documented concepts with settled definitions, and getting a plain-English version in ten seconds beats reading four pages of a glossary. The Investment Term Explainer is the clearest example of a task where an AI is genuinely better than a search engine.",
          "Formatting and drafting. An invoice, a profit and loss summary, a client-facing expense breakdown: the figures are yours, and the tool handles the presentation. You are not asking it to calculate anything you cannot check — you are asking it to lay out numbers you already have in a form someone else can read.",
          "Structuring a decision. The Debt Payoff Planner and Emergency Fund Calculator do arithmetic you could do yourself, but the value is the ordering and the reasoning: which debt first, how many months of cover, what the trade-off is. Seeing the logic written out is often what makes a plan stick.",
        ],
      },
      {
        heading: "Where it falls down, and this one matters",
        body: [
          "This is not financial advice, and the distinction is not a disclaimer — it is a real limit. A tool that has never seen your tax jurisdiction, your filing status, your other income or your actual risk tolerance cannot tell you what to do with your money. It can tell you how something generally works. Those are different things.",
          "Tax deductions are the sharpest edge. Deduction rules vary by country, by state or province, by business structure and by year, and they change. A suggestion from the Tax Deduction Finder is a prompt to investigate, not a claim you can file. Treat every output as a list of things to ask a qualified accountant about.",
          "Check the arithmetic. Language models are not calculators. They are reliable at structure and unreliable at long chains of multiplication, especially with percentages compounding over time. If a number matters, recompute it in a spreadsheet. Use these tools for the writing and the framing, and own the maths yourself.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "Give real figures rather than round ones. Tell it the currency, and say which country you are in — tax and savings conventions differ enough that the answer changes.",
        ],
        bullets: [
          "State your jurisdiction up front; it changes most tax and account-type answers",
          "Paste actual transaction lines into the categorizer instead of describing them",
          "For the rate calculator, include your unbillable hours and overheads or the number comes out low",
          "Ask it to show its working so you can check the figures",
        ],
      },
    ],
    faq: [
      {
        q: "Can I use the Profit & Loss Summary for my tax return?",
        a: "No. Use it to understand your position or to brief an accountant. A filed return needs figures reconciled against your actual books, which is a job for accounting software or an accountant.",
      },
      {
        q: "Is it safe to paste my bank transactions?",
        a: "Nothing is stored and there is no account. Even so, strip account numbers and names before pasting. The categorizer only needs the description and the amount.",
      },
      {
        q: "Why did it get a calculation wrong?",
        a: "Language models predict text, they do not compute. They are dependable for structure and shaky on long arithmetic. Always verify a figure you intend to rely on.",
      },
    ],
  },

  "hr-recruitment": {
    intro:
      "Hiring runs on documents: the job description, the screening questions, the offer, the onboarding plan, the review. Most of them follow a known shape, and most of them get written in a hurry by someone whose actual job is something else. These tools are for that writing — on both sides of the table, since the resume and cover letter tools serve the candidate, not the employer.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Job descriptions. Most JDs fail the same way: a wish list of twenty requirements that screens out good candidates and says nothing about the work. Asking for a draft and then cutting it is faster than starting from a blank page, and the draft usually separates must-haves from nice-to-haves more honestly than a hiring manager will.",
          "Interview questions. The Interview Question Generator is most useful when you push it past the obvious — ask for questions that probe a specific skill, or for follow-ups that catch a rehearsed answer. Behavioural questions are a solved format, and you do not need to reinvent them each time.",
          "The candidate side. Resume feedback and cover letters are genuinely helped here, because the common failures are structural: no measurable outcomes, duties listed instead of achievements, a letter that restates the resume. A tool that flags those is doing real work.",
          "Performance reviews and reference letters. The difficulty in both is tone — saying something critical without being brutal, or something positive without being hollow. A draft gives you a tone to adjust rather than a blank box to agonise over.",
        ],
      },
      {
        heading: "Where it falls down",
        body: [
          "Employment law is local and these tools do not know where you are. What you may legally ask a candidate, what you must include in a job advert, what notice and documentation a dismissal requires — all of it varies by country and often by state. Never use a generated interview question without checking it is lawful to ask where you are hiring.",
          "Bias does not get filtered out. A model trained on decades of job adverts has absorbed the patterns in them, including the gendered language and the inflated requirements that depress applications from under-represented candidates. Read every draft with that in mind, and strip the coded words it reaches for by default.",
          "A performance review written mostly by a tool is worse than a short one written by you. The employee can tell. Use it to find the words for feedback you have already decided to give — never to decide what the feedback should be.",
          "Do not paste a candidate's resume into any third-party tool without thinking about it. That is someone else's personal data, and in most jurisdictions you are the one responsible for how it is handled.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "The weakest inputs are the ones that describe a role by its title. Describe the work instead.",
        ],
        bullets: [
          "Say what the person will actually do in their first three months",
          "Give the salary band — it changes the tone of the whole advert",
          "For resume feedback, paste the job advert alongside the resume",
          "Ask it to cut requirements rather than add them",
        ],
      },
    ],
    faq: [
      {
        q: "Will a recruiter know my cover letter was AI-assisted?",
        a: "If you send the first draft unedited, very possibly — the rhythm is recognisable and the specifics are generic. Use it for structure, then put your own examples and your own voice in. That is the difference between a letter that reads as assisted and one that reads as automated.",
      },
      {
        q: "Can I use the Job Description Writer for a legally binding advert?",
        a: "Use it for the draft. Required statements, equal-opportunity wording and pay-transparency rules differ by jurisdiction and have to be checked by someone who knows yours.",
      },
      {
        q: "Should I paste a candidate's resume in?",
        a: "Prefer not to. If you do, remove name and contact details first. It is personal data and you are accountable for it.",
      },
    ],
  },

  ecommerce: {
    intro:
      "An online store is mostly text. Product descriptions, policies, the reply to a two-star review, the email that chases an abandoned cart — all of it has to be written, all of it affects conversion, and most of it gets written once and never revisited. These tools are aimed at that backlog.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Product descriptions at volume. One description is easy. Four hundred is the actual problem, and it is where stores give up and paste the manufacturer's copy — which is the same text every other retailer is using, and which search engines treat accordingly. Generating a distinct description from your own specifics is a real advantage here.",
          "Review responses. There is a known shape to a good reply to a bad review: acknowledge the specific problem, do not argue, say what you will do, move it off the public thread. Under pressure, people write defensive replies instead. A draft keeps you on the right side of that.",
          "Policy pages. Returns, shipping, FAQ — these are mostly boilerplate, customers genuinely read them, and vague wording generates support tickets. Getting a clear, complete version quickly is worth more than the writing time it saves.",
          "Cart recovery and promotions. Abandoned cart emails and flash sale copy follow well-understood persuasion patterns, and testing variants matters more than perfecting the first one. Generating five to test beats agonising over one.",
        ],
      },
      {
        heading: "Where it falls down",
        body: [
          "It will invent product attributes. Asked to make a description compelling, a model will happily add a material, a dimension or a certification you never mentioned. On a product page that is not a stylistic problem — in many jurisdictions it is a misleading claim, and it drives returns. Check every factual statement against the actual product.",
          "Your return and shipping policies are contractual. A generated policy is a starting draft, not a document to publish unread. Consumer law sets minimum return rights in most countries, and the generated version will not know which apply to you.",
          "Descriptions written from the same prompt converge. If you generate four hundred of them with one instruction, you get four hundred variations on one voice, which solves the duplicate-content problem but not the sameness problem. Vary the prompt by category, and edit the top sellers by hand.",
          "Never let a generated reply go out to a customer who is angry about something real. Read it. The failure mode is a reply that sounds polished and slightly evasive, which is worse than a short human apology.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "The quality of a product description is almost entirely determined by how much true detail you feed in.",
        ],
        bullets: [
          "Paste the full spec sheet rather than the product name",
          "Name the customer you are writing for — a gift buyer and a replacement buyer need different copy",
          "Tell it explicitly not to add features you have not listed",
          "For review replies, include the actual review text, not a summary of it",
        ],
      },
    ],
    faq: [
      {
        q: "Will AI-written product descriptions hurt my search rankings?",
        a: "Google judges the page, not the author. Unique, accurate, genuinely useful descriptions rank; thin or duplicated ones do not, whoever wrote them. The real risk is publishing hundreds unedited, which tends to produce thin pages.",
      },
      {
        q: "Can I publish the generated return policy as-is?",
        a: "No. Consumer protection law sets mandatory return rights that differ by country, and your policy cannot offer less than the statutory minimum. Use the draft, then have it checked.",
      },
      {
        q: "How do I stop every description sounding the same?",
        a: "Change the prompt per category rather than running one prompt across the catalogue, and rewrite your best sellers yourself. Those pages earn the attention.",
      },
    ],
  },

  "content-creators": {
    intro:
      "The constraint on a creator is almost never the editing or the camera. It is the blank page every few days, forever, while also doing the thumbnails, the newsletter, the pitch emails and the planning. These tools are for the written scaffolding around the thing you actually make.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Beating the blank page. The Video and Content Idea Generator is best used as a volume exercise — ask for thirty angles on a topic, discard twenty-eight, and find that two of them are things you would not have reached on your own. The hit rate is low by design and that is fine.",
          "Structure. A YouTube script that holds attention has a shape: a hook that states the payoff, a reason to stay, delivery, a close. A blog outline that ranks has a shape too. Getting that skeleton fast means you spend your time on the parts only you can do.",
          "The admin layer. Collaboration pitches, newsletter drafts, a month of content calendar — these are the tasks that quietly consume a creator's week and that nobody watches you do. Automating the first draft here costs you nothing in authenticity.",
          "Thinking through monetisation. The Monetization Strategy Advisor is useful less as an answer and more as a checklist of options you had not considered for your size and niche.",
        ],
      },
      {
        heading: "Where it falls down, and it matters more here than anywhere",
        body: [
          "Your voice is the product. For a retailer, generic copy is a minor cost. For a creator it is fatal — the reason an audience follows you rather than the next person is that you sound like yourself. A script you read verbatim from a generator will land flat, and regular viewers notice before you do.",
          "It cannot be current. Trends, platform changes, what happened this week — the model does not know, and will confidently fill the gap with something plausible and stale. Never take a trend recommendation at face value.",
          "Thumbnail concepts are descriptions, not designs. The tool suggests a composition; the execution, and whether it actually earns a click, is still yours.",
          "Platform rules shift constantly and the model does not track them. Monetisation thresholds, what gets demonetised, what the algorithm currently rewards — check the platform's own documentation rather than trusting a generated summary.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "The most useful habit is giving it your own material to imitate.",
        ],
        bullets: [
          "Paste a transcript of a video that did well and ask for the same voice",
          "Say who your audience is in specific terms, not demographics",
          "Ask for many options and pick, rather than one option and polish",
          "Rewrite every hook yourself — it is the highest-leverage line you have",
        ],
      },
    ],
    faq: [
      {
        q: "Will YouTube penalise an AI-assisted script?",
        a: "Assistance is not the issue; mass-produced, low-effort content is. A script you have shaped and perform yourself is ordinary creative work. Platforms do require disclosure for synthetic or altered media that could mislead, which is a separate matter from writing help.",
      },
      {
        q: "How do I keep it sounding like me?",
        a: "Give it samples of your own writing and ask it to match, then rewrite the opening and closing by hand. Those are the parts an audience recognises.",
      },
      {
        q: "Are the trend suggestions current?",
        a: "No. Treat anything time-sensitive as unverified and check it on the platform itself before you build a video around it.",
      },
    ],
  },

  productivity: {
    intro:
      "Most productivity advice fails for a boring reason: the system does not survive contact with a real week. These tools are small and practical — turning a messy list into an ordered day, getting an awkward email written, breaking a goal into steps you will actually take.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Prioritising when you cannot. The AI Daily Planner is most useful on the days you are too scattered to think — dump everything in, let something else impose an order, and start. The order does not need to be optimal; it needs to exist so you stop deliberating.",
          "Email you are avoiding. Chasing an invoice, declining an invitation, replying to something that annoyed you. The Professional Email Drafter is for the messages that sit unanswered for three days because the first sentence is hard.",
          "Turning a vague goal into steps. A goal like get fit or learn Spanish fails because it has no next action. The SMART Goal Action Planner is a forcing function for specificity, which is the part people skip.",
          "Reflection with a structure. A weekly review works when there are prompts. Having the questions ready removes the excuse.",
        ],
      },
      {
        heading: "Where it falls down",
        body: [
          "It does not know your constraints. It does not know you have childcare at four, that your focus collapses after lunch, or that the task you listed as one line is actually three days of work. A generated schedule is a suggestion from something with no knowledge of your life — rearrange it freely.",
          "It will underestimate everything. Ask for a plan and you will get optimistic durations, because the training data is full of optimistic plans. Assume most estimates are low and build in slack.",
          "A habit system is not a habit. The Habit Tracker produces a sensible design; whether you do it on day eleven is a separate problem that no tool solves. Beware the trap of planning as a substitute for doing.",
          "Nothing persists between sessions. There is no account and no memory, so it cannot track your streak or remember last week's review. Keep the output somewhere of your own if you want continuity.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "The difference between a useless plan and a usable one is how much reality you put in.",
        ],
        bullets: [
          "Give your fixed commitments and your actual energy pattern through the day",
          "Say how many hours you genuinely have, not how many you wish you had",
          "Ask for a plan with fewer items than you think you can do",
          "For emails, say what outcome you want and how direct you are willing to be",
        ],
      },
    ],
    faq: [
      {
        q: "Does it remember my tasks between visits?",
        a: "No. There is no account and nothing is stored, so each session starts fresh. Copy anything you want to keep into your own notes or calendar.",
      },
      {
        q: "Why is the schedule always too ambitious?",
        a: "Models are trained on plans as written, which are consistently optimistic. Tell it to assume tasks take fifty percent longer, or simply cut the list.",
      },
      {
        q: "Is it safe to paste work details into the email drafter?",
        a: "Nothing is stored, but avoid confidential or client-identifying material as a matter of habit. Describe the situation rather than pasting the thread.",
      },
    ],
  },

  travel: {
    intro:
      "Travel businesses sell an experience nobody can touch before they buy, which makes the writing unusually load-bearing. The itinerary, the property description, the reply to a bad review and the answer to a visa question all do real commercial work. These tools are aimed at that copy, and at the planning behind it.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Itineraries as a first draft. Asking for a day-by-day plan for a destination gets you a sensible skeleton — the obvious sights in a workable order with realistic pacing. For a traveller that is a useful starting point. For an agent it is a frame to replace with the operators you actually use.",
          "Property and tour descriptions. Hotel and tour copy has a known job: convey the feel of a place and answer the practical question underneath. Generating variants for different audiences — families, couples, business travellers — from the same facts is quick and genuinely useful.",
          "Review responses. Hospitality lives on public ratings, and the reply matters as much as the review because future guests read both. A measured draft is a good defence against replying while annoyed.",
          "Destination guides and seasonal campaigns. Long-form guides are a real acquisition channel for booking sites, and they are slow to write. The structure is the part that is safely automated.",
        ],
      },
      {
        heading: "Where it falls down, and some of this is serious",
        body: [
          "Visa and entry requirements are the dangerous one. Rules change constantly, depend on the traveller's nationality as much as the destination, and getting them wrong means someone is turned away at a border. Treat the Visa and Travel FAQ output as a list of topics to verify, never as an answer. Point travellers at the official government source every time.",
          "Everything factual may be out of date. Opening hours, ticket prices, whether a restaurant still exists, whether a route still runs — the model is working from training data of uncertain vintage and will state closures and prices with total confidence. Verify anything a customer will act on.",
          "It invents plausible places. Ask for hidden gems and you will sometimes get a restaurant or viewpoint that does not exist, described convincingly. This is the single most common failure in travel content, and it is embarrassing in a published guide.",
          "Safety, health and insurance guidance should not come from here. Vaccination requirements and travel advisories are official-source material.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "Specificity in, specificity out — and then check the specifics.",
        ],
        bullets: [
          "Give the traveller's nationality, budget, pace and dates, not just the destination",
          "Ask for the type of place rather than named venues, then fill in real ones yourself",
          "For property copy, paste the amenity list instead of describing it",
          "Verify every opening time, price and entry rule before it reaches a customer",
        ],
      },
    ],
    faq: [
      {
        q: "Can I rely on the visa answers?",
        a: "No. Entry rules depend on nationality, purpose and date, and they change without much warning. Use the output to know what to ask, then confirm with the destination's official immigration source.",
      },
      {
        q: "Why did it recommend a restaurant that has closed?",
        a: "The model has no live data and no way to know what has shut. Check every named venue before publishing or sending an itinerary.",
      },
      {
        q: "Are the itineraries good enough to sell?",
        a: "As a frame, yes. As a product, not without your own operators, timings and local knowledge — which is the part a customer is actually paying you for.",
      },
    ],
  },

  fitness: {
    intro:
      "Coaching is mostly communication. The programme matters, but so do the check-in message, the class description that fills a slot, and the intake form that surfaces an injury before it becomes a problem. These tools handle the writing around the training.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Client-facing writing at volume. A coach with thirty clients owes thirty progress summaries and thirty check-in messages. The thinking is yours; the drafting is repetitive, and that is the part worth speeding up.",
          "Programme scaffolding. The Workout Plan Builder produces a sensible structure — split, progression, volume — for a stated goal and experience level. For a qualified coach that is a starting template to adjust. The structure is rarely the hard part of your job anyway.",
          "Intake and assessment forms. Good onboarding asks about injury history, medication, previous training and actual availability. Getting a thorough questionnaire quickly means you ask the questions you would otherwise forget.",
          "Marketing copy. Class descriptions, challenge campaigns, promotional emails and social posts are high-volume, low-stakes writing where speed matters more than polish.",
        ],
      },
      {
        heading: "Where it falls down, and the limit is a hard one",
        body: [
          "This is not medical advice and it has no idea who is reading. It does not know about the client's disc injury, their blood pressure, their pregnancy or the medication they are on. A generated plan assumes a healthy adult with no contraindications, and that assumption is wrong often enough to matter. Any plan must be screened by a qualified professional against the individual in front of you.",
          "Nutrition is the sharper edge of the same problem. Macro targets and meal plans intersect with allergies, eating disorder history, diabetes and medication interactions. In many jurisdictions prescribing individualised nutrition is a regulated activity that personal trainers are not licensed to perform. Know where your scope ends.",
          "Calorie and macro arithmetic should be checked. These are multi-step calculations, which is where language models are least reliable.",
          "Motivational copy generated at scale starts to sound identical, and clients who get the same cadence of encouragement every week stop reading it.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "Treat it as a drafting assistant working from information you have already gathered properly.",
        ],
        bullets: [
          "State equipment available, training age, session length and frequency",
          "Name limitations explicitly — it will not ask about them",
          "Give real numbers for progress reports rather than a summary",
          "Screen every plan yourself before it reaches a client",
        ],
      },
    ],
    faq: [
      {
        q: "Can I give a client the generated workout plan directly?",
        a: "Not unscreened. It assumes a healthy adult with no contraindications and knows nothing about the person's injuries, conditions or medication. Review and adapt it, as you would any template.",
      },
      {
        q: "Is the nutrition guidance safe?",
        a: "It is general information. It cannot account for allergies, medical conditions or eating disorder history, and individualised nutrition advice is regulated in many places. Refer out when it is beyond your scope.",
      },
      {
        q: "Are the calorie numbers accurate?",
        a: "Treat them as rough. Multi-step arithmetic is a known weakness — recalculate anything a client will follow.",
      },
    ],
  },

  event: {
    intro:
      "Events are a logistics problem wrapped in a communication problem. The run-of-show, the vendor emails, the sponsorship pitch and the thank-you notes all have to be written, usually at once, usually while something else is on fire. These tools take the first pass at the paperwork.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Checklists and run-of-show. The real value of a minute-by-minute schedule is that writing it forces you to notice the gaps — who is setting up at six, how long the changeover actually takes. A generated version surfaces the standard items so you can concentrate on the ones specific to your event.",
          "Vendor and supplier emails. Briefing a caterer or chasing a venue is routine correspondence with a clear structure, and there is a lot of it. This is straightforwardly time saved.",
          "Proposals and sponsorship pitches. Both follow a recognisable shape — the offer, the audience, the deliverables, the price. Getting the skeleton quickly means your effort goes into the numbers and the specifics that win the work.",
          "Invitations, promotion and thank-you notes. High volume, formulaic, and genuinely tedious to write individually.",
        ],
      },
      {
        heading: "Where it falls down",
        body: [
          "Timings will be optimistic. Generated schedules consistently underestimate turnaround, queueing and the fact that people do not move between rooms promptly. Add buffer everywhere, especially around catering and anything involving a stage change.",
          "It does not know your venue. Load-in restrictions, lift capacity, noise curfews, where the power is — all of this decides whether a plan is possible, and none of it is in the model. The run-of-show is a template until someone who has seen the room has gone through it.",
          "Permits, licences and insurance are jurisdiction-specific. Alcohol licensing, capacity limits, temporary event notices, public liability requirements — a checklist that mentions them is a prompt to investigate, not confirmation you have complied.",
          "A sponsorship pitch is only as good as its numbers. If you let it fill in attendance figures or audience demographics, it will invent credible-looking ones. Supply your real data.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "The more constraints you give, the less of the plan you have to throw away.",
        ],
        bullets: [
          "State guest count, venue type, start and end times, and your hard curfew",
          "Say which elements are fixed and which are flexible",
          "Ask for a schedule with built-in buffer rather than a tight one",
          "Give real attendance and audience data for any sponsorship document",
        ],
      },
    ],
    faq: [
      {
        q: "Can I use the Event Day Checklist as my only checklist?",
        a: "Use it as a base and add everything specific to your venue, your suppliers and your event. The generic items are the easy ones; the ones that catch people out are local.",
      },
      {
        q: "Does it cover permits and licensing?",
        a: "Only in general terms. Requirements depend entirely on where you are and what you are running. Confirm with your local authority and your venue.",
      },
      {
        q: "Why is the schedule always too tight?",
        a: "Generated timings assume everything runs to plan and people move promptly. Neither is true at events. Add buffer, particularly around food and stage changes.",
      },
    ],
  },

  construction: {
    intro:
      "Construction runs on documents that have to be exact: bids, change orders, safety plans, progress reports, closeout paperwork. Most of it gets written in the evening by someone who spent the day on site. These tools take the first draft of the paperwork so the writing stops being the bottleneck.",
    sections: [
      {
        heading: "What these tools are good at",
        body: [
          "Bid proposals. A bid is largely structure — scope, exclusions, assumptions, schedule, terms — and the exclusions are where contractors lose money by forgetting to write something down. A thorough template prompts you to state what is not included, which is the clause that protects you later.",
          "Change orders. The commercial damage from a change order usually comes from it being verbal or vague, not from the change itself. Getting formal documentation written quickly makes it far likelier it actually gets written.",
          "Progress reports and client updates. Clients who get a clear weekly update make fewer anxious phone calls. The content is yours; the formatting is repetitive.",
          "Subcontractor scope emails. Ambiguity about who is doing what is a recurring source of dispute, and a clear scope email is cheap insurance.",
        ],
      },
      {
        heading: "Where it falls down, and the safety point is not negotiable",
        body: [
          "A generated safety plan is a template, not a compliant document. Site safety is governed by specific regulations that vary by country, state and sometimes municipality, and a real plan has to reflect the actual hazards of the actual site. Describing output as OSHA-compliant is a claim no generator can make for you. Have a competent person — in the regulatory sense — review and complete it, and never substitute a generated plan for a site-specific risk assessment.",
          "Contract language carries liability. Bids, change orders and warranty letters are legal instruments. Payment terms, retention, limitation of liability and dispute clauses are jurisdiction-specific and have a real cost when they are wrong. Have your standard terms drafted by a construction lawyer once, then reuse them.",
          "Cost estimates are yours. The model has no current material or labour prices and no knowledge of your local market. It can format and explain a breakdown; it cannot price work, and any figure it offers unprompted is invented.",
          "Building codes and permit requirements are local and change. Treat any mention of them as a reminder to check with your local authority.",
        ],
      },
      {
        heading: "Getting better output",
        body: [
          "Give it your numbers and your scope. Its job is presentation, not pricing.",
        ],
        bullets: [
          "Paste your actual line items and let it format the breakdown",
          "Be explicit about exclusions — ask it to list what is not covered",
          "State the project type, site conditions and jurisdiction for anything safety-related",
          "Have a lawyer settle your standard contract wording once, then reuse it",
        ],
      },
    ],
    faq: [
      {
        q: "Is the generated safety plan OSHA-compliant?",
        a: "No tool can make that guarantee. It produces a template covering common requirements. Compliance depends on your jurisdiction and the specific hazards of your site, and the plan must be reviewed and completed by a competent person.",
      },
      {
        q: "Can I send the bid proposal to a client as-is?",
        a: "Review the commercial terms first. Scope and exclusions need your judgement, and payment, retention and liability clauses should be based on wording a construction lawyer has approved for your jurisdiction.",
      },
      {
        q: "Will it estimate costs for me?",
        a: "No. It has no current pricing and no knowledge of your local market. Supply your own figures — it formats and explains the breakdown.",
      },
    ],
  },
};
