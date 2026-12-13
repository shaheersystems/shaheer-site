"use client";

import {
  CompassIcon,
  FolderGit2Icon,
  LayersIcon,
  MailIcon,
  NotebookPenIcon,
  SearchIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { VIEWS, type ViewId } from "./content";

const VIEW_ICONS: Record<ViewId, React.ComponentType<{ className?: string }>> = {
  overview: CompassIcon,
  work: FolderGit2Icon,
  craft: LayersIcon,
  now: NotebookPenIcon,
  connect: MailIcon,
};

type SpatialDockProps = {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  onOpenCommand: () => void;
};

/**
 * Floating frosted-glass spatial navigation dock.
 * Replaces traditional top-bar + endless scroll with instant 1-click and
 * 1-5 keyboard spatial navigation.
 */
export function SpatialDock({
  activeView,
  onSelectView,
  onOpenCommand,
}: SpatialDockProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 lg:absolute lg:bottom-5">
      <nav
        aria-label="Workspace views"
        className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-border/90 bg-card/95 p-1.5 shadow-lg backdrop-blur-md"
      >
        {VIEWS.map((view) => {
          const isActive = activeView === view.id;
          const Icon = VIEW_ICONS[view.id];

          return (
            <button
              key={view.id}
              type="button"
              onClick={() => onSelectView(view.id)}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "pressable relative flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3.5 sm:text-sm",
                isActive
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="spatial-dock-pill"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", duration: 0.36, bounce: 0.14 }
                  }
                  className="absolute inset-0 rounded-xl bg-primary"
                />
              )}
              <Icon className="relative size-4 shrink-0" />
              <span className="relative hidden xs:inline sm:inline">
                {view.shortLabel}
              </span>
              <kbd
                className={cn(
                  "relative hidden rounded px-1 py-0.5 font-mono text-[10px] leading-none md:inline-block",
                  isActive
                    ? "bg-primary-foreground/15 text-primary-foreground/85"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {view.key}
              </kbd>
            </button>
          );
        })}

        <Separator orientation="vertical" className="mx-1 h-5" />

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open quick command palette"
              className="pressable flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <SearchIcon className="size-3.5 shrink-0" />
              <kbd className="hidden font-mono text-[10px] sm:inline">⌘K</kbd>
            </button>
          </TooltipTrigger>
          <TooltipContent sideOffset={8}>Quick jump (⌘K / Ctrl+K)</TooltipContent>
        </Tooltip>
      </nav>
    </div>
  );
}
