import bloomieImage from "@/assets/bloomie-logo.png";
import vibestackImage from "@/assets/vibestack-preview.jpg";
import sallyImage from "@/assets/sally-preview.jpg";
import proxyImage from "@/assets/proxy-preview.jpg";
import syncuImage from "@/assets/syncu-preview.png";
import careerpassImage from "@/assets/careerpass-preview.png";
import targettImage from "@/assets/targett-preview-new.png";
import nyscImage from "@/assets/nysc-preview.png";


export interface Project {
  name: string;
  tags: string[];
  link: string;
  image: string;
  isLive: boolean;
  overview: string;
  problem?: string;
  whatIDid?: string;
  strategy?: string[];
  outcome?: string[];
  stack?: string;
  responsibilities?: string[];
  achievements?: string[];
  summary?: string;
  sections?: ProjectSection[];
}

export interface ProjectSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
  notes?: string[];
}

export const getProjectSections = (project: Project): ProjectSection[] => {
  const sections: ProjectSection[] = project.sections ?? [
    { title: "What it is", paragraphs: project.overview.split("\n\n") },
    { title: "The problem", paragraphs: project.problem?.split("\n\n") },
    { title: "What I did", paragraphs: project.whatIDid?.split("\n\n") ?? project.responsibilities },
    { title: "The strategy", paragraphs: project.strategy },
    { title: "Outcome", items: project.outcome ?? project.achievements },
    { title: "Stack and tools", paragraphs: project.stack ? [project.stack] : undefined },
  ];
  return sections.filter((section) => (section.paragraphs?.length ?? 0) + (section.items?.length ?? 0) > 0);
};

export const proxyMedicine: Project = {
  name: "ProxyMedicine",
  tags: ["Telehealth", "HealthTech"],
  link: "https://www.prxy.health",
  image: proxyImage,
  isLive: true,
  overview:
    "ProxyMedicine is a telehealth platform that combines asynchronous care with AI features running in production inside a regulated clinical service. It covers AI-assisted diagnosis suggestions, prescription refills, lab requests and live consultations.",
  problem:
    "I was asked to improve conversion. Patients were dropping out along the route to care, and bringing in more traffic would not fix that on its own. I needed to understand where people were leaving and what we were asking them to do before they could see a clinician.\n\nThe service also runs in a regulated setting. Any change to onboarding still had to support the identity checks and health information needed for clinical review.",
  whatIDid:
    "I took ProxyMedicine from concept to production and still own the product. It is a live clinical service, not an AI prototype. The LLM features sit alongside prescription refills, lab requests and live consultations.\n\nI write the PRDs, user stories and acceptance criteria, then work with clinicians and engineers on how those flows should work. I also work alongside legal to keep the service LegitScript compliant and HIPAA aligned.\n\nFor the conversion work, I reviewed the traffic, rebuilt acquisition and onboarding mobile first, moved identity verification and health profile completion to after checkout, and planned the subscription and pricing changes with engineering.",
  strategy: [
    "I started with how people were actually using the service, not with a new feature list.",
    "About 80% of traffic was mobile, mainly iOS. That told me the mobile journey needed to be the starting point. I rebuilt acquisition and onboarding for that experience instead of making people work through a desktop flow on their phone.",
    "I moved identity verification and health profile completion to immediately after checkout. I did not remove those steps. I changed when we asked for them, so patients could pay before completing the information needed for care. That improved completion and reduced the delay before clinical review without adding a new feature.",
    "I worked on subscriptions and pricing with engineering because the payment flow was part of the same problem. I also ran A/B tests on core tasks to check whether people could complete them, rather than judging the changes by how the screens looked.",
  ],
  outcome: [
    "2,060+ patients",
    "1,072 refill requests",
    "17 live consultations",
    "Now running 25 to 30+ clinical encounters daily",
    "Monthly consultations went from 2x in month 1 to 4.5x in 90 days",
    "Paid orders grew 4.6x in 90 days, from 98 a month in August 2026 to 455 in October and 505 in November",
    "Paid conversion grew from 3.6% to 11.2% of visitors",
    "40% lift in post-launch user satisfaction from A/B tests on core task completion flows",
    "Contributed to healthcare IP later licensed for $120,000, which became the foundation of StatWell MD",
  ],
  stack: "Cursor, Claude, Figma, Trello, Amplitude, Google Ads, GitHub, Mailchimp, Meta, Lovable.",
};

export const targett: Project = {
  name: "Targett",
  tags: ["AI Search", "SEO"],
  link: "https://targett-ai.lovable.app",
  image: targettImage,
  isLive: false,
  overview:
    "Targett is an AI search visibility platform that helps businesses assess website readiness, track brand mentions across AI providers, inspect answers and cited sources, and identify practical content improvements.",
  summary:
    "Targett is an AI search visibility platform with 41 registered accounts, 123 completed website scans across 43 domains, and 1,004 recorded AI-provider checks. Product improvements include approximately 97.5% lower optimized landing-page image weight, clearer ranking outcomes, and evidence-linked content actions.",
  stack: "Lovable, Stripe, Resend, GitHub, WordPress, prompt and context engineering.",
  sections: [
    {
      title: "Overview",
      paragraphs: [
        "Making AI search visibility measurable and actionable.",
        "Targett is an AI search visibility platform that helps businesses assess website readiness, track brand mentions across AI providers, inspect answers and cited sources, and identify practical content improvements.",
        "It connects website analysis, brand tracking, recommendations, and content tools in one product.",
      ],
    },
    {
      title: "The challenge",
      paragraphs: [
        "A technically strong website can still be absent from AI recommendations. Businesses need more than a score. They need to understand what was checked, what the AI actually said, and what they can investigate or improve next.",
        "Targett needed to distinguish website readiness from actual brand visibility, make its measurements more accountable, and connect results to useful actions.",
        "The public landing page also needed lighter assets without changing its visual presentation.",
      ],
    },
    {
      title: "The approach",
      paragraphs: [
        "The work focused on three priorities.",
        "Trustworthy measurement. Distinguish successful checks, genuine non-mentions, and failed checks, and compare equivalent observations.",
        "Actionable evidence. Connect inspectable AI answers and cited sources to question review and content-drafting actions.",
        "Loading efficiency. Optimize landing-page images and load core authenticated pages only when needed.",
      ],
    },
    {
      title: "Measured results",
      paragraphs: ["Targett's account and product records show these cumulative totals as of 9 December 2026."],
      items: [
        "41 registered accounts",
        "39 accounts that completed onboarding",
        "41 accounts with at least one completed scan",
        "123 completed website scans",
        "43 distinct domains successfully scanned",
        "2,604 pages processed across completed scans",
        "94 tracked questions",
        "1,004 recorded AI-provider checks",
        "3 accounts with AI-provider checks",
        "11 content records",
        "9 content records marked published",
        "Approximately 97.5% lower optimized landing-page image weight, from approximately 830 KiB to 21 KiB at the same display sizes",
      ],
      notes: [
        "These are cumulative recorded totals, not growth rates. Accounts may include internal or test accounts. Pages can be processed more than once across scans, and recorded AI checks include unsuccessful attempts.",
        "Content marked published is a stored status, not an independent verification of every live article.",
        "The image figure is a reduction in image data, not a measured 97.5% improvement in loading speed.",
      ],
    },
    {
      title: "Reported discoverability outcome",
      paragraphs: [
        "PR center tech reported a 36% increase in discoverability.",
        "This is a user-reported outcome. The baseline, comparison period, metric definition and calculation have not yet been confirmed, so it is not presented as independently verified.",
      ],
    },
    {
      title: "Delivered capabilities",
      paragraphs: [
        "Brand-mention tracking across three AI providers. Centralized checks across ChatGPT, Perplexity and Gemini, with model and search-mode information so users can understand what each observation represents. API-based checks are not presented as identical to the consumer assistant experiences.",
        "More accountable ranking reports. Failed AI checks are separated from successful answers that do not mention a brand. Trend comparisons use matching questions, models and search modes, rather than mixing unlike samples.",
        "Brand identity beyond the domain. Editable brand names and aliases let tracking recognize a business by its actual identity, not just a name derived from its URL. For example, prxy.health can be identified as Proxymedicine or Proxy Medicine.",
        "Evidence connected to next actions. Answer summaries show recommended brands, cited sources where available, and suggested next steps. Users can review tracked questions or begin a content draft around a specific question. These suggestions guide investigation rather than proving why an AI provider selected a competitor.",
        "On-demand loading across six core pages. Dashboard, Settings, Content, Insights, Tracking and Recommendations load on demand, keeping their page code out of the initial landing-page load.",
      ],
    },
    {
      title: "Takeaway",
      paragraphs: [
        "Targett combines recorded early adoption with a measurable reduction in landing-page image weight. The product separates website readiness from actual brand mentions and connects AI-answer evidence to practical next actions.",
        "Its demonstrated outcomes are cumulative product usage and reduced image data. The reported discoverability improvement is presented separately, while the delivered capabilities show how the product supports more accountable visibility analysis.",
      ],
    },
    { title: "Stack and tools", paragraphs: ["Lovable, Stripe, Resend, GitHub, WordPress, prompt and context engineering."] },
  ],
};

export const sally: Project = {
  name: "Sally",
  tags: ["AI", "Personal Branding"],
  link: "https://heysally.app",
  image: sallyImage,
  isLive: false,
  overview:
    "Sally is an AI personal brand manager. You share your day with a quick voice note or a line of text, and Sally turns it into on-brand posts that sound like you, then schedules and publishes them across LinkedIn and TikTok so you stay consistently visible.",
  problem:
    "People have things to say about their work, but turning those moments into posts and keeping up with publishing takes time. A tool that generates text still leaves the person to schedule and publish it. It also needs to remember their voice instead of starting again every time.",
  whatIDid:
    "I built and launched Sally on June 11, 2026 using AI tooling. By December 9, it had 54 members with no paid acquisition. I designed a voice-first setup that lets people see value before signing up, then built the flow from sharing a work story to drafting and publishing a post.\n\nI shipped the LinkedIn and TikTok developer app integrations, Paddle billing and Resend lifecycle email. I also launched Naira payments with Monnify for the Nigerian market, including recurring billing, discount codes and safeguards against wrong charges.\n\nI worked on long-term memory using pgvector and specified an MCP server so external AI agents could use Sally directly. I also built LinkedIn Wrapped: shareable recap cards made in the browser without storing anyone's data, with a dashboard to see how people move through it.",
  strategy: [
    "I started with publishing and billing. A tool that writes well but cannot publish or charge is a demo. LinkedIn, TikTok, Paddle and Resend went in early so the product could support the full journey, not just generate a post.",
    "I used pgvector for long-term memory because a personal brand manager should not forget the person between sessions. The point was to carry context forward over months, rather than asking someone to explain who they are each time.",
    "I specified the MCP server so external agents could drive Sally directly. That gives people a way to use it from another AI workflow instead of always coming back to the app.",
    "I let people try the voice-first setup before signup. By December 9, 57% of members had used chat and 43% had shared a real work story. The drafting pipeline turned 63 stories into 180 LinkedIn and TikTok drafts, with 121 published.",
    "First-week activation reached 59%, but 30-day retention was 6%. Getting people started was not the same as getting them to come back. I responded with consent-based story reminders, a value-first first-post setup and LinkedIn Wrapped. I am not claiming those changes have improved retention yet.",
  ],
  outcome: [
    "June 11 to December 9, 2026: 54 members in about 6 months with no paid acquisition",
    "31 members (57%) used Sally chat, sending 478 messages",
    "23 members (43%) shared work stories, with 63 stories in total",
    "18 members (33%) connected LinkedIn or TikTok",
    "180 posts drafted and 121 published (67%)",
    "9 members published through Sally, averaging about 13 posts each",
    "2 paying accounts so far",
    "59% first-week activation and 6% 30-day retention",
  ],
    stack: "AI tooling, LinkedIn and TikTok developer APIs, Paddle, Monnify, Resend, pgvector, MCP.",
};

export const projectsData: Project[] = [
  sally,
  {
    name: "Bloomie AI",
    tags: ["EdTech"],
    link: "https://learn.bloomie.com",
    image: bloomieImage,
    isLive: true,
    overview:
      "Bloomie AI is a personalized learning platform for children, using AI to deliver adaptive lessons and engaging progress dashboards.",
    problem:
      "Bloomie needed to work for children and parents at the same time. A child needs lessons they can stay engaged with. A parent needs to see how the child is progressing. If either side is missing, the learning experience is incomplete.",
    whatIDid: "I led Bloomie AI as Product Manager and launched it for children aged 3 to 12 and their parents. The product combines adaptive lessons for the child with progress dashboards for the parent.\n\nMy focus was on making those two parts work together: learning that responds to the child, and a clear view of progress for the parent.",
    strategy: [
      "I treated the parent dashboard as part of the product, not an extra reporting screen. The child and parent needed different things from the same learning activity, so both experiences mattered.",
    ],
    outcome: ["500+ users in 2 months", "80% adoption of the AI tool"],
    stack: "AI adaptive lessons, progress dashboards.",
  },
  proxyMedicine,
  {
    name: "VibeStack",
    tags: ["AI Design", "DevTools"],
    link: "https://vibestacks.pro",
    image: vibestackImage,
    isLive: false,
    overview:
      "VibeStack is a design-system generator and prompt workspace for vibe coders. In one prompt it mixes 200k+ icons, curated palettes, font pairings, atmospheres and layout styles into a cohesive theme you can drop into any AI-built app, so prototypes stop looking generic.",
    problem:
      "AI tools can produce a working app quickly, but the designs often look alike. I wanted a way to give the builder a clear set of design choices, instead of accepting the same default colours, fonts and layouts every time.",
    whatIDid: "I took VibeStack from zero to a live product on my own, using AI agents for research, prototyping and production code. I worked on discovery, positioning, pricing experiments, onboarding and growth loops myself.\n\nThe product brings 200k+ icons, palettes, font pairings, atmospheres and layout styles into one theme from a single prompt. The goal was to give an AI builder a consistent design direction it could apply across an app.",
    strategy: [
      "AI tooling was my build method. I used agents for research, prototypes and production code, while keeping the product decisions with me. That let me take the idea through to a live product on my own.",
      "I kept discovery, positioning, pricing and onboarding together. When I tested pricing, I could also change the onboarding around it without waiting for a handoff. The design choices went into a single theme so the output would work together, rather than becoming a list of unrelated suggestions.",
    ],
    outcome: [
      "Shipped from zero to a live product solo",
      "200k+ icons, curated palettes, font pairings and layout styles in one generated theme",
    ],
    stack: "AI coding agents, Lovable.",
  },
  targett,
  {
    name: "NYSC Attendance System",
    tags: ["GovTech", "Attendance"],
    link: "https://mykopa.app",
    image: nyscImage,
    isLive: false,
    overview:
      "An NYSC check-in and clearance platform that replaces a paper process with QR check-in, notifications and admin tooling.",
    problem:
      "NYSC check-in and clearance ran on paper. People had to queue, records could get lost, and staff did not have a clear view of what was happening. Moving the same paper form online would not address all of that. The check-in process itself needed to change.",
    whatIDid: "I designed, built and launched mykopa.app using AI tooling. I replaced the paper process with QR check-in, notifications and admin tools for the people running clearance.\n\nI still run the product in production. I read its own logs and user feedback, then ship same-day fixes when an issue affects people using it. That matters when the person reporting the problem is standing in a queue at the time.\n\nI launched a ₦1,499 one-time service-year access fee with Monnify. Payment is confirmed automatically, and paid access is enforced for check-in, attendance history, reports, games and settings.\n\nI also replaced full-history loading on Reports & Audit with database-paginated pages of 15 records.",
    strategy: [
      "I started with what people were queuing to do. QR check-in replaced the paper step, notifications kept people informed, and admin tools gave staff a way to handle issues themselves.",
      "I use production logs and feedback to decide what needs fixing. I do not wait for a batch of changes when a user-facing issue is interrupting clearance. I can investigate it and ship a fix the same day.",
      "I also added engagement features for the time people still spend waiting. Those features raised average session time, but they did not replace the main job of getting people checked in and cleared.",
    ],
    outcome: [
      "7,415 registered member accounts, with 7,458 member profiles managed across 5 CDS groups",
      "72,644 attendance check-ins recorded from 6,862 distinct members",
      "233 event-day occurrences tracked, with 59,987 check-ins marked cleared",
      "3,705 check-ins recorded in the last 30 days",
      "503 member reports recorded",
      "57 distinct members recorded as paid for the ₦1,499 one-time service-year access fee",
      "Tested activity query went from approximately 89 ms to 0.12 ms, a 99.9% reduction in query execution time in a controlled test, not in overall page speed",
      "First Reports & Audit page loaded in approximately 1.2 seconds during a signed-in test",
      "Live counts are public at mykopa.app/pcm",
      "128,180 visits in the last 90 days",
      "About 3,200 daily active users",
      "Same-day production fixes driven by log analysis",
      "Raised average session time",
    ],
    stack: "Lovable, Monnify, QR check-in, notifications, admin tooling, production log analysis.",
  },
  {
    name: "Syncu",
    tags: ["Community", "Collaboration"],
    link: "https://www.linkedin.com/company/sync-u/",
    image: syncuImage,
    isLive: false,
    overview:
      "Syncu is a community platform that connects tech professionals to collaborate on product ideas. It enables hands-on experience, real-time portfolio building, and project-based team formation.",
    problem: "Tech professionals needed a way to find people to build with and get hands-on experience. Syncu focused on bringing those people together around actual product ideas, so collaboration could become work they could show in a portfolio.",
    whatIDid: "I designed the platform vision and roadmap, ran outreach and engagement, and managed the waitlist. I connected professionals with aligned goals and facilitated 10+ collaborations.\n\nThe work was both product planning and community building. I needed to bring people in, understand what they wanted to work on, and help them find a team.",
    strategy: ["I organised the community around product ideas and project-based teams. The focus was on helping people work together, rather than growing a member count without any collaboration behind it.", "I used outreach and engagement to grow the community and managed the waitlist alongside it. Matching professionals with aligned goals led to 10+ active collaborations."],
    achievements: [
      "Built and scaled a community of 250+ members.",
      "Enabled 10+ active product collaborations.",
      "Grew waitlist to 530+ users within launch window.",
    ],
  },
  {
    name: "CareerPASS",
    tags: ["Psychometrics", "Career Guidance"],
    link: "https://career-pass.vercel.app/",
    image: careerpassImage,
    isLive: false,
    overview:
      "CareerPASS is a psychometric analysis and career recommendation platform. It helps students discover career paths aligned with their strengths through personality and skill assessments.",
    problem: "CareerPASS was built to help students connect their strengths to possible career paths. The product needed to turn personality and skill assessments into recommendations they could use, rather than leaving them with an assessment result alone.",
    whatIDid: "I scoped and managed the MVP from start to finish over 8 weeks. I wrote the PRDs and coordinated the data analysts, developers and designers working on it.\n\nI used Trello to track deliverables and dependencies, and oversaw the integration of the psychometric models behind the assessments and recommendations.",
    strategy: ["I scoped the work around the assessment and recommendation journey so the team could deliver a complete MVP within 8 weeks.", "I tracked deliverables and dependencies in Trello and coordinated the different roles around the same PRDs. The psychometric models had to be integrated into a working product, not left as a separate piece of analysis."],
    stack: "Trello, psychometric models.",
    achievements: [
      "Delivered MVP on time with full functionality within 8 weeks.",
      "Selected as a Top 5 project at a major career showcase.",
      "Enabled 1,000+ students to access career assessments during pilot.",
    ],
  },
];

export const featuredProjects: Project[] = [sally, targett, proxyMedicine].map((p) => ({ ...p, isLive: true }));
