// Decorative hero visual: a marked SBL answer script with examiner-style comments.
// Shows the core product (detailed marking + feedback) instead of a stock photo.
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden>
      {/* Back card */}
      <div className="absolute inset-x-6 -top-4 bottom-6 rotate-3 rounded-3xl border border-line bg-subtle" />

      {/* Answer script */}
      <div className="relative rounded-3xl border border-line bg-background p-6 shadow-[0_30px_60px_-30px_rgba(3,43,58,0.28)] sm:p-7">
        <div className="flex items-center justify-between text-xs text-muted">
          <span className="font-mono">SBL · Mock 2 · Task 3</span>
          <span className="rounded-full bg-accent-soft px-2.5 py-1 font-medium text-accent">Marked</span>
        </div>
        <p className="font-display mt-5 text-2xl leading-tight">Briefing paper: evaluate the differentiation strategy</p>

        <div className="mt-5 space-y-3 text-[13px] leading-relaxed text-[#23404b]">
          <p>
            <mark className="rounded bg-accent-soft px-1 text-foreground">Revenue fell 10% (500k → 450k)</mark> while product
            returns rose to 2%, suggesting faulty products reached customers…
          </p>
          <div className="h-2 w-11/12 rounded-full bg-line" />
          <div className="h-2 w-9/12 rounded-full bg-line" />
          <p>
            On the other hand, sustaining uniqueness is costly and a recession may
            <span className="underline decoration-[#c2410c] decoration-wavy underline-offset-4"> reduce demand</span>…
          </p>
          <div className="h-2 w-10/12 rounded-full bg-line" />
        </div>

        {/* Score */}
        <div className="mt-6 flex items-end justify-between border-t border-line pt-5">
          <div className="space-y-1.5 text-xs">
            <Skill label="Analysis" value={4} />
            <Skill label="Evaluation" value={3} />
            <Skill label="Communication" value={5} />
          </div>
          <div className="text-right">
            <p className="font-display text-5xl leading-none">
              14<span className="text-2xl text-muted">/20</span>
            </p>
            <p className="mt-1 text-xs text-muted">+5 vs. Mock 1</p>
          </div>
        </div>
      </div>

      {/* Floating comments */}
      <div className="float absolute -left-4 top-24 hidden max-w-[190px] rounded-2xl border border-line bg-background p-3 text-xs shadow-lg sm:-left-14 sm:block">
        <p className="font-medium text-accent">✓ Strong analysis</p>
        <p className="mt-1 text-muted">You linked the KPI to the cause. Keep doing this.</p>
      </div>
      <div className="float absolute -right-3 bottom-28 max-w-[200px] rounded-2xl border border-line bg-background p-3 text-xs shadow-lg [animation-delay:1.5s] sm:-right-12">
        <p className="font-medium text-[#c2410c]">Add a conclusion</p>
        <p className="mt-1 text-muted">Evaluation needs your final judgement: +2 marks.</p>
      </div>
    </div>
  );
}

function Skill({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 text-muted">{label}</span>
      <span className="flex gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={`h-1.5 w-4 rounded-full ${i < value ? "bg-accent" : "bg-line"}`} />
        ))}
      </span>
    </div>
  );
}
