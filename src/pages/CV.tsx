import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, Download } from "lucide-react";
import portraitImage from "@/assets/henrietta-portrait.jpg";
import cvAsset from "@/assets/henrietta-cv.pdf.asset.json";
import CVTimelineNode from "@/components/CVTimelineNode";
import CVSkillCategory from "@/components/CVSkillCategory";
import { useScrollFade } from "@/hooks/use-scroll-fade";
import FloatingActionButton from "@/components/FloatingActionButton";
import { HIRE_CALENDAR_URL, openHireCalendar } from "@/lib/booking";

export const timelineNodes = [
  {
    title: "Demz Analytics",
    role: "Product Manager",
    dates: "May 2024 - Present",
    highlights: [
      "Lead product strategy and delivery for AI-enabled healthcare and SaaS products across executives, clinicians, designers, engineers, and marketers",
      "Defined PRDs, user stories, acceptance criteria, and release plans for ProxyMedicine, StatWellMD, and Bloomie AI, enabling on-time launches of all three",
      "Defined and shipped LLM-powered clinical features, keeping workflows LegitScript compliant and HIPAA aligned alongside legal",
      "Deployed AI agents into patient onboarding and moved identity verification and health-profile completion to immediately after checkout, improving completion and reducing clinician review delays",
      "Found about 80% of traffic was mobile, rebuilt acquisition and onboarding mobile first, and grew monthly consultations from 2x in month 1 to 4.5x in 90 days",
      "Designed an internal AI-powered SEO workflow that increased organic search clicks by 36%",
      "Contributed to healthcare IP later licensed for $120,000, forming the foundation of StatWellMD",
    ],
  },
  {
    title: "StatWellMD",
    role: "Product Manager",
    dates: "Sep 2025 – Current",
    url: "www.statwellmd.com",
    highlights: [
      "Defined product scope, PRD, and technical documentation, driving development of an EHR-integrated telehealth MVP within 1 month",
      "Designed the entire platform using Cursor AI by prompting user flows from documentation to HTML and Tailwind CSS, reducing development time by 85%",
      "Replicated and adapted the ProxyMedicine codebase to launch StatWellMD 70% faster, keeping technical teams and stakeholders aligned on the product vision and roadmap",
    ],
  },
  {
    title: "ProxyMedicine",
    role: "Team Lead / Product Manager",
    dates: "Feb 2025 – Current",
    url: "www.prxy.health",
    highlights: [
      "Took an AI-enabled telehealth platform from concept to production, scaling to 2,060+ patients, 1,072 refill requests and 25 to 30+ clinical encounters daily",
      "Directed the product launch process, contributing to healthcare IP later licensed for $120,000",
      "Planned subscription and pricing changes directly with engineering, as paid conversion grew from 3.6% to 11.2% of visitors",
      "Conducted 5+ user interviews weekly to inform data-driven product decisions",
    ],
  },
  {
    title: "Bloomie",
    role: "Product Manager",
    dates: "Nov 2024 – May 2025",
    url: "learn.bloomie.com",
    highlights: [
      "Delivered Bloomie AI MVP core features, with 80% overall adoption of the AI tool",
      "Created detailed PRDs and user flows, accelerating development speed by 20%",
      "Drove data-informed product enhancements through A/B testing, boosting retention by 45%",
    ],
  },
  {
    title: "Qwikdrip",
    role: "Product Manager",
    dates: "May 2024 – Dec 2024",
    highlights: [
      "Incorporated insights from 20+ user interviews to guide feature prioritization",
      "Developed PRDs and wireframes, reducing development time by 15%",
      "Optimized features through continuous testing, boosting user content generation by 20%",
    ],
  },
  {
    title: "Umbaji",
    role: "Project Manager",
    dates: "May 2023 – Feb 2024",
    url: "https://www.umbaji.org/lang/en",
    highlights: [
      "Spearheaded 15+ project kick-off meetings, reducing project delays by 2 weeks",
      "Managed cross-functional team, achieving 84% average efficiency rate",
      "Championed team alignment, increasing developer contributions by 31%",
    ],
  },
  {
    title: "Syncu",
    role: "Team Lead / Product Manager",
    dates: "Jan 2024 – Current",
    url: "https://www.linkedin.com/company/sync-u/",
    highlights: [
      "Scaled Syncu community to 250+ members",
      "Facilitated 10+ successful product collaborations",
      "Acquired 530+ users to waitlist through community-driven marketing",
    ],
  },
  {
    title: "CareerPASS",
    role: "Team Lead / Product Manager",
    dates: "Mar 2024 – Apr 2024",
    url: "https://career-pass.vercel.app/",
    highlights: [
      "Led end-to-end development of CareerPASS psychometric platform",
      "Integrated user feedback to enhance assessment algorithm precision",
      "Recognized as top 5 project",
    ],
  },
];

export const selectedWork = [
  { name: "Targett", line: "AI search visibility platform with 41 registered accounts, 123 completed website scans across 43 domains and 1,004 recorded AI-provider checks." },
  { name: "NYSC Attendance System", line: "NYSC check-in and clearance, replacing a paper process. 7,400+ registered accounts across 5 CDS groups, 90,600+ check-ins, 98 events and 57 paying members." },
  { name: "Sally", line: "Built and launched an AI personal brand manager, reaching 54 members in about 6 months with no paid acquisition as of December 9, 2026. Turned 63 work stories into 180 drafts, with 121 published (67%). Shipped LinkedIn and TikTok publishing, Naira payments with Monnify and LinkedIn Wrapped. Reached 59% first-week activation; found 6% 30-day retention and responded with consent-based reminders and a value-first first-post setup." },
  { name: "VibeStack", line: "Design-system generator and prompt workspace for AI-built apps, shipped from zero to live solo using AI agents for prototyping, research and production code." },
];

export const professionalOverview = [
  "Product Manager with 3+ years taking AI-enabled healthcare and SaaS products from discovery to production.",
  "Owns the AI use-case pipeline, the PRDs and acceptance criteria behind LLM features, and delivery alongside clinicians, engineers and designers.",
  "Launched three products, scaled a US telehealth platform to 2,060+ patients and 25 to 30+ clinical encounters daily, and contributed to healthcare IP licensed for $120,000.",
];

export const education = [
  { title: "University of Uyo", qualification: "BSc Architecture", dates: "Jul 2018 - Jul 2024", description: "Strong foundation in human-centered design." },
  { title: "Women Techsters Fellowship (Tech4Dev)", qualification: "Product Management Fellowship", dates: "Oct 2023 - Oct 2024", description: "" },
];
export const certifications = ["Google Project Management Certificate (Coursera)", "Alison Diploma in Project Management", "ALX Virtual Assistant (Honours)"];

export const skillCategories = {
  softSkills: [
    "Team Leadership",
    "Data-driven Decisions",
    "Strategic Thinking",
    "Communication",
    "Stakeholder Management",
    "Problem Solving",
    "Creative Eyesight",
  ],
  technicalSkills: [
    "Product Roadmaps",
    "PRDs & User Stories",
    "UX Research",
    "A/B Testing",
    "Analytics",
    "User Journey",
    "Product-Led Growth",
    "Feature Prioritization",
    "MVP Development",
    "API Documentation",
    "Data Analytics",
    "Agile Frameworks",
    "Scrum Methodologies",
    "Product Discovery",
    "Backlog Prioritization",
    "Acceptance Criteria",
    "Sprint Planning",
    "Funnel Optimization",
    "SEO",
    "Prompt Engineering",
    "AI Product Development",
    "AI Product Strategy",
    "AI Use-case Pipelines",
    "LLM Feature Definition",
    "Context Engineering",
    "RAG",
    "AI Agent Workflows",
    "AI Production Deployment",
  ],
  tools: [
    "Figma",
    "Google Analytics",
    "Jira",
    "Trello",
    "Notion",
    "Miro",
    "Amplitude",
    "ChatGPT",
    "CursorAI",
    "GitHub",
    "Whimsical",
    "Claude",
    "Lovable",
    "Linear",
    "Supabase",
    "Mixpanel",
  ],
};

const CV = () => {
  const { ref: headerRef, opacity: headerOpacity, translateY: headerTranslateY } = useScrollFade();
  const { ref: summaryRef, opacity: summaryOpacity, translateY: summaryTranslateY } = useScrollFade();
  const { ref: skillsHeaderRef, opacity: skillsHeaderOpacity, translateY: skillsHeaderTranslateY } = useScrollFade();
  const {
    ref: timelineHeaderRef,
    opacity: timelineHeaderOpacity,
    translateY: timelineHeaderTranslateY,
  } = useScrollFade();

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Navigation />
      <main className="pt-40 pb-16">
        <div className="container mx-auto px-6">
          <div
            ref={headerRef as any}
            className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
            style={{ opacity: headerOpacity, transform: `translateY(${headerTranslateY}px)` }}
          >
            <div className="flex items-center gap-6">
              <img
                src={portraitImage}
                alt="Henrietta Onwuneme"
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover ring-4 ring-primary/20"
              />
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold mb-2">
                  Curriculum <span className="font-handwritten text-primary-visible">Vitae</span>
                </h1>
                <p className="text-sm text-muted-foreground max-w-2xl">
                  My journey through product management and beyond
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <Button asChild size="lg" className="gap-2 w-full md:w-auto">
                <a href={HIRE_CALENDAR_URL} target="_blank" rel="noopener noreferrer" onClick={openHireCalendar}>
                  <Calendar className="w-5 h-5" />
                  Hire Henrietta
                </a>
              </Button>
              <Button asChild variant="outline" className="gap-2 w-full md:w-auto">
                <a href={cvAsset.url} download="Henrietta_Onwuneme_Product_Manager_CV.pdf">
                  <Download className="w-4 h-4" />
                  Download CV
                </a>
              </Button>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <div
              ref={summaryRef as any}
              className="glass p-8 rounded-[1.5rem]"
              style={{ opacity: summaryOpacity, transform: `translateY(${summaryTranslateY}px)` }}
            >
              <h2 className="text-3xl font-display font-bold mb-4">Professional Overview</h2>
              <ul className="list-disc space-y-4 pl-5 text-muted-foreground leading-relaxed marker:text-primary-visible">
                {professionalOverview.map((line) => <li className="pl-1" key={line}>{line}</li>)}
              </ul>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h2
              ref={timelineHeaderRef as any}
              className="text-3xl font-display font-bold mb-8"
              style={{ opacity: timelineHeaderOpacity, transform: `translateY(${timelineHeaderTranslateY}px)` }}
            >
              Work Experience
            </h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30" />

              {timelineNodes.map((node, index) => (
                <CVTimelineNode
                  key={index}
                  title={node.title}
                  role={node.role}
                  dates={node.dates}
                  highlights={node.highlights}
                  index={index}
                  url={node.url}
                />
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-16 mb-16">
            <h2 className="text-3xl font-display font-bold mb-6">Selected Product Work</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {selectedWork.map((w) => (
                <div key={w.name} className="glass p-6 rounded-[1.5rem]">
                  <h3 className="text-xl font-display font-bold mb-2">{w.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{w.line}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold mb-6">Education and Certifications</h2>
            <div className="glass p-6 rounded-[1.5rem]">
              <h3 className="text-xl font-display font-bold mb-1">{education[0].title}</h3>
              <p className="text-primary font-semibold text-sm mb-1">{education[0].qualification}</p>
              <p className="text-xs text-muted-foreground mb-3">{education[0].dates}</p>
              <p className="text-sm text-muted-foreground">{education[0].description}</p>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <h3 className="text-xl font-display font-bold mb-1">{education[1].title}</h3>
                <p className="text-primary font-semibold text-sm mb-1">{education[1].qualification}</p>
                <p className="text-xs text-muted-foreground">{education[1].dates}</p>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {certifications.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <h2
              ref={skillsHeaderRef as any}
              className="text-3xl font-display font-bold mb-6"
              style={{ opacity: skillsHeaderOpacity, transform: `translateY(${skillsHeaderTranslateY}px)` }}
            >
              Skills
            </h2>
            <div className="space-y-8">
              <CVSkillCategory title="Soft Skills" skills={skillCategories.softSkills} />
              <CVSkillCategory title="Technical Skills" skills={skillCategories.technicalSkills} />
              <CVSkillCategory title="Tools" skills={skillCategories.tools} />
            </div>
          </div>

        </div>
      </main>
      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default CV;
