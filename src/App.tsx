import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  X,
  Zap,
} from 'lucide-react';

interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  resume: string;
}

interface Competency {
  title: string;
  skills: string[];
}

interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  bullets: string[];
}

interface ProjectWorkflowStep {
  stepNumber: string;
  title: string;
  summary: string;
  points?: string[];
}

interface ProjectPrinciple {
  title: string;
  description: string;
}

interface Project {
  title: string;
  link: string;
  description: string;
  impact: string[];
  tags: string[];
  tagline?: string;
  observation?: string;
  howItWorksHeading?: string;
  howItWorksSubheading?: string;
  workflow?: ProjectWorkflowStep[];
  principles?: ProjectPrinciple[];
}

interface EducationItem {
  degree: string;
  school: string;
  location: string;
  duration: string;
}

interface Certification {
  name: string;
  issuer: string;
  image?: string;
}

interface Testimonial {
  name: string;
  role: string;
  text: string;
}

interface PMInsight {
  title: string;
  tag: string;
  description: string;
  link: string;
}

interface CaseStudy {
  title: string;
  tag: string;
  link: string;
  documentUrl?: string;
  downloadFilename?: string;
  description: string;
  highlights: string[];
  tags: string[];
}

const CONTACT_INFO: ContactInfo = {
  email: "Prasadkaushal3@gmail.com",
  phone: "+91 8093786521",
  linkedin: "https://www.linkedin.com/in/kaushalprasadkaush7/",
  resume: "/assets/aistudio/KAUSHALPRASAD_PROD_CV_bac44b3a.pdf",
};

const CORE_COMPETENCIES: Competency[] = [
  {
    title: "Product Thinking",
    skills: [
      "Product Strategy & Roadmapping",
      "0→1 & MVP Development",
      "User Research & Empathy",
      "Stakeholder Management",
      "Agile & Scrum",
      "A/B Testing",
    ],
  },
  {
    title: "Data & Growth",
    skills: [
      "Funnel Analysis & Retention",
      "Growth Metrics & KPIs",
      "SQL",
      "Python",
      "Power BI",
      "Excel",
    ],
  },
  {
    title: "Tools & Tech",
    skills: [
      "Jira",
      "Confluence",
      "Notion",
      "Figma",
      "Mixpanel",
      "APIs & Postman",
      "GenAI",
      "Prompt Engineering",
    ],
  },
];

const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    company: "Worlder Team",
    role: "Product Manager (Remote)",
    duration: "Oct 2024 – Present",
    bullets: [
      "Led 0→1 launch of a RAG-based support agent; defined the retrieval and grounding approach and an eval set of 100 real queries, reducing support tickets by 28% over 3 months at 90% answer accuracy.",
      "Scoped and shipped an AI-powered Employee LMS MVP (personalized learning paths + performance analytics) that helped close a $0.5M enterprise contract with Hot Staff.",
      "Owned UAT and release gating across 4 AI products; introduced test checklists & eval gates, cutting release defects by 17%.",
      "Rebuilt onboarding for Improver (a video-conferencing product), removing unwanted steps; sign-up completion rose from 60% to 86%.",
    ],
  },
  {
    company: "Ultrahuman",
    role: "Product Specialist (Remote)",
    duration: "Feb 2024 – Jul 2024",
    bullets: [
      "Launched a WhatsApp-based AI support chatbot, deflecting 35% of repetitive queries; CSAT rose from 4.1 → 4.5.",
      "Diagnosed user drop-offs via funnel analysis & UX audits; shipped 3 fixes that lifted weekly retention by 20%.",
      "Improved internal efficiency through structured product documentation and usability guidelines.",
    ],
  },
  {
    company: "RewardWise",
    role: "Associate Product Manager (Remote)",
    duration: "Mar 2023 – Feb 2024",
    bullets: [
      "Owned the product 0→1: defined the roadmap, KPIs, and rollout plan from 200+ user interviews and competitor research.",
      "Acquired the first 100 customers through demos and outreach, turning their feedback into a specific roadmap change.",
      "Defined roadmap, KPIs, and rollout strategy from scratch.",
    ],
  },
];

const INTERNSHIPS: ExperienceItem[] = [
  {
    company: "Price Labs",
    role: "Product Management Intern (Remote)",
    duration: "Jan 2023 – Feb 2023",
    bullets: [
      "Conducted product demos showcasing feature value propositions to customers.",
      "Redesigned property listing flow, reducing drop-offs and friction by 12%.",
    ],
  },
  {
    company: "FANVIDEO",
    role: "Product Management Intern (Remote)",
    duration: "Mar 2022 – May 2022",
    bullets: [
      "Authored PRDs and collaborated with Engineering and Design to ship key UX improvements.",
      "Performed data-driven market and competitor research to prioritize features.",
      "Conducted interviews & surveys to align product decisions with user expectations.",
    ],
  },
];

const PROJECTS: Project[] = [
  {
    title: "PM Assignment Solver",
    link: "https://www.thenoobpm.com/tools/assignment-solver",
    description: "A tool on thenoobpm.com that helps aspiring PMs work through take-home assignments from companies.",
    impact: [
      "Brief analysis: Reads pasted assignment briefs to work out what's actually being asked.",
      "Research step: Uses Google search to find real sources and data for your answer.",
      "Strategy step: Picks the approach & structure (problem, users, options, and metrics).",
      "Write, critique & export: Drafts the full answer, flags weak spots, and exports to Markdown, PDF, or clipboard.",
    ],
    tags: ["AI Agents", "EdTech", "GenAI", "Product Strategy", "SaaS"],
  },
  {
    title: "HappySmile — AI-Powered Dental Booking & Voice Callback",
    link: "https://thehappysmile.netlify.app/",
    description: "Built an end-to-end booking system for a 12-clinic dental chain to fix a slow 4–6 hour callback gap that capped conversions at 30%.",
    impact: [
      "Patients self-serve appointments in under two minutes through a multi-step flow (treatment → clinic → slot → confirm) on a mobile-first UI.",
      "Incomplete bookings trigger an AI voice agent callback within minutes in their own language, collecting intent and handing off to the front desk.",
      "Fully serverless and resilient — writes bookings, callbacks, and call outcomes straight to Google Sheets with no always-on backend.",
    ],
    tags: ["React", "TypeScript", "Tailwind", "Google Apps Script", "Sarvam Voice AI", "Netlify"],
  },
  {
    title: "Reqroot",
    link: "https://recruitflow-2cvt.vercel.app",
    description: "An AI screening tool where every hiring decision comes with evidence. AI does the reading. Humans make the calls. Every decision shows its reasoning.",
    impact: [
      "Evidence over scores: Every assessment is inspectable with explicit reasoning.",
      "Two-stage screening rubric with mandatory bias review.",
      "Deep candidate review: In-depth analysis of CV, portfolio, GitHub & responses.",
      "Full recruiting pipeline: Integrated with Google Forms, Gmail, Calendar & Meet.",
    ],
    tags: ["AI Screening", "HRTech", "GenAI", "Recruiting", "SaaS"],
    tagline: "AI does the reading. Humans make the calls. Every decision shows its reasoning.",
    observation: "This started with a simple observation: Hiring doesn't necessarily need another AI that 'replaces recruiters.' There may be more value in removing repetitive work while keeping humans responsible for the decisions that matter. That's what I'm experimenting with through Reqroot.",
    workflow: [
      {
        stepNumber: "1",
        title: "Create a job",
        summary: "Add the JD. Reqroot creates a Google Form or connects an existing one. Responses sync automatically.",
        points: [
          "Import or paste the Job Description (JD).",
          "Reqroot generates a tailored Google Form or links an existing form.",
          "Candidate responses synchronize automatically into the screening hub.",
        ],
      },
      {
        stepNumber: "2",
        title: "AI creates the screening rubric",
        summary: "AI drafts a two-stage rubric from the JD. Recruiters review, edit and approve it.",
        points: [
          "AI drafts a structured two-stage screening rubric grounded in role criteria.",
          "Recruiters review, customize, and approve the rubric before evaluation begins.",
          "Mandatory bias review flags potentially problematic criteria like graduation year or vague 'culture fit' requirements.",
        ],
      },
      {
        stepNumber: "3",
        title: "Stage 1: Screen every applicant",
        summary: "Exact checks and normalized AI grading with multi-model confidence and escalation.",
        points: [
          "Exact checks for structured answers (locations, visa status, prerequisites).",
          "AI normalization for variations like 'BLR', 'Bangalore', and 'Bengaluru'.",
          "AI grading for open-ended applicant responses.",
          "Jev makes the initial judgment and provides confidence scores.",
          "Uncertain cases route to OpenAI for a second review and are flagged for human attention.",
        ],
      },
      {
        stepNumber: "4",
        title: "Stage 2: Deep candidate review",
        summary: "Recruiters decide who moves forward, then inspect evidence-backed candidate dossiers.",
        points: [
          "Analyzes candidate CV, portfolio links, GitHub repositories, and application responses against JD.",
          "Returns score & verdict, clear strengths & concerns, and suggested interview questions.",
          "Evidence supporting each finding: Instead of just 'Candidate score: 82', you can see why.",
        ],
      },
      {
        stepNumber: "5",
        title: "From shortlist to interview",
        summary: "Actionable pipeline execution without switching platforms.",
        points: [
          "Move shortlisted candidates across pipeline stages.",
          "Send personalized emails directly through Gmail.",
          "Schedule interview rounds with Google Calendar + Meet links automatically.",
        ],
      },
    ],
    principles: [
      {
        title: "Evidence over scores",
        description: "Every assessment is inspectable. Numbers alone don't explain qualification—verifiable evidence does.",
      },
      {
        title: "Humans make the decisions",
        description: "AI does the reading and recommends; recruiters approve and execute every hiring action.",
      },
      {
        title: "Fairness is built in",
        description: "Mandatory bias review cannot be skipped, proactively flagging ageism or subjective criteria.",
      },
      {
        title: "Everything is traceable",
        description: "Rubric versions and screening evaluations are preserved for a transparent, auditable history.",
      },
      {
        title: "Cost-aware AI",
        description: "Built-in token usage tracking and monthly budget controls keep operations cost-efficient.",
      },
    ],
  },
  {
    title: "Queryva",
    link: "https://ragevaltest.vercel.app/",
    description: "Queryva is a RAG chatbot that answers questions using only your documents. It cites the exact passages, and when the information isn’t in your files it returns 'I don't know'.",
    impact: [
      "Answers questions using only verified document context.",
      "Cites exact passages for verifiable, trusted answers.",
      "Zero-hallucination fallback when information is absent.",
    ],
    tags: ["GenAI", "Productivity", "SaaS"],
  },
  {
    title: "AI PRD Maker",
    link: "https://aiprdmaker.vercel.app/",
    description: "An AI-powered tool that helps PMs generate clear, structured PRDs in minutes.",
    impact: [
      "Saves ~2 hours per PRD.",
      "Generates previewable & downloadable PDFs.",
      "Standardizes documentation across teams.",
    ],
    tags: ["GenAI", "Productivity", "SaaS"],
  },
  {
    title: "The NooB PM",
    link: "https://www.thenoobpm.com",
    description: "Built and scaled a 3,000+ member PM community focused on career transitions and now building it as an end to end platform for Aspiring Product managers",
    impact: [
      "Building features: AI mock Interview, Structred course, tools like(Linkedin optimiser and Cv analyzer)",
      "₹2,00,000+ revenue generated.",
      "40+ successful job placements.",
      "scaled to 3,000+ aspiring PMs.",
    ],
    tags: ["Community", "Growth", "EdTech"],
  },
  {
    title: "GymPulse",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7401160825568423936/",
    description: "Real-time gym occupancy & equipment availability platform to optimize workouts.",
    impact: [
      "Reduced wait times for equipment.",
      "Predictive peak-hour insights.",
      "Improved user scheduling.",
    ],
    tags: ["IoT", "UX", "Real-time"],
  },
  {
    title: "REFEASE",
    link: "https://www.linkedin.com/company/refease/about/?viewAsMember=true",
    description: "On-demand job referral-based community connecting seekers with top-tier professionals.",
    impact: [
      "Built 2700+ member community in < 12mo.",
      "Facilitated 100+ job referrals & placements.",
      "Defined strategy & managed all operations.",
    ],
    tags: ["Community", "Growth", "Strategy"],
  },
  {
    title: "PM JOBS",
    link: "https://www.linkedin.com/company/pmjobs-in/",
    description: "One-stop solution for product management job roles, using web scraping for automation.",
    impact: [
      "Aggregated 200+ daily unique visitors.",
      "Automated job discovery & curation.",
      "Centralized PM role repository.",
    ],
    tags: ["Web Scraping", "Jobs", "Automation"],
  },
];

const EDUCATION: EducationItem[] = [
  {
    degree: "MSC in Information Technology",
    school: "Lovely Professional University",
    location: "Punjab",
    duration: "2022 – 2024",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "St. Joseph’s College",
    location: "Bangalore",
    duration: "2018 – 2021",
  },
];

const CERTIFICATIONS: Certification[] = [
  {
    name: "Fundamentals of Agents",
    issuer: "Hugging Face",
    image: "/assets/aistudio/image_b2b8ab2d.webp",
  },
  { name: "SQL for Data Science", issuer: "IBM" },
  { name: "Python for Data Science", issuer: "IBM" },
  { name: "Master Product Management by Building a Product", issuer: "Udemy/Self-Led" },
  { name: "AI Automation", issuer: "Self-Led" },
  { name: "Foundation of prompt engineering", issuer: "AWS" },
  { name: "Postman API Fundamentals", issuer: "Postman" },
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Mohammed Fahad F S",
    role: "Product Manager",
    text: "Kaushal has a profound understanding of product development and scaling. His ability to quickly grasp concepts and consistently deliver makes him one of the best collaborators I’ve worked with.",
  },
  {
    name: "Antony Wenisch",
    role: "Customer Success Manager",
    text: "Kaushal brings a rare mix of technical expertise and strategic thinking. His dedication, collaborative mindset, and execution excellence make him a standout product professional.",
  },
];

const PM_INSIGHTS: PMInsight[] = [
  {
    title: "The Rise of AI Evaluations (Evals) — and why they’re redefining Product Management",
    tag: "AI Evals & Quality",
    description: "Why traditional QA and unit tests fail for probabilistic LLMs, how to structure gold-standard eval datasets, and why modern AI Product Managers must own evaluation benchmarks before shipping.",
    link: "https://www.linkedin.com/posts/kaushalprasadkaush7_ai-eval-activity-7381923905923571713-tqt_?utm_source=share&utm_medium=member_desktop&rcm=ACoAACcjST0B1uRjC1RlnTFh2iI-0IVfZ52FWW0",
  },
  {
    title: "JSON Prompting – Quick Guide",
    tag: "Prompt Engineering",
    description: "A developer-ready guide for prompting LLMs to produce deterministic, schema-constrained JSON outputs for seamless downstream API parsing and UI rendering.",
    link: "https://www.linkedin.com/posts/kaushalprasadkaush7_json-prompting-activity-7368870370164006915-c44T?utm_source=share&utm_medium=member_desktop&rcm=ACoAACcjST0B1uRjC1RlnTFh2iI-0IVfZ52FWW0",
  },
  {
    title: "Learn basics of A/B testing",
    tag: "Product Experimentation",
    description: "Core statistical principles of product experimentation: designing hypotheses, minimum detectable effects (MDE), sample sizing, and avoiding common pitfalls like peeking at p-values.",
    link: "https://www.linkedin.com/posts/kaushalprasadkaush7_ab-testing-activity-7399334837901373440-d0jh?utm_source=share&utm_medium=member_desktop&rcm=ACoAACcjST0B1uRjC1RlnTFh2iI-0IVfZ52FWW0",
  },
  {
    title: "RAG, Fine-Tuning & LLMs",
    tag: "GenAI Architecture",
    description: "A clear PM decision matrix comparing prompt engineering, Retrieval-Augmented Generation (RAG), and model fine-tuning across cost, maintenance, data freshness, and accuracy.",
    link: "https://www.linkedin.com/posts/kaushalprasadkaush7_ai-terms-activity-7426484453088153601-3rik?utm_source=share&utm_medium=member_desktop&rcm=ACoAACcjST0B1uRjC1RlnTFh2iI-0IVfZ52FWW0",
  },
  {
    title: "how would you evaluate a RAG application as a Product Manager?",
    tag: "RAG Evaluation Framework",
    description: "A tactical breakdown for evaluating enterprise RAG applications: measuring retrieval precision and recall, context relevance, faithfulness, and answer hallucination prevention.",
    link: "https://www.linkedin.com/posts/kaushalprasadkaush7_productmanagement-ai-rag-activity-7501145772390875136-ein8?utm_source=share&utm_medium=member_desktop&rcm=ACoAACcjST0B1uRjC1RlnTFh2iI-0IVfZ52FWW0",
  },
  {
    title: "Product Manager & Agency–control trade-off",
    tag: "AI Product Design",
    description: "Exploring the core UX and product design trade-off in AI products: balancing user agency and explicit human control against autonomous agent execution.",
    link: "https://lnkd.in/p/g8BVPfcp",
  },
];

const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Outcome Coach: A New Feature Proposal for ChatGPT",
    tag: "AI Product Strategy",
    link: "https://drive.google.com/file/d/1kNJHFNbG8naxwpBdQfpIMt3fJB_NaIPA/view?usp=sharing",
    description:
      "Product case study. The question was: \"What would you build next for ChatGPT or Claude?\" I started from OpenAI's mission. I scored five user problems against it, and I chose one gap: agents finish tasks, but nobody checks if the user's real goal was met. My focus is job switchers on ChatGPT Pro. The feature I propose is Outcome Coach. It tracks applications and replies, finds patterns with honest confidence labels, and suggests one small test at a time.",
    highlights: [
      "RICE ranking across proposals (Outcome Coach scores 24)",
      "Privacy & evidence guardrails with honest confidence labels",
      "North Star metric, pilot kill criteria & phased go-to-market plan",
    ],
    tags: ["ChatGPT Pro", "RICE 24", "North Star & Guardrails", "GTM"],
  },
  {
    title: "Smart Attendance Management System",
    tag: "Systems & Ops Design",
    link: "https://drive.google.com/file/d/1kgLB2KOCBSderup76iSAb2pkyufPjOYR/view?usp=sharing",
    description:
      "The task was to design fast and trusted attendance for 600 students in 10 classrooms, with no new hardware and a budget below ₹10,000. I compared seven methods and chose a hybrid. Students check in with a rotating QR code on their phones. Faculty mark students without phones on the classroom PC. A headcount at 8:10 checks the totals.",
    highlights: [
      "Arrival-rate load planning & roll-call timing experiment",
      "Failure-mode table including offline sync during internet outages",
      "4-week pilot MVP, pass/fail metrics & ~₹1,500 cost + 11.5 dev-weeks",
    ],
    tags: ["600 Students", "Hybrid QR", "Offline Sync", "~₹1,500 Budget"],
  },
  {
    title: "Reducing RTO for Shopify Merchants with WhatsApp and Voice",
    tag: "Growth & E-Commerce",
    link: "https://drive.google.com/file/d/1o1sS-JKEk6gs6DBCGjqd216-5ISMEmOf/view?usp=sharing",
    description:
      "A six-month strategy to reduce Return-to-Origin (RTO) on COD orders. I split RTO into 11 root causes and matched each to a WhatsApp or voice fix. Then I ranked eight initiatives with RICE. Smart Order Confirm is first (RICE 480). It checks purchase intent, corrects addresses, and offers prepaid conversion before dispatch.",
    highlights: [
      "11 root causes mapped to 8 RICE-ranked WhatsApp & voice fixes",
      "Monthly gated 6-month roadmap led by Smart Order Confirm (RICE 480)",
      "North Star: 18% relative reduction in matured-shipment RTO rate with CX guardrails",
    ],
    tags: ["Shopify COD", "RICE 480", "WhatsApp & Voice AI", "18% RTO Target"],
  },
  {
    title: "The NooB PM PRD",
    tag: "Product Requirements Doc",
    link: "https://www.thenoobpm.com",
    documentUrl: "/assets/aistudio/The_Noob_PM__Product_Requirements_Document__v2_c401048c.0_",
    downloadFilename: "The_Noob_PM_PRD_v2.0.txt",
    description:
      "A comprehensive v2.0 Product Requirements Document for The Noob PM (thenoobpm.com) — a free-first, all-in-one career platform taking aspiring PMs from zero to job offer across structured learning, AI mock interviews (Priya), career tools, portfolio briefs, and a live PM jobs board.",
    highlights: [
      "17 sections covering strategy, North Star metrics, 15+ features & Given/When/Then ACs",
      "Full Cloud Firestore ERD, API inventory, eval gates (eval-v3.6) & AI cost caps",
      "Monetization via Dodo Payments, voice/text AI routing & phased growth roadmap",
    ],
    tags: ["PRD v2.0", "0→1 Platform", "AI Evals", "Firestore ERD", "Monetization"],
  },
];

/* Navbar Component */
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; href: string; external?: boolean }[] = [
    { name: "About Me", href: "#about" },
    { name: "Work Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "My PM Insights", href: "#insights" },
    { name: "Projects", href: "#projects" },
    { name: "Case Studies", href: "#case-studies" },
    { name: "GitHub", href: "https://github.com/TheKaushprasad", external: true },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <nav
      id="navbar"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm py-2'
          : 'bg-transparent border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <button
              id="brand-logo-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-2xl font-black text-gray-900 tracking-tighter hover:opacity-70 transition-opacity"
            >
              KP<span className="text-gray-400">.</span>
            </button>
          </div>
          <div className="hidden lg:block">
            <div className="ml-6 flex items-baseline space-x-5 xl:space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-semibold text-gray-600 hover:text-black transition-colors relative group whitespace-nowrap"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full" />
                </a>
              ))}
              <a
                id="nav-cta-talk"
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="px-6 py-2.5 bg-black text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-all hover:shadow-lg active:scale-95 whitespace-nowrap"
              >
                Let's Talk
              </a>
            </div>
          </div>
          <div className="lg:hidden">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-600 hover:text-black focus:outline-none transition-transform active:scale-90"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-2xl animate-scale origin-top"
        >
          <div className="px-4 pt-4 pb-8 space-y-2 bg-white/95 backdrop-blur-lg">
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`mobile-nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-3 py-5 text-lg font-bold text-gray-900 border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-6">
              <a
                id="mobile-nav-cta-talk"
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="block w-full text-center px-4 py-5 bg-black text-white text-lg font-black rounded-2xl hover:bg-gray-800 transition-all active:scale-95 shadow-xl"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

/* Animated Waving Character (Man with Beard & Specs waving "HI") */
const WavingAvatar: React.FC = () => {
  return (
    <div
      id="hero-waving-avatar"
      className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] flex items-center justify-center select-none animate-reveal"
      style={{ animationDelay: '0.2s' }}
      aria-label="Animated illustration of Kaushal with beard and glasses waving HI"
    >
      {/* Speech Bubble "HI" */}
      <div className="absolute top-3 right-3 sm:top-4 sm:right-5 z-20 animate-hi-bubble">
        <div className="relative px-4 py-2 bg-black text-white rounded-2xl shadow-xl border border-gray-800">
          <span className="text-base sm:text-lg font-black tracking-wider">HI!</span>
          <span
            className="absolute -bottom-1.5 left-4 w-3.5 h-3.5 bg-black border-r border-b border-gray-800 rotate-45"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Animated SVG Character */}
      <svg
        viewBox="0 0 360 360"
        className="w-full h-full drop-shadow-sm animate-float-gentle"
        role="img"
        aria-label="Man with beard and glasses waving hi"
      >
        <defs>
          <clipPath id="avatar-circle-clip">
            <circle cx="170" cy="188" r="134" />
          </clipPath>
          <linearGradient id="avatar-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9FAFB" />
            <stop offset="100%" stopColor="#EEF2F7" />
          </linearGradient>
        </defs>

        {/* Soft circular backdrop & subtle dashed orbit */}
        <circle cx="170" cy="188" r="144" fill="none" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="170" cy="188" r="134" fill="url(#avatar-bg-grad)" stroke="#E5E7EB" strokeWidth="2" />

        {/* Subtle tech accent dots */}
        <circle cx="62" cy="128" r="4" fill="#D1D5DB" />
        <circle cx="288" cy="245" r="5" fill="#D1D5DB" />
        <circle cx="80" cy="260" r="3" fill="#9CA3AF" />

        {/* Character body clipped neatly inside backdrop bottom, with waving arm free */}
        <g clipPath="url(#avatar-circle-clip)">
          {/* Left relaxed arm */}
          <path
            d="M 114 242 C 98 258, 92 292, 95 332"
            fill="none"
            stroke="#18181B"
            strokeWidth="28"
            strokeLinecap="round"
          />

          {/* Torso / Smart-casual dark sweater */}
          <path
            d="M 102 332 C 104 260, 118 232, 160 232 C 202 232, 216 260, 218 332 Z"
            fill="#18181B"
          />

          {/* White tee collar peek */}
          <path
            d="M 138 232 Q 160 250 182 232 L 176 226 Q 160 240 144 226 Z"
            fill="#FFFFFF"
          />

          {/* Neck */}
          <rect x="145" y="196" width="30" height="36" rx="12" fill="#E6AE82" />
          <path d="M 145 202 Q 160 215 175 202 L 175 212 Q 160 222 145 212 Z" fill="#CF9365" />
        </g>

        {/* Waving Right Arm (pivots from shoulder at 208, 244) */}
        <g transform="translate(208, 244)">
          <g className="animate-wave-arm">
            {/* Upper arm sleeve */}
            <path
              d="M 0 0 L 42 -24"
              fill="none"
              stroke="#18181B"
              strokeWidth="26"
              strokeLinecap="round"
            />
            {/* Forearm */}
            <path
              d="M 42 -24 L 62 -76"
              fill="none"
              stroke="#E6AE82"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Sleeve cuff accent */}
            <path
              d="M 32 -18 L 46 -26"
              fill="none"
              stroke="#27272A"
              strokeWidth="27"
              strokeLinecap="round"
            />

            {/* Waving Open Hand */}
            <g transform="translate(64, -84) rotate(12)">
              {/* Fingers */}
              <rect x="-13" y="-24" width="6" height="18" rx="3" fill="#E6AE82" />
              <rect x="-5" y="-28" width="6" height="22" rx="3" fill="#E6AE82" />
              <rect x="3" y="-26" width="6" height="20" rx="3" fill="#E6AE82" />
              <rect x="11" y="-21" width="5.5" height="16" rx="2.75" fill="#E6AE82" />
              {/* Thumb */}
              <rect
                x="-19"
                y="-11"
                width="6"
                height="14"
                rx="3"
                transform="rotate(-38 -16 -4)"
                fill="#E6AE82"
              />
              {/* Palm */}
              <rect x="-14" y="-12" width="30" height="23" rx="11" fill="#E6AE82" />
              {/* Subtle palm crease */}
              <path
                d="M -6 -2 Q 2 2 8 -3"
                fill="none"
                stroke="#CF9365"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>

            {/* Motion lines for the wave */}
            <path
              d="M 92 -98 Q 100 -86 95 -72"
              fill="none"
              stroke="#9CA3AF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 101 -94 Q 108 -84 104 -74"
              fill="none"
              stroke="#D1D5DB"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Ears */}
        <ellipse cx="115" cy="152" rx="8" ry="12" fill="#DDA174" />
        <ellipse cx="205" cy="152" rx="8" ry="12" fill="#DDA174" />

        {/* Head / Face */}
        <rect x="116" y="96" width="88" height="108" rx="44" fill="#E6AE82" />

        {/* Modern Styled Hair */}
        <path
          d="M 114 140 C 110 104, 130 82, 162 82 C 192 82, 208 102, 206 140 C 204 124, 198 112, 186 110 C 166 106, 146 116, 128 116 C 120 116, 116 128, 114 140 Z"
          fill="#111827"
        />
        {/* Hair top wave */}
        <path
          d="M 126 96 C 142 78, 178 76, 196 95 C 180 88, 154 90, 126 96 Z"
          fill="#1F2937"
        />

        {/* Eyebrows */}
        <path d="M 131 131 Q 141 126 151 130" fill="none" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 169 130 Q 179 126 189 131" fill="none" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />

        {/* Blinking Eyes */}
        <g transform="translate(141, 147)">
          <g className="animate-blink">
            <circle cx="0" cy="0" r="4.5" fill="#111827" />
            <circle cx="1.5" cy="-1.5" r="1.5" fill="#FFFFFF" />
          </g>
        </g>
        <g transform="translate(179, 147)">
          <g className="animate-blink">
            <circle cx="0" cy="0" r="4.5" fill="#111827" />
            <circle cx="1.5" cy="-1.5" r="1.5" fill="#FFFFFF" />
          </g>
        </g>

        {/* Stylish Glasses / Specs */}
        <g>
          {/* Temple arms */}
          <path d="M 116 142 L 124 145" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 196 145 L 204 142" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
          {/* Left lens */}
          <rect
            x="124"
            y="135"
            width="33"
            height="24"
            rx="7"
            fill="rgba(255,255,255,0.22)"
            stroke="#111827"
            strokeWidth="3.5"
          />
          {/* Right lens */}
          <rect
            x="163"
            y="135"
            width="33"
            height="24"
            rx="7"
            fill="rgba(255,255,255,0.22)"
            stroke="#111827"
            strokeWidth="3.5"
          />
          {/* Bridge */}
          <path d="M 157 145 Q 160 142 163 145" fill="none" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
          {/* Lens glint streaks */}
          <path d="M 130 141 L 136 152" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <path d="M 169 141 L 175 152" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        </g>

        {/* Nose */}
        <path
          d="M 160 148 L 157 161 Q 160 164 164 161"
          fill="none"
          stroke="#C88B5E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Full Neat Beard & Jawline */}
        <path
          d="M 116 154 C 116 190, 134 210, 160 210 C 186 210, 204 190, 204 154 C 201 163, 194 170, 184 170 C 176 170, 171 166, 160 166 C 149 166, 144 170, 136 170 C 126 170, 119 163, 116 154 Z"
          fill="#1F2937"
        />
        {/* Mustache */}
        <path
          d="M 141 171 Q 160 163 179 171 Q 174 177 160 175 Q 146 177 141 171 Z"
          fill="#111827"
        />
        {/* Warm Friendly Smile */}
        <path
          d="M 146 176 Q 160 190 174 176 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 154 182 Q 160 185 166 182"
          fill="none"
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </div>
  );
};

/* Hero Section */
const HeroSection: React.FC = () => {
  const [showResumeModal, setShowResumeModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowResumeModal(false);
      }
    };
    if (showResumeModal) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showResumeModal]);

  return (
    <section id="hero-section" className="relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Subtitle & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mb-6 animate-fade-slow">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span>Available for PM / AI PM Roles</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-[1.1] animate-reveal"
              style={{ animationDelay: '0.1s' }}
            >
              I build <span className="gradient-text">AI-powered products</span> that scale users and revenue.
            </h1>

            <p
              className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-reveal"
              style={{ animationDelay: '0.2s' }}
            >
              Product Manager with hands-on experience across AI, SaaS, and HealthTech. Turning ambiguous problems into shipped products with measurable business impact.
            </p>

            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 animate-reveal"
              style={{ animationDelay: '0.3s' }}
            >
              <a
                id="download-resume-hero-btn"
                href={CONTACT_INFO.resume}
                download="Kaushal_Prasad_Resume.pdf"
                className="w-full sm:w-auto px-10 py-4 bg-black text-white rounded-full font-bold flex items-center justify-center hover:bg-gray-800 transition-all shadow-xl active:scale-95 group cursor-pointer"
              >
                Download Resume
                <Download className="ml-2 w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
              </a>
              <button
                type="button"
                id="view-resume-hero-btn"
                onClick={() => setShowResumeModal(true)}
                className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-full font-bold flex items-center justify-center hover:border-black hover:bg-gray-50 transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                <FileText className="mr-2 w-5 h-5" />
                View CV
              </button>
            </div>
          </div>

          {/* Right Column: Animated Bearded Man with Specs waving HI */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <WavingAvatar />
          </div>
        </div>
      </div>

      <div className="absolute top-0 -z-10 left-1/2 -translate-x-1/2 w-full max-w-6xl h-64 bg-blue-100/30 blur-[120px] rounded-full animate-fade-slow" />

      {showResumeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setShowResumeModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full h-[88vh] flex flex-col p-5 sm:p-6 shadow-2xl border border-gray-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <h3 id="resume-modal-title" className="text-lg font-black text-gray-900">
                  Kaushal Prasad — Resume
                </h3>
                <p className="text-xs text-gray-500">Product Manager · AI, SaaS &amp; HealthTech</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={CONTACT_INFO.resume}
                  download="Kaushal_Prasad_Resume.pdf"
                  className="inline-flex items-center px-4 py-2 bg-black text-white text-xs font-bold rounded-full hover:bg-gray-800 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setShowResumeModal(false)}
                  className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Close resume preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 mt-4 rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
              <iframe
                src={CONTACT_INFO.resume}
                title="Kaushal Prasad Resume PDF"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/* About Section */
const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white scroll-mt-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="inline-block px-3 py-1 bg-gray-100 rounded-lg mb-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Profile Overview</p>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight mb-6">
              About <span className="gradient-text">Kaushal</span>
            </h2>
            <div className="w-20 h-1.5 bg-black rounded-full" />
          </div>

          <div className="prose prose-xl text-gray-600 space-y-8 max-w-none">
            <p className="text-2xl md:text-3xl font-semibold text-gray-900 leading-tight">
              I’m a product-first thinker from India, working at the intersection of users, data, and technology.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
              <div className="space-y-6">
                <p className="leading-relaxed">
                  Over the last few years, I’ve built and scaled products across HealthTech, AI-powered SaaS, employee platforms, and PM communities. I've owned everything from problem discovery and PRDs to launch, analytics, and iteration.
                </p>
                <p className="leading-relaxed">
                  I thrive in 0→1 environments where I can collaborate closely with engineering and design to ship products that move real metrics—not just features.
                </p>
              </div>
              <div className="space-y-6">
                <p className="leading-relaxed font-medium text-gray-800">
                  Currently, I’m specializing in AI Product Management, focusing on how LLMs and RAG systems can revolutionize user experiences.
                </p>
                <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <p className="text-sm italic text-gray-500 mb-0">
                    "My philosophy is simple: identify the core user friction, validate with data, and ship high-quality solutions that balance business needs with technical feasibility."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Core Competencies */
const CompetenciesSection: React.FC = () => {
  return (
    <section id="competencies-section" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">Core Competencies</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CORE_COMPETENCIES.map((category, idx) => (
            <div
              key={idx}
              id={`competency-card-${idx}`}
              className="p-8 bg-[#fafafa] rounded-2xl border border-gray-100 card-shadow"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white border border-gray-200 text-sm font-medium text-gray-600 rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Work Experience */
const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#fafafa] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Work Experience</h2>
            <p className="text-gray-600">Track record of building and scaling products in high-growth environments.</p>
          </div>

          <div className="space-y-16">
            {/* Professional Roles */}
            <div>
              <div className="flex items-center space-x-4 mb-10">
                <div className="h-px flex-grow bg-gray-200" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] whitespace-nowrap">
                  Professional Roles
                </span>
                <div className="h-px flex-grow bg-gray-200" />
              </div>

              <div className="space-y-12">
                {WORK_EXPERIENCE.map((item, idx) => (
                  <div
                    key={idx}
                    id={`job-exp-${idx}`}
                    className="relative pl-8 border-l-2 border-gray-200 last:border-0 pb-12 last:pb-0"
                  >
                    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-black" />
                    <div className="mb-1">
                      <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">{item.duration}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{item.company}</h3>
                    <p className="text-lg font-semibold text-gray-600 mb-4">{item.role}</p>
                    <ul className="space-y-3">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start text-gray-600 leading-relaxed">
                          <span className="mr-3 text-black font-bold">→</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Internships */}
            <div className="pt-8">
              <div className="flex items-center space-x-4 mb-10">
                <div className="h-px flex-grow bg-gray-200" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] whitespace-nowrap">
                  Internships
                </span>
                <div className="h-px flex-grow bg-gray-200" />
              </div>

              <div className="space-y-12">
                {INTERNSHIPS.map((item, idx) => (
                  <div
                    key={idx}
                    id={`intern-exp-${idx}`}
                    className="relative pl-8 border-l-2 border-gray-100 last:border-0 pb-12 last:pb-0"
                  >
                    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-gray-300" />
                    <div className="mb-1">
                      <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">{item.duration}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{item.company}</h3>
                    <p className="text-base font-semibold text-gray-500 mb-4">{item.role}</p>
                    <ul className="space-y-3">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start text-gray-600 text-sm leading-relaxed">
                          <span className="mr-3 text-gray-400 font-bold">→</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Education & Certifications */
const EducationSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    if (selectedCert) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section id="education" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <div className="mb-12">
              <div className="inline-block px-3 py-1 bg-gray-100 rounded-lg mb-4">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Academic Path</p>
              </div>
              <h2 className="text-4xl font-black text-gray-900 mb-2">Education</h2>
              <div className="w-12 h-1 bg-black rounded-full" />
            </div>

            <div className="space-y-12">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={idx}
                  id={`edu-item-${idx}`}
                  className="group relative pl-10 border-l-2 border-gray-100 last:border-0 pb-12 last:pb-0"
                >
                  <div className="absolute left-[-11px] top-0 w-5 h-5 rounded-full bg-white border-2 border-gray-200 group-hover:border-black transition-colors flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-black transition-colors" />
                  </div>
                  <div className="mb-2">
                    <span className="inline-flex items-center text-xs font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-md">
                      <Calendar className="w-3 h-3 mr-2" />
                      {edu.duration}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-1 group-hover:text-gray-700 transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-lg font-bold text-gray-500 mb-4">{edu.school}</p>
                  <div className="flex items-center text-sm font-semibold text-gray-400">
                    <MapPin className="w-4 h-4 mr-1" />
                    {edu.location}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 h-full">
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-1">Certifications</h2>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Industry Recognized</p>
                </div>
                <Award className="w-10 h-10 text-gray-200" />
              </div>

              <div className="space-y-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div
                    key={idx}
                    id={`cert-item-${idx}`}
                    role={cert.image ? 'button' : undefined}
                    tabIndex={cert.image ? 0 : undefined}
                    onClick={() => cert.image && setSelectedCert(cert)}
                    onKeyDown={(e) => {
                      if (cert.image && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        setSelectedCert(cert);
                      }
                    }}
                    className={`bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group ${
                      cert.image ? 'cursor-pointer hover:border-gray-300' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-black text-gray-900 text-sm leading-tight mb-1 group-hover:text-black transition-colors">
                          {cert.name}
                        </h4>
                        <div className="flex items-center gap-3">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">
                            {cert.issuer}
                          </p>
                          {cert.image && (
                            <span className="inline-flex items-center text-[10px] font-bold text-gray-600 group-hover:text-black transition-colors">
                              View Credential
                              <ArrowUpRight className="w-3 h-3 ml-0.5" />
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-green-500/20 group-hover:bg-green-500 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-6 bg-white/50 rounded-2xl border border-dashed border-gray-200 text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Continuous Learning</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedCert && selectedCert.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 id="cert-modal-title" className="text-xl font-black text-gray-900">
                  {selectedCert.name}
                </h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                  {selectedCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
              <img
                src={selectedCert.image}
                alt={`${selectedCert.name} certificate from ${selectedCert.issuer}`}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/* My PM Insights Section */
const PMInsightsSection: React.FC = () => {
  return (
    <section id="insights" className="py-24 bg-[#fafafa] scroll-mt-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-block px-3 py-1 bg-gray-100 rounded-lg mb-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
                Thought Leadership & Frameworks
              </p>
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              My <span className="gradient-text">PM Insights</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Essays, evaluation frameworks, and breakdown guides on AI Product Management, LLM evals, prompt engineering, and product experimentation.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <a
              id="view-all-pm-insights-linkedin"
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-bold text-gray-700 hover:text-black transition-colors group"
            >
              <Linkedin className="w-4 h-4 mr-2 text-[#0077b5]" />
              Follow on LinkedIn
              <ArrowUpRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PM_INSIGHTS.map((insight, idx) => (
            <a
              key={idx}
              id={`pm-insight-card-${idx}`}
              href={insight.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 bg-white border border-gray-100 rounded-3xl card-shadow flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg tracking-wide">
                    {insight.tag}
                  </span>
                  <div className="p-2 bg-gray-50 rounded-xl text-gray-400 group-hover:text-[#0077b5] group-hover:bg-blue-50 transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 group-hover:text-black mb-3 leading-snug">
                  {insight.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {insight.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-sm font-bold text-gray-900 group-hover:text-[#0077b5] transition-colors">
                <span>Read on LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Projects */
const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
            <p className="text-lg text-gray-600">Building products, tools, and communities outside the day job.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <div
              key={idx}
              id={`project-card-${idx}`}
              className="group p-8 bg-white border border-gray-100 rounded-3xl card-shadow flex flex-col h-full hover:-translate-y-1 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-gray-100 rounded-2xl group-hover:bg-black group-hover:text-white transition-colors">
                  <Zap className="w-6 h-6" />
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-400 hover:text-black transition-colors"
                  aria-label={`Open ${project.title}`}
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{project.description}</p>

              <div className="space-y-3 mb-8">
                {project.impact.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start text-sm font-medium text-gray-900 leading-snug">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2.5 mt-1.5 flex-shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-6 border-t border-gray-100 text-[11px] font-semibold text-gray-400">
                {project.tags.map((tag, tIdx) => (
                  <React.Fragment key={tag}>
                    <span>{tag}</span>
                    {tIdx < project.tags.length - 1 && (
                      <span className="text-gray-300" aria-hidden="true">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Case Studies Section */
const CaseStudiesSection: React.FC = () => {
  const [activeDocStudy, setActiveDocStudy] = useState<CaseStudy | null>(null);
  const [docContent, setDocContent] = useState<string>('');
  const [docLoading, setDocLoading] = useState<boolean>(false);
  const [docError, setDocError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDocStudy(null);
      }
    };
    if (activeDocStudy) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDocStudy]);

  const openDocumentModal = async (study: CaseStudy) => {
    if (!study.documentUrl) return;
    setActiveDocStudy(study);
    setDocLoading(true);
    setDocError(null);
    setDocContent('');
    try {
      const response = await fetch(study.documentUrl);
      if (!response.ok) {
        throw new Error(`Unable to load document (${response.status})`);
      }
      const rawText = await response.text();
      setDocContent(rawText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n'));
    } catch (err) {
      setDocError(err instanceof Error ? err.message : 'Unable to load document.');
    } finally {
      setDocLoading(false);
    }
  };

  const renderFormattedDoc = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Detect ASCII diagram block
      if (trimmed.startsWith('+---') || trimmed.startsWith('| ') || trimmed.startsWith('users 1 to')) {
        const diagramLines: string[] = [];
        while (i < lines.length && lines[i].trim() !== '' && !/^\d+\.\d+\s/.test(lines[i].trim())) {
          diagramLines.push(lines[i]);
          i++;
        }
        elements.push(
          <pre
            key={`pre-${i}`}
            className="my-4 p-4 bg-gray-900 text-gray-100 rounded-2xl text-xs overflow-x-auto leading-relaxed font-mono"
          >
            {diagramLines.join('\n')}
          </pre>
        );
        continue;
      }

      // Major numbered section heading (e.g. "1. Summary", "17. Appendix: ...")
      if (/^\d+\.\s+[A-Z]/.test(trimmed) && trimmed.length < 100) {
        elements.push(
          <h4
            key={`h4-${i}`}
            className="text-lg font-black text-gray-900 mt-8 mb-3 pb-2 border-b border-gray-100"
          >
            {trimmed}
          </h4>
        );
        i++;
        continue;
      }

      // Subsection heading (e.g. "3.1 Business goals", "6.4 AI Mock Interview with Priya")
      if (/^\d+\.\d+\s+/.test(trimmed) && trimmed.length < 100) {
        elements.push(
          <h5 key={`h5-${i}`} className="text-base font-bold text-gray-900 mt-6 mb-2">
            {trimmed}
          </h5>
        );
        i++;
        continue;
      }

      // Bullet list items
      if (trimmed.startsWith('* ')) {
        const bullets: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith('* ')) {
          bullets.push(lines[i].trim().slice(2));
          i++;
        }
        elements.push(
          <ul key={`ul-${i}`} className="space-y-2 my-3 pl-1">
            {bullets.map((b, bIdx) => (
              <li key={bIdx} className="flex items-start text-sm text-gray-700 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-black mr-2.5 mt-2 flex-shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // Tab-indented table cell or regular paragraph
      if (line.startsWith('\t')) {
        elements.push(
          <div
            key={`cell-${i}`}
            className="text-xs text-gray-600 pl-4 py-1 border-l-2 border-gray-200 bg-gray-50/70"
          >
            {trimmed}
          </div>
        );
      } else {
        elements.push(
          <p key={`p-${i}`} className="text-sm text-gray-700 leading-relaxed my-2">
            {trimmed}
          </p>
        );
      }
      i++;
    }

    return elements;
  };

  return (
    <section id="case-studies" className="py-24 bg-[#fafafa] scroll-mt-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-block px-3 py-1 bg-gray-100 rounded-lg mb-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
                Product Teardowns &amp; Strategy Docs
              </p>
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Case <span className="gradient-text">Studies</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Deep-dive product proposals, PRDs, systems architecture, and growth roadmaps grounded in prioritization frameworks and measurable guardrails.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CASE_STUDIES.map((study, idx) => (
            <div
              key={idx}
              id={`case-study-card-${idx}`}
              className="group p-8 bg-white border border-gray-100 rounded-3xl card-shadow flex flex-col h-full hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg tracking-wide">
                  {study.tag}
                </span>
                {study.documentUrl ? (
                  <a
                    href={study.documentUrl}
                    download={study.downloadFilename || 'document.txt'}
                    className="p-2 bg-gray-50 rounded-xl text-gray-400 hover:text-black hover:bg-gray-100 transition-colors"
                    aria-label={`Download ${study.title}`}
                    title={`Download ${study.title}`}
                  >
                    <Download className="w-4 h-4" />
                  </a>
                ) : (
                  <a
                    href={study.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-50 rounded-xl text-gray-400 hover:text-black hover:bg-gray-100 transition-colors"
                    aria-label={`Open ${study.title}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug">
                {study.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                {study.description}
              </p>

              <div className="space-y-2.5 mb-6 pt-5 border-t border-gray-100">
                {study.highlights.map((item, hIdx) => (
                  <div key={hIdx} className="flex items-start text-xs font-medium text-gray-800 leading-snug">
                    <span className="w-1.5 h-1.5 rounded-full bg-black mr-2.5 mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pb-5 text-[11px] font-semibold text-gray-400">
                {study.tags.map((tag, tIdx) => (
                  <React.Fragment key={tag}>
                    <span>{tag}</span>
                    {tIdx < study.tags.length - 1 && (
                      <span className="text-gray-300" aria-hidden="true">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {study.documentUrl ? (
                <button
                  type="button"
                  id={`case-study-read-btn-${idx}`}
                  onClick={() => openDocumentModal(study)}
                  className="pt-4 border-t border-gray-100 flex items-center justify-between text-sm font-bold text-gray-900 group-hover:text-black transition-colors w-full text-left cursor-pointer"
                >
                  <span className="inline-flex items-center">
                    <FileText className="w-4 h-4 mr-2 text-gray-500 group-hover:text-black transition-colors" />
                    Read PRD Document
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              ) : (
                <a
                  id={`case-study-read-btn-${idx}`}
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-4 border-t border-gray-100 flex items-center justify-between text-sm font-bold text-gray-900 group-hover:text-black transition-colors"
                >
                  <span className="inline-flex items-center">
                    <BookOpen className="w-4 h-4 mr-2 text-gray-500 group-hover:text-black transition-colors" />
                    Read Case Study
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive PRD / Document Reader Modal */}
      {activeDocStudy && activeDocStudy.documentUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="prd-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setActiveDocStudy(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full h-[88vh] flex flex-col p-6 sm:p-8 shadow-2xl border border-gray-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
              <div>
                <span className="inline-block px-2.5 py-1 bg-gray-100 text-gray-600 text-[10px] font-black uppercase tracking-widest rounded-lg mb-2">
                  {activeDocStudy.tag}
                </span>
                <h3 id="prd-modal-title" className="text-xl sm:text-2xl font-black text-gray-900">
                  {activeDocStudy.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-center">
                <a
                  href={activeDocStudy.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-800 text-xs font-bold rounded-full hover:bg-gray-200 transition-colors"
                >
                  Visit Live Site
                  <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                </a>
                <a
                  href={activeDocStudy.documentUrl}
                  download={activeDocStudy.downloadFilename || 'document.txt'}
                  className="inline-flex items-center px-4 py-2 bg-black text-white text-xs font-bold rounded-full hover:bg-gray-800 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setActiveDocStudy(null)}
                  className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Close document reader"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto mt-5 pr-2">
              {docLoading && (
                <div className="py-16 text-center text-sm text-gray-500 font-medium">
                  Loading PRD document...
                </div>
              )}
              {docError && (
                <div className="p-6 bg-red-50 border border-red-100 rounded-2xl text-sm text-red-700">
                  {docError}
                </div>
              )}
              {!docLoading && !docError && docContent && (
                <div className="pb-6">{renderFormattedDoc(docContent)}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/* Wall of Love Section */
const TestimonialsSection: React.FC = () => {
  return (
    <section id="wall-of-love" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-16 text-center">Wall of Love</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              id={`testimonial-card-${idx}`}
              className="relative p-10 bg-white/5 rounded-3xl border border-white/10"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/10" />
              <p className="text-xl text-gray-300 italic mb-8 leading-relaxed">"{t.text}"</p>
              <div>
                <p className="text-lg font-bold text-white">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Footer Section */
const FooterSection: React.FC = () => {
  return (
    <footer id="contact" className="bg-white pt-32 pb-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="reveal-on-scroll">
          <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter text-gray-900">
            Let’s build the <br /> <span className="gradient-text">future together.</span>
          </h2>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4 reveal-on-scroll">
          <a
            id="contact-email-link"
            href={`mailto:${CONTACT_INFO.email}`}
            className="group flex items-center px-8 py-5 bg-white border border-gray-200 rounded-full text-base md:text-lg font-bold shadow-sm hover:shadow-xl hover:bg-black hover:text-white hover:border-black transition-all active:scale-95 whitespace-nowrap"
          >
            <Mail className="mr-3 w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:rotate-12" />
            {CONTACT_INFO.email}
          </a>

          <a
            id="contact-linkedin-link"
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center px-8 py-5 bg-white border border-gray-200 rounded-full text-base md:text-lg font-bold shadow-sm hover:shadow-xl hover:bg-black hover:text-white hover:border-black transition-all active:scale-95 whitespace-nowrap"
          >
            <Linkedin className="mr-3 w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:-translate-y-1" />
            LinkedIn
          </a>

          <a
            id="contact-phone-link"
            href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
            className="group flex items-center px-8 py-5 bg-white border border-gray-200 rounded-full text-base md:text-lg font-bold shadow-sm hover:shadow-xl hover:bg-black hover:text-white hover:border-black transition-all active:scale-95 whitespace-nowrap"
          >
            <Phone className="mr-3 w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:rotate-12" />
            {CONTACT_INFO.phone}
          </a>
        </div>
      </div>
    </footer>
  );
};

/* Main App */
export default function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen relative bg-[#fafafa] text-[#1a1a1a]">
      <Navbar />
      <main>
        <div className="animate-reveal">
          <HeroSection />
        </div>
        <div className="reveal-on-scroll">
          <AboutSection />
        </div>
        <div className="reveal-on-scroll">
          <CompetenciesSection />
        </div>
        <div className="reveal-on-scroll">
          <ExperienceSection />
        </div>
        <div className="reveal-on-scroll">
          <EducationSection />
        </div>
        <div className="reveal-on-scroll">
          <PMInsightsSection />
        </div>
        <div className="reveal-on-scroll">
          <ProjectsSection />
        </div>
        <div className="reveal-on-scroll">
          <CaseStudiesSection />
        </div>
        <div className="reveal-on-scroll">
          <TestimonialsSection />
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
