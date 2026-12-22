// Centralized SEO metadata for every industry page
export const industrySEO: Record<string, { title: string; description: string; keywords: string[] }> = {
  "real-estate": {
    title: "Free AI Tools for Real Estate Agents & Investors",
    description:
      "10 free AI tools for real estate professionals. Write property listings, draft offer letters, analyze rent vs buy, generate client emails, and calculate investment ROI. No login required.",
    keywords: [
      "real estate AI tools", "AI property listing writer", "real estate email templates AI",
      "offer letter generator", "rent vs buy calculator AI", "free AI for realtors",
      "property description generator", "real estate agent AI tools", "AI home listing description",
      "neighborhood summary generator",
    ],
  },
  "education": {
    title: "Free AI Tools for Students & Teachers",
    description:
      "10 free AI tools for students and educators. Summarize notes, generate quizzes, write essay outlines, create flashcards, format citations, and plan study schedules. No signup needed.",
    keywords: [
      "AI tools for students", "free AI study tools", "note summarizer AI", "quiz generator AI",
      "essay outline generator", "flashcard maker AI", "citation formatter AI",
      "AI for education", "study schedule maker", "free AI homework helper",
    ],
  },
  "restaurant": {
    title: "Free AI Tools for Restaurant & Food Business Owners",
    description:
      "10 free AI tools for restaurant owners and food businesses. Write menu descriptions, scale recipes, respond to reviews, plan seasonal menus, estimate food costs, and train staff. Free forever.",
    keywords: [
      "restaurant AI tools", "menu description writer AI", "food cost calculator AI",
      "recipe scaler AI", "restaurant review response AI", "catering proposal generator",
      "free AI for restaurants", "daily special social media post AI", "staff training script AI",
    ],
  },
  "marketing": {
    title: "Free AI Tools for Marketing & Social Media",
    description:
      "10 free AI tools for marketers. Generate social media captions, write ad copy, plan campaigns, create press releases, build hashtag strategies, and draft influencer outreach emails.",
    keywords: [
      "AI marketing tools free", "social media caption generator", "ad copy writer AI",
      "hashtag generator AI", "email campaign writer AI", "press release generator AI",
      "influencer outreach email AI", "brand bio generator", "marketing campaign planner AI",
    ],
  },
  "healthcare": {
    title: "Free AI Tools for Healthcare & Personal Wellness",
    description:
      "10 free AI wellness tools. Decode medical terms, organize symptoms, plan workouts, analyze nutrition, create medication schedules, and get mental health check-in support. Educational use only.",
    keywords: [
      "medical term explainer AI", "symptom journal AI", "free workout planner AI",
      "nutrition analyzer AI", "mental health check-in AI", "medication schedule organizer",
      "doctor appointment prep AI", "sleep advisor AI", "stress relief AI tool",
    ],
  },
  "legal": {
    title: "Free AI Tools for Legal Documents & Compliance",
    description:
      "10 free AI legal tools. Simplify contracts, generate privacy policies, draft NDAs, write dispute letters, create terms of service, and summarize lease agreements in plain English.",
    keywords: [
      "free AI legal tools", "contract simplifier AI", "privacy policy generator AI",
      "NDA generator free", "terms of service generator AI", "lease agreement summarizer AI",
      "cease and desist letter AI", "dispute letter writer AI", "IP rights explainer AI",
    ],
  },
  "finance": {
    title: "Free AI Tools for Finance & Accounting",
    description:
      "10 free AI finance tools. Analyze your budget, generate invoices, find tax deductions, plan debt payoff, calculate emergency funds, and create profit & loss summaries. No login needed.",
    keywords: [
      "free AI finance tools", "budget analyzer AI", "invoice generator AI", "tax deductions finder AI",
      "debt payoff planner AI", "emergency fund calculator AI", "freelance rate calculator AI",
      "profit and loss AI", "expense categorizer AI", "investment explainer AI",
    ],
  },
  "hr-recruitment": {
    title: "Free AI Tools for HR & Recruitment Professionals",
    description:
      "10 free AI HR tools. Analyze resumes, write job descriptions, generate interview questions, build cover letters, create onboarding checklists, and write performance reviews.",
    keywords: [
      "AI HR tools free", "resume analyzer AI", "job description writer AI",
      "interview questions generator", "cover letter builder AI", "salary negotiation script AI",
      "onboarding checklist AI", "performance review writer AI", "reference letter generator AI",
    ],
  },
  "ecommerce": {
    title: "Free AI Tools for E-commerce & Online Retail",
    description:
      "10 free AI tools for e-commerce sellers. Write product descriptions, respond to reviews, create FAQ pages, generate abandoned cart emails, write shipping policies, and plan loyalty programs.",
    keywords: [
      "ecommerce AI tools free", "product description writer AI", "abandoned cart email AI",
      "FAQ generator AI", "flash sale announcement AI", "shipping policy generator AI",
      "loyalty program description AI", "customer review response AI", "upsell script AI",
    ],
  },
  "content-creators": {
    title: "Free AI Tools for Content Creators & Influencers",
    description:
      "10 free AI tools for YouTubers, bloggers, podcasters & influencers. Write YouTube scripts, plan content calendars, generate video ideas, write newsletters, and find monetization strategies.",
    keywords: [
      "AI tools for YouTubers", "YouTube script writer AI", "content calendar generator AI",
      "video ideas generator AI", "podcast outline AI", "blog post outline AI",
      "newsletter writer AI", "thumbnail concept generator AI", "creator monetization strategy AI",
    ],
  },
  "productivity": {
    title: "Free AI Tools for Personal Productivity & Life Planning",
    description:
      "10 free AI productivity tools. Create daily plans, draft emails, plan travel itineraries, design morning routines, build habit trackers, set SMART goals, and get personalized reading lists.",
    keywords: [
      "AI productivity tools free", "daily planner AI", "email drafter AI", "travel itinerary planner AI",
      "SMART goal planner AI", "habit tracker AI", "morning routine designer AI",
      "weekly review template AI", "decision maker AI tool", "reading list generator AI",
    ],
  },
  // These four industries shipped without SEO entries, so every one of them
  // rendered the generic "Industry AI Tools | AIHub" fallback from the layout.
  "travel": {
    title: "Free AI Tools for Travel Agents & Tour Operators",
    description:
      "10 free AI tools for travel professionals. Build itineraries, write hotel and tour descriptions, draft destination guides, answer visa questions, and write seasonal promotions. No login required.",
    keywords: [
      "AI tools for travel agents", "itinerary generator AI", "tour package description writer",
      "destination guide generator", "travel newsletter AI", "free AI for tour operators",
      "hotel description generator", "travel social media content AI", "visa FAQ generator",
      "seasonal travel promo copy",
    ],
  },
  "fitness": {
    title: "Free AI Tools for Personal Trainers & Gyms",
    description:
      "10 free AI tools for fitness professionals. Build workout plans, write nutrition guides, draft client progress reports, create class descriptions, and plan challenge campaigns. No signup needed.",
    keywords: [
      "AI tools for personal trainers", "workout plan generator", "nutrition guide AI",
      "client progress report template", "gym promotion email AI", "fitness social media content",
      "class description writer", "wellness blog post generator", "coaching script AI",
      "fitness challenge campaign planner",
    ],
  },
  "event": {
    title: "Free AI Tools for Event Planners & Organisers",
    description:
      "10 free AI tools for event professionals. Draft run-of-show schedules, write invitations, pitch sponsors, approach vendors, build event checklists, and script your emcee. No account needed.",
    keywords: [
      "AI tools for event planners", "run of show generator", "event invitation copy AI",
      "sponsorship pitch generator", "vendor outreach email AI", "event proposal template",
      "emcee script generator", "event checklist AI", "post-event thank you letter",
      "event social media promo",
    ],
  },
  "construction": {
    title: "Free AI Tools for Builders & Construction Firms",
    description:
      "10 free AI tools for construction professionals. Write bid proposals, draft safety plans, produce progress reports, issue change orders, and prepare closeout documents. No login required.",
    keywords: [
      "AI tools for construction", "bid proposal generator", "construction safety plan AI",
      "progress report template", "subcontractor email generator", "change order writer",
      "pre-construction checklist", "cost estimate generator", "construction closeout report",
      "warranty letter template",
    ],
  },
};
