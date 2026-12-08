// Temporary content source. Phase 2 moves this to the Testimonial table.
export type Testimonial = {
  name: string;
  paper: string;
  sitting?: string;
  mark?: number;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Punya Sudheesh",
    paper: "SBL",
    sitting: "September 2025",
    mark: 57,
    quote:
      "Had a detailed evaluation of my paper and it was so helpful. I was able to focus on my weak points and improve. Precise areas of weakness and ways to improve — totally worth it.",
  },
  {
    name: "Mridula S",
    paper: "SBL",
    sitting: "September 2026",
    quote:
      "Sir's teaching style made SBL preparation much easier and more effective. The exam-focused guidance, regular question practice and revision sessions helped me understand how to answer questions better. The flexible payment options helped me manage the fees.",
  },
  {
    name: "Likitha",
    paper: "SBL",
    sitting: "September 2026",
    quote:
      "Your way of teaching is very clear and easy to understand. Solving questions during the sessions helped me a lot in understanding how to approach SBL exam questions correctly.",
  },
  {
    name: "Sanath Rao",
    paper: "SBL",
    sitting: "September 2026",
    quote:
      "Dileep sir's way of explaining really helped me grasp difficult topics. The practical examples made each topic easy to understand, and the past paper discussions were extremely useful.",
  },
];
