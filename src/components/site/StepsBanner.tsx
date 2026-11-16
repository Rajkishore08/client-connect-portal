import { FileCheck2, LayoutGrid, SendHorizonal } from "lucide-react";

const STEPS = [
  {
    icon: LayoutGrid,
    title: "Select Service",
    body: "Choose passport renewal, OCI, surrender, or emergency travel pass.",
  },
  {
    icon: FileCheck2,
    title: "Review Checklist",
    body: "Review exact document, photo dimensions, and annexure requirements.",
  },
  {
    icon: SendHorizonal,
    title: "Pre-Audit & Expedite",
    body: "Our Chicago specialists verify your paperwork and coordinate swift filing.",
  },
];

export function StepsBanner({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-label="Request any service in 3 easy steps"
      className="surface-card overflow-hidden"
    >
      <div className={compact ? "p-5" : "p-6 sm:p-8"}>
        <h2 className={compact ? "text-base font-semibold" : "text-xl font-bold sm:text-2xl"}>
          Request any service in 3 easy steps
        </h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative rounded-xl bg-muted/60 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <step.icon className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Step {i + 1}
                  </span>
                  <span className="block truncate font-semibold">{step.title}</span>
                </span>
              </div>
              {!compact && (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
