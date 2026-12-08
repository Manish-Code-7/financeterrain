// Plain-text <-> structured formats used by the course editor, so Dileep can edit lists without JSON.

/** Blocks separated by a blank line. First line = title/question, remaining lines = body/answer. */
export function blocksToText(items: { a: string; b: string }[]) {
  return items.map((i) => `${i.a}\n${i.b}`).join("\n\n");
}

export function textToBlocks(text: string) {
  return text
    .replace(/\r/g, "")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const [first, ...rest] = block.split("\n");
      return { a: first.trim(), b: rest.join(" ").trim() };
    })
    .filter((x) => x.a);
}

/** One plan per line: "3 instalments: 6000@0, 5000@30, 5000@60" (amount@days-after-enrolment). */
export type PlanInput = { name: string; parts: { amount: number; dueAfterDays: number }[] };

export function plansToText(plans: PlanInput[]) {
  return plans.map((p) => `${p.name}: ${p.parts.map((x) => `${x.amount}@${x.dueAfterDays}`).join(", ")}`).join("\n");
}

export function textToPlans(text: string): { plans: PlanInput[]; error?: string } {
  const plans: PlanInput[] = [];
  for (const [i, raw] of text.replace(/\r/g, "").split("\n").entries()) {
    const line = raw.trim();
    if (!line) continue;
    const idx = line.lastIndexOf(":");
    if (idx < 1) return { plans, error: `Instalment line ${i + 1}: use "Name: amount@days, amount@days"` };
    const name = line.slice(0, idx).trim();
    const parts = line
      .slice(idx + 1)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        const m = s.replace(/[₹,\s]/g, "").match(/^(\d+)@(\d+)$/);
        return m ? { amount: Number(m[1]), dueAfterDays: Number(m[2]) } : null;
      });
    if (parts.length < 2 || parts.some((p) => !p)) {
      return { plans, error: `Instalment line ${i + 1}: each part must look like 5000@30, and a plan needs at least 2 parts` };
    }
    const valid = parts as { amount: number; dueAfterDays: number }[];
    if (valid[0].dueAfterDays !== 0) return { plans, error: `Instalment line ${i + 1}: the first part must be due at enrolment (@0)` };
    plans.push({ name, parts: valid });
  }
  return { plans };
}
