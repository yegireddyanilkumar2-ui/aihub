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
};
