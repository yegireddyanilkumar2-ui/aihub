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
};
