// Seed content for the Course table (edited from /admin afterwards). Source: Dileep's brief, Dec 2026.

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
  /** What the course is made of, shown as "Lectures + Homework + …". */
  components: string[];
  /** Picture URLs shown on the course page. */
  images: string[];
  structure: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

export const courses: Course[] = [
  {
    slug: "sbl-full-course",
    paper: "SBL",
    title: "SBL Full Course",
    summary:
      "The complete SBL preparation: concept lectures, marked homework, past paper practice, revision and mocks, all built around the pre-seen.",
    duration: "3 months",
    format: "Live + recorded",
    price: 18000,
    installmentPlans: [],
    popular: true,
    sittings: ["March 2027", "June 2027"],
    components: ["Lectures", "Homework", "Past paper practice", "Revision", "Mocks"],
    images: [],
    includes: [
      "Pre-seen analysis + a mock based on it",
      "Concept lectures, live & recorded",
      "Marked homework with feedback",
      "Past paper practice & full revision",
      "Mocks with 1:1 Zoom review",
      "Questions solved by Dileep",
      "WhatsApp doubt support",
    ],
    structure: [
      { title: "Lectures", body: "Learn every SBL concept with examples, live and recorded so you can revisit any topic." },
      { title: "Homework & past papers", body: "Write answers to homework and past paper questions and get them marked." },
      { title: "Pre-seen, revision & mocks", body: "Analyse the pre-seen, revise the whole syllabus and sit mocks based on it, reviewed 1:1." },
    ],
    faqs: [
      { q: "Where are the lessons hosted?", a: "Lessons and materials are on the Finance Terrain learning platform. You get access as soon as you enrol." },
      { q: "Is it live or recorded?", a: "Both. Join live, and every session is recorded so you can rewatch it any time." },
      { q: "How do I ask doubts?", a: "Message Dileep on WhatsApp at any point during the course." },
    ],
  },
  {
    slug: "sbl-question-practice",
    paper: "SBL",
    title: "SBL Question Practice",
    summary:
      "Already know the concepts? Turn them into marks with homework questions, live past paper practice, pre-seen analysis and a marked mock.",
    duration: "",
    format: "Live",
    price: 9000,
    installmentPlans: [],
    sittings: ["March 2027", "June 2027"],
    components: ["Homework questions", "Past paper practice (live)", "Mock exam"],
    images: [],
    includes: ["4 homework questions", "6 past papers practised live", "1 mock exam", "Pre-seen analysis"],
    structure: [
      { title: "Homework", body: "Attempt 4 exam-style homework questions and get detailed feedback." },
      { title: "Live past papers", body: "Work through 6 past papers live with Dileep, focusing on structure and timing." },
      { title: "Pre-seen & mock", body: "Analyse the pre-seen, then sit a mock exam based on it." },
    ],
    faqs: [
      { q: "Who is this for?", a: "Students who have studied the SBL concepts and want focused practice on writing answers that score." },
      { q: "How do I ask doubts?", a: "Message Dileep on WhatsApp." },
    ],
  },
  {
    slug: "sbl-mocks",
    paper: "SBL",
    title: "SBL Mocks",
    summary:
      "A live pre-seen analysis class plus two mock exams based on it, each reviewed with you 1:1 on Zoom with detailed feedback.",
    duration: "",
    format: "Live + 1:1 Zoom",
    price: 2000,
    installmentPlans: [],
    sittings: ["March 2027", "June 2027"],
    components: ["Pre-seen analysis", "2 mock exams"],
    images: [],
    includes: [
      "Live pre-seen analysis class",
      "2 mock exams based on the pre-seen",
      "Live 1:1 Zoom mock review",
      "Detailed feedback on what to improve",
    ],
    structure: [
      { title: "Pre-seen class", body: "Attend a live class that breaks down the pre-seen material." },
      { title: "Sit the mocks", body: "Write two mock exams based on the pre-seen under exam conditions." },
      { title: "1:1 review", body: "Go through your script with Dileep on Zoom and get detailed feedback." },
    ],
    faqs: [
      { q: "Do I need to take the full course first?", a: "No. The mocks are open to every SBL student preparing for the sitting." },
      { q: "How is my mock reviewed?", a: "Your script is marked in detail, then you go through it together on a live 1:1 Zoom call." },
    ],
  },
];

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}
