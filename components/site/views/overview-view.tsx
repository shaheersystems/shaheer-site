"use client";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MailIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CopyEmailButton } from "../copy-email-button";
import {
  GITHUB,
  LOCATION,
  type ViewId,
} from "../content";

type OverviewViewProps = {
  onSelectView: (view: ViewId) => void;
  onSelectProject: (projectId: string) => void;
};

export function OverviewView({
  onSelectView,
  onSelectProject,
}: OverviewViewProps) {
  const portals = [
    {
      index: "01",
      eyebrow: "Currently building",
      title: "QHSE compliance platform",
      meta: "Full-stack · Schema & UI",
      live: true,
      action: () => onSelectProject("qhse-compliance"),
    },
    {
      index: "02",
      eyebrow: "Open-source experiments",
      title: "Emperror & Antiflow",
      meta: "Coding agent · JSON workflows",
      live: false,
      action: () => onSelectProject("emperror"),
    },
    {
      index: "03",
      eyebrow: "Capabilities & rescue",
      title: "Web, APIs, Mobile & Rescue",
      meta: "React · Node · Postgres · RN",
      live: false,
      action: () => onSelectView("craft"),
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Status eyebrow */}
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="outline" className="bg-card px-2.5 py-1">
          <span className="relative mr-1.5 flex size-2 items-center justify-center">
            <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-brand" />
            <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
          </span>
          Available for contract work
        </Badge>
        <span className="font-mono text-xs text-muted-foreground">
          Full-stack Engineer · {LOCATION}
        </span>
      </div>

      {/* Monumental editorial headline */}
      <div className="flex flex-col gap-5">
        <h1 className="text-4xl leading-[1.06] font-medium tracking-tight text-foreground sm:text-5xl xl:text-[3.5rem]">
          Building{" "}
          <em className="font-display text-[1.12em] font-normal text-brand italic">
            resilient
          </em>{" "}
          systems, from schema to interface.
        </h1>

        <div className="flex max-w-xl flex-col gap-3 text-base leading-relaxed text-muted-foreground">
          <p>
            Full-stack engineer working the whole depth of a product — data
            model, API, interface. Three years of it, on platforms where
            downtime is expensive and details get noticed.
          </p>
          <p>
            At Navicosoft I helped build a domain reseller platform and a
            hosting management platform. Right now I&rsquo;m building a platform
            for QHSE compliance.
          </p>
        </div>
      </div>

      {/* Direct primary actions */}
      <div className="flex flex-wrap items-center gap-3">
        <Button size="lg" onClick={() => onSelectView("connect")} className="cursor-pointer">
          <MailIcon data-icon="inline-start" />
          Start a conversation
        </Button>

        <CopyEmailButton variant="outline" size="lg" label="Copy email" />

        <Button variant="ghost" size="lg" asChild>
          <a href={GITHUB} target="_blank" rel="noreferrer noopener">
            GitHub
            <ArrowUpRightIcon data-icon="inline-end" />
          </a>
        </Button>
      </div>

      <Separator />

      {/* Spatial Quick-Portals: direct jump ledger */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Quick Index
          </span>
          <button
            type="button"
            onClick={() => onSelectView("work")}
            className="editorial-link cursor-pointer font-mono text-xs text-muted-foreground"
          >
            Browse all 5 projects →
          </button>
        </div>

        <div className="flex flex-col divide-y divide-border rounded-xl border border-border/80 bg-card/70">
          {portals.map((portal) => (
            <button
              key={portal.index}
              type="button"
              onClick={portal.action}
              className="pressable group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors duration-150 first:rounded-t-xl last:rounded-b-xl hover:bg-muted/60"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {portal.index}
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    {portal.live && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-brand"
                      />
                    )}
                    {portal.eyebrow}
                  </span>
                  <span className="truncate text-sm font-medium text-foreground transition-colors duration-150 group-hover:text-brand">
                    {portal.title}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                  {portal.meta}
                </span>
                <ArrowRightIcon className="size-4 text-muted-foreground transition-transform duration-150 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
