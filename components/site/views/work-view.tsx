"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  FolderGit2Icon,
  LayersIcon,
  MailIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import {
  EMAIL,
  PROJECTS,
  type ArchitectureLayerId,
  type ProjectCategory,
} from "../content";

const FILTER_OPTIONS: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "platforms", label: "Platforms" },
  { value: "open-source", label: "Open source" },
];

type WorkViewProps = {
  selectedProjectId: string;
  onSelectProject: (projectId: string, layer: ArchitectureLayerId) => void;
};

/**
 * Interactive Split-Archive + Inline Dossier.
 * Selecting or focusing any project immediately morphs the persistent 3D
 * sculpture on the left rail and swaps the inline engineering brief below.
 */
export function WorkView({
  selectedProjectId,
  onSelectProject,
}: WorkViewProps) {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const activeProject =
    visibleProjects.find((p) => p.id === selectedProjectId) ??
    visibleProjects[0] ??
    PROJECTS[0]!;

  return (
    <div className="flex flex-col gap-7">
      {/* Header + category filter */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs tracking-wider text-brand uppercase">
            02 / Archive
          </span>
          <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Systems shipped &amp;{" "}
            <em className="font-display text-[1.12em] font-normal italic">
              in progress.
            </em>
          </h1>
        </div>

        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={(value) => {
            if (
              value === "all" ||
              value === "platforms" ||
              value === "open-source"
            ) {
              setFilter(value);
              const nextList =
                value === "all"
                  ? PROJECTS
                  : PROJECTS.filter((p) => p.category === value);
              const first = nextList[0];
              if (first && !nextList.some((p) => p.id === selectedProjectId)) {
                onSelectProject(first.id, first.layer);
              }
            }
          }}
          spacing={1}
          className="rounded-lg bg-muted p-1"
          aria-label="Filter projects"
        >
          {FILTER_OPTIONS.map((option) => (
            <ToggleGroupItem
              key={option.value}
              value={option.value}
              size="sm"
              className="pressable cursor-pointer rounded-md px-3 text-xs data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-xs"
            >
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      {/* Interactive Architectural Project Index */}
      <div
        role="listbox"
        aria-label="Projects"
        className="flex flex-col divide-y divide-border rounded-xl border border-border/80 bg-card/80"
      >
        {visibleProjects.map((project) => {
          const isSelected = project.id === activeProject.id;
          return (
            <button
              key={project.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => onSelectProject(project.id, project.layer)}
              className={cn(
                "pressable group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors duration-150 first:rounded-t-xl last:rounded-b-xl",
                isSelected
                  ? "bg-surface-2/85"
                  : "hover:bg-muted/50"
              )}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className={cn(
                    "font-mono text-xs tabular-nums transition-colors duration-150",
                    isSelected ? "text-brand" : "text-muted-foreground"
                  )}
                >
                  {project.index}
                </span>
                <span
                  className={cn(
                    "truncate text-sm font-medium transition-colors duration-150",
                    isSelected
                      ? "text-foreground"
                      : "text-foreground/80 group-hover:text-foreground"
                  )}
                >
                  {project.title}
                </span>
                {project.current && (
                  <Badge className="bg-brand text-on-brand">Current</Badge>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                {!project.current && (
                  <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                    {project.context}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 rounded-full transition-colors duration-150",
                    isSelected ? "bg-brand" : "bg-line"
                  )}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Inline Dossier Panel */}
      <article className="flex flex-col gap-5 rounded-2xl border border-border/90 bg-card p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-brand">
                DOSSIER {activeProject.index}
              </span>
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
              <span className="font-mono text-xs text-muted-foreground uppercase">
                {activeProject.context}
              </span>
            </div>
            <h2 className="text-2xl font-medium tracking-tight text-foreground">
              {activeProject.title}
            </h2>
          </div>

          {activeProject.href ? (
            <Button variant="default" size="sm" asChild>
              <a
                href={activeProject.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                <FolderGit2Icon data-icon="inline-start" />
                Repository
                <ArrowUpRightIcon data-icon="inline-end" />
              </a>
            </Button>
          ) : (
            <Button variant="outline" size="sm" asChild>
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                  `Regarding ${activeProject.title}`
                )}`}
              >
                <MailIcon data-icon="inline-start" />
                Ask about this
              </a>
            </Button>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {activeProject.summary}
        </p>

        <Separator />

        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Engineering Scope
          </span>
          <ul className="flex flex-col gap-2.5">
            {activeProject.focus.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {activeProject.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="font-mono text-[11px] font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            {activeProject.repoLabel ? (
              <>
                <FolderGit2Icon className="size-3.5" />
                {activeProject.repoLabel}
              </>
            ) : (
              <>
                <LayersIcon className="size-3.5" />
                Production system
              </>
            )}
          </span>
        </div>
      </article>
    </div>
  );
}
