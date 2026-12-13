"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  DatabaseIcon,
  GlobeIcon,
  SmartphoneIcon,
  WrenchIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  PRACTICE,
  SERVICES,
  type ArchitectureLayerId,
} from "../content";

const SERVICE_ICONS = [GlobeIcon, DatabaseIcon, SmartphoneIcon, WrenchIcon];

type CraftViewProps = {
  onLayerChange: (layer: ArchitectureLayerId) => void;
};

/**
 * Interactive Layered Capabilities Explorer.
 * Clicking any engineering layer expands its philosophy and morphs the
 * live 3D sculpture on the left rail to reflect that architectural plane.
 */
export function CraftView({ onLayerChange }: CraftViewProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0]!.id);

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-xs tracking-wider text-brand uppercase">
          03 / Practice &amp; Capabilities
        </span>
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Built to survive{" "}
          <em className="font-display text-[1.12em] font-normal italic">
            year three.
          </em>
        </h1>
        <p className="max-w-xl pt-1 text-sm leading-relaxed text-muted-foreground">
          Whether joining a small product team from zero or untangling a
          codebase under pressure, the goal stays constant: durable data models,
          explicit failure paths, and calm interfaces.
        </p>
      </div>

      {/* Interactive Layered Stack */}
      <div className="flex flex-col gap-2.5">
        {SERVICES.map((service, index) => {
          const Icon = SERVICE_ICONS[index] ?? GlobeIcon;
          const isOpen = activeId === service.id;

          return (
            <div
              key={service.id}
              className={cn(
                "rounded-xl border transition-colors duration-150",
                isOpen
                  ? "border-line-strong bg-card shadow-xs"
                  : "border-border/80 bg-card/60 hover:border-line-strong"
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  setActiveId(service.id);
                  onLayerChange(service.layer);
                }}
                className="pressable flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-lg border transition-colors duration-150",
                      isOpen
                        ? "border-brand/40 bg-brand-soft text-brand"
                        : "border-border bg-surface-2/60 text-foreground"
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-foreground">
                      {service.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {service.blurb}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {service.index}
                </span>
              </button>

              {isOpen && (
                <div className="flex flex-col gap-4 border-t border-border/70 px-4 pt-3.5 pb-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.detail}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {service.stack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className="font-mono text-[11px] font-normal"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] tracking-wider text-brand uppercase">
                      LAYER: {service.layer}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Separator />

      {/* Practice / Building strip */}
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          Building
        </span>
        <div className="grid gap-3 sm:grid-cols-2">
          {PRACTICE.map((track) => {
            const inner = (
              <div className="surface-interactive flex h-full flex-col justify-between gap-2 rounded-xl border border-border/80 bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {track.title}
                    </span>
                    <Badge variant="secondary" className="font-mono text-[10px]">
                      {track.role}
                    </Badge>
                  </div>
                  {track.external && (
                    <ArrowUpRightIcon className="size-4 text-muted-foreground" />
                  )}
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {track.blurb}
                </p>
              </div>
            );

            return track.href ? (
              <a
                key={track.title}
                href={track.href}
                target="_blank"
                rel="noreferrer noopener"
                className="block rounded-xl"
              >
                {inner}
              </a>
            ) : (
              <div key={track.title}>{inner}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
