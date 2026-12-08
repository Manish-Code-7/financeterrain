// Temporary content source. Phase 2 replaces this with the Course table edited from /admin.

export type InstallmentPlan = {
  name: string;
  parts: { amount: number; dueAfterDays: number }[];
};

export type Course = {
  slug: string;
  paper: "SBL" | "SBR" | "APM" | "Mock";
  title: string;
  summary: string;
  duration: string;
  format: string;
  /** Price in rupees. null = not yet confirmed by Dileep → show "Enquire for fees". */
  price: number | null;
  installmentPlans: InstallmentPlan[];
  popular?: boolean;
  sittings: string[];
  includes: string[];
  structure: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const courses: Course[] = [
  {
    slug: "sbl-full-course",
    paper: "SBL",
    title: "SBL Full Course",
    summary:
      "Every SBL concept, taught with examples and solved questions, plus marked homework, two marked mocks and 1:1 Zoom feedback.",
    duration: "3 months",
    format: "Live & recorded",
    price: null,
    installmentPlans: [],
    popular: true,
    sittings: ["March 2027", "June 2027"],
    includes: [
      "Recorded videos covering every SBL concept, explained with pictures and examples",
      "10+ questions solved by Dileep, focusing on time management, structure and relevance",
      "10+ homework questions with detailed written feedback",
      "2 full mock exams with detailed feedback",
      "1:1 Zoom session on each mock to go over what to improve",
      "24/7 WhatsApp support",
    ],
    structure: [
      {
        title: "Learn",
        body: "Work through short, picture-based concept videos at your own pace on the learning platform.",
      },
      {
        title: "Practise",
        body: "Watch Dileep solve real exam questions, then attempt homework questions and get them marked.",
      },
      {
        title: "Mock & review",
        body: "Sit two full mocks under exam conditions and review each one 1:1 over Zoom.",
      },
    ],
    faqs: [
      {
        q: "Where are the lessons hosted?",
        a: "All lessons and materials are on the Finance Terrain learning platform. You get access right after you enrol.",
      },
      {
        q: "Can I pay in instalments?",
        a: "Yes. Choose an instalment plan at checkout and pay the rest through secure payment links on set dates.",
      },
      {
        q: "What if I have a doubt at midnight?",
        a: "Send it on WhatsApp. Support runs 24/7 throughout the course.",
      },
    ],
  },
  {
    slug: "sbr-full-course",
    paper: "SBR",
    title: "SBR Full Course",
    summary: "SBR lectures, marked assignments and mock exams, with an exam-focused approach to answer writing.",
    duration: "3 months",
    format: "Live & recorded",
    price: null,
    installmentPlans: [],
    sittings: ["March 2027", "June 2027"],
    includes: [
      "Recorded lecture videos for the whole syllabus",
      "Assignments with tutor feedback",
      "Mock exams with detailed feedback",
      "24/7 WhatsApp support",
    ],
    structure: [
      { title: "Learn", body: "Lecture videos covering the full SBR syllabus." },
      { title: "Practise", body: "Assignments marked with written feedback." },
      { title: "Mock", body: "Mock exams with detailed feedback before the real exam." },
    ],
    faqs: [
      {
        q: "Can I pay in instalments?",
        a: "Yes. Choose an instalment plan at checkout.",
      },
    ],
  },
  {
    slug: "apm-full-course",
    paper: "APM",
    title: "APM Full Course",
    summary: "Recorded videos for every chapter, recorded question practice, marked homework, final-week revision and two marked mocks.",
    duration: "3 months",
    format: "Live & recorded",
    price: null,
    installmentPlans: [],
    sittings: ["March 2027", "June 2027"],
    includes: [
      "Recorded videos for every chapter",
      "Recorded question-practice videos",
      "10 homework questions with tutor feedback",
      "Whole-syllabus revision in the final week",
      "2 mock exams with detailed feedback",
    ],
    structure: [
      { title: "Learn", body: "Chapter-by-chapter recorded lessons." },
      { title: "Practise", body: "Question practice videos and 10 marked homework questions." },
      { title: "Revise & mock", body: "Final-week revision and two marked mocks." },
    ],
    faqs: [
      {
        q: "Can I pay in instalments?",
        a: "Yes. Choose an instalment plan at checkout.",
      },
    ],
  },
  {
    slug: "mock-evaluation",
    paper: "Mock",
    title: "Mock & Past Paper Evaluation",
    summary: "Send your SBL, SBR or APM mock or past paper. Get it marked line by line, then go through it 1:1.",
    duration: "Per paper",
    format: "Marking + 1:1 review",
    price: null,
    installmentPlans: [],
    sittings: ["Any sitting"],
    includes: [
      "Detailed marking of your answer script",
      "Precise list of weak areas and how to fix them",
      "Professional skills feedback",
      "1:1 review call",
    ],
    structure: [
      { title: "Submit", body: "Write the paper under timed conditions and send your script." },
      { title: "Marked", body: "Get your script back with marks and detailed comments." },
      { title: "Review", body: "Go through it together on a 1:1 call." },
    ],
    faqs: [],
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}
