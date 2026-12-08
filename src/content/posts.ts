// Temporary content source. Phase 3 replaces this with the Post table + TipTap editor in /admin.
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string; // ISO date
  /** Simple block format so content can be rendered without HTML. */
  blocks: ({ type: "h2" | "p"; text: string } | { type: "ul"; items: string[] })[];
};

export const posts: Post[] = [
  {
    slug: "understanding-sbl-professional-skills",
    title: "Understanding SBL Professional Skills",
    excerpt:
      "Professional skills marks can decide an SBL pass. Here is how to show analysis, scepticism, commercial acumen, evaluation and communication in your answers.",
    category: "SBL",
    publishedAt: "2026-10-01",
    blocks: [
      {
        type: "p",
        text: "In SBL, a large share of the marks rewards how you answer, not only what you know. These are the five professional skills and how to show each one.",
      },
      { type: "h2", text: "Analysis" },
      {
        type: "p",
        text: "Explain why something has happened and what impact it will have on the company. If revenue fell from 500,000 to 450,000, customer satisfaction dropped from 4.5 to 4, and product returns rose from 0.5% to 2%, calculate the 10% fall in revenue. Then link the causes: faulty products were probably delivered, which hurt satisfaction. Finally, state the impact: lost revenue and damage to reputation.",
      },
      { type: "h2", text: "Scepticism" },
      {
        type: "p",
        text: "Show a questioning mind and identify missing information. If the quality control team works remotely with no communication with the operations director, point out the lack of supervision, the risk of tests being done wrongly, and that failed products may go unnoticed, so company resources are wasted.",
      },
      { type: "h2", text: "Commercial acumen" },
      {
        type: "p",
        text: "Give practical recommendations that fit the industry. After a cyber attack exposes airline customers' personal data, recommend regular awareness training on phishing, password hygiene and data handling, because human error is a major cause of breaches. Add firewalls and regular vulnerability scans to detect and block attacks before they reach sensitive systems.",
      },
      { type: "h2", text: "Evaluation" },
      {
        type: "p",
        text: "Give a judgement based on benefits and drawbacks. If the board wants a differentiation strategy, skilled staff and R&D funds support unique products and competitive advantage. On the other hand, staying unique is costly over time, and a possible recession could hit demand. Weigh both sides and conclude.",
      },
      { type: "h2", text: "Communication" },
      {
        type: "ul",
        items: [
          "Be clear and avoid big blocks of text.",
          "Do not repeat points.",
          "Use the format being tested: report, letter, briefing paper or slides.",
          "Communication sits underneath every other skill. If your answer is hard to follow, you lose professional skills marks everywhere.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
