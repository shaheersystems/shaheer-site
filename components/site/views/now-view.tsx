import { Separator } from "@/components/ui/separator";
import { FIELD_NOTES } from "../content";

export function NowView() {
  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-xs tracking-wider text-brand uppercase">
          04 / Field Notes — Now
        </span>
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          The unglamorous{" "}
          <em className="font-display text-[1.12em] font-normal italic">
            middle.
          </em>
        </h1>
      </div>

      {/* Editorial pull-quote */}
      <blockquote className="border-l-2 border-brand pl-5 sm:pl-6">
        <p className="font-display text-2xl leading-[1.28] text-foreground italic sm:text-3xl">
          &ldquo;{FIELD_NOTES.pullQuote}&rdquo;
        </p>
      </blockquote>

      {/* Three authentic paragraphs */}
      <div className="flex max-w-xl flex-col gap-4 text-base leading-[1.78] text-muted-foreground">
        {FIELD_NOTES.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <Separator />

      {/* Compact Current State Ledger */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span>Index // Current State</span>
          <span className="inline-flex items-center gap-1.5 text-brand">
            <span className="size-1.5 rounded-full bg-brand" />
            ACTIVE
          </span>
        </div>

        <dl className="grid gap-3 rounded-xl border border-border/80 bg-card/80 p-4 sm:grid-cols-2">
          {FIELD_NOTES.specs.map((spec) => (
            <div key={spec.label} className="flex flex-col gap-0.5">
              <dt className="font-mono text-[11px] text-muted-foreground">
                {spec.label}
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
