"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CommandPalette } from "./command-palette";
import {
  ARCHITECTURE_LAYERS,
  PROJECTS,
  VIEWS,
  type ArchitectureLayerId,
  type ViewId,
} from "./content";
import { LahoreClock } from "./lahore-clock";
import { SpatialDock } from "./spatial-dock";
import { ThemeToggle } from "./theme-toggle";
import { ConnectView } from "./views/connect-view";
import { CraftView } from "./views/craft-view";
import { NowView } from "./views/now-view";
import { OverviewView } from "./views/overview-view";
import { WorkView } from "./views/work-view";

const SystemsSculpture = dynamic(
  () =>
    import("./systems-sculpture").then((mod) => ({
      default: mod.SystemsSculpture,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="grid size-full place-items-center">
        <span className="font-mono text-xs text-muted-foreground">
          Initializing topology…
        </span>
      </div>
    ),
  }
);

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

function isValidViewId(value: string): value is ViewId {
  return VIEWS.some((v) => v.id === value);
}

/**
 * Spatial Systems Workbench:
 * Replaces the standard agency vertical-scroll template with a persistent
 * full-viewport architectural split stage:
 *  - Left rail: living Three.js sculpture + spatial telemetry that morphs in
 *    sync with the active view, selected project, or capability layer.
 *  - Right stage: instant, focused editorial canvases navigated via a floating
 *    frosted-glass dock, directional stepper, 1–5 keys, or ⌘K palette.
 */
export function SpatialPortfolio() {
  const [activeView, setActiveView] = useState<ViewId>("overview");
  const [activeLayer, setActiveLayer] = useState<ArchitectureLayerId>("schema");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    PROJECTS[0]!.id
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const stageScrollRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const currentViewIndex = VIEWS.findIndex((v) => v.id === activeView);
  const currentViewMeta = VIEWS[currentViewIndex] ?? VIEWS[0]!;
  const currentLayerMeta =
    ARCHITECTURE_LAYERS.find((l) => l.id === activeLayer) ??
    ARCHITECTURE_LAYERS[0]!;

  const selectView = useCallback((view: ViewId, customLayer?: ArchitectureLayerId) => {
    setActiveView(view);
    const meta = VIEWS.find((v) => v.id === view);
    if (customLayer) {
      setActiveLayer(customLayer);
    } else if (meta) {
      setActiveLayer(meta.defaultLayer);
    }
    if (typeof window !== "undefined") {
      const nextHash = view === "overview" ? "" : `#${view}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, "", nextHash || window.location.pathname);
      }
    }
    stageScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const selectProjectAndOpenWork = useCallback(
    (projectId: string) => {
      const project = PROJECTS.find((p) => p.id === projectId);
      setSelectedProjectId(projectId);
      selectView("work", project?.layer ?? "api");
    },
    [selectView]
  );

  // Sync with URL hash on load / hashchange (via external event, never synchronous setState in mount)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (isValidViewId(hash)) {
        selectView(hash);
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [selectView]);

  // Global keyboard shortcuts: ⌘K / Ctrl+K, 1–5, ArrowLeft / ArrowRight
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
        return;
      }

      if (commandOpen) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const matched = VIEWS.find((v) => v.key === e.key);
      if (matched) {
        e.preventDefault();
        selectView(matched.id);
        return;
      }

      if (e.key === "ArrowRight") {
        const nextIdx = (currentViewIndex + 1) % VIEWS.length;
        selectView(VIEWS[nextIdx]!.id);
      } else if (e.key === "ArrowLeft") {
        const prevIdx = (currentViewIndex - 1 + VIEWS.length) % VIEWS.length;
        selectView(VIEWS[prevIdx]!.id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, currentViewIndex, selectView]);

  const stepView = (delta: -1 | 1) => {
    const nextIdx = (currentViewIndex + delta + VIEWS.length) % VIEWS.length;
    selectView(VIEWS[nextIdx]!.id);
  };

  return (
    <div className="relative flex min-h-svh flex-col bg-background text-foreground lg:h-svh lg:overflow-hidden">
      <div className="grid flex-1 lg:min-h-0 lg:grid-cols-12">
        {/* ================================================================
            LEFT PERSISTENT SPATIAL RAIL — Living 3D Architecture Field
           ================================================================ */}
        <aside className="relative flex flex-col border-b border-border bg-surface-2/35 lg:col-span-5 lg:min-h-0 lg:border-r lg:border-b-0">
          <div
            aria-hidden="true"
            className="editorial-grid pointer-events-none absolute inset-0 opacity-70"
          />

          {/* Top Identity Bar */}
          <div className="relative flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border/80 bg-background/70 px-5 backdrop-blur-sm sm:px-6">
            <button
              type="button"
              onClick={() => selectView("overview")}
              className="pressable group inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground"
            >
              <span
                aria-hidden="true"
                className="grid size-6 place-items-center rounded-md border border-border bg-card font-mono text-xs font-medium text-foreground transition-colors duration-150 group-hover:border-brand group-hover:text-brand"
              >
                S
              </span>
              <span className="tracking-tight">Shaheer</span>
            </button>

            <div className="flex items-center gap-3">
              <LahoreClock />
              <div className="lg:hidden">
                <ThemeToggle />
              </div>
            </div>
          </div>

          {/* Open 3D Spatial Canvas */}
          <div className="relative flex h-64 flex-col sm:h-72 lg:h-auto lg:min-h-0 lg:flex-1">
            {/* Corner registration ticks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-4 size-3 border-t border-l border-line-strong"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 size-3 border-t border-r border-line-strong"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 size-3 border-b border-l border-line-strong"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 bottom-4 size-3 border-r border-b border-line-strong"
            />

            {/* Floating top telemetry */}
            <div className="pointer-events-none absolute inset-x-6 top-5 z-10 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <SparklesIcon className="size-3.5 text-brand" />
                <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                  SYS.{currentLayerMeta.index} {"//"} {currentLayerMeta.label}
                </span>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                {pulseCount > 0 ? `PULSE ×${pulseCount}` : "CLICK TO PULSE"}
              </span>
            </div>

            <div className="size-full">
              <SystemsSculpture
                activeLayer={activeLayer}
                onPulse={() => setPulseCount((c) => c + 1)}
              />
            </div>

            {/* Subtle interactive 3D layer switcher bar */}
            <div className="absolute inset-x-5 bottom-4 z-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <ToggleGroup
                type="single"
                value={activeLayer}
                onValueChange={(value) => {
                  if (
                    value === "schema" ||
                    value === "api" ||
                    value === "interface"
                  ) {
                    setActiveLayer(value);
                  }
                }}
                spacing={1}
                className="rounded-lg border border-border/80 bg-card/85 p-1 backdrop-blur-sm"
                aria-label="Sculpture architectural layer"
              >
                {ARCHITECTURE_LAYERS.map((layer) => (
                  <ToggleGroupItem
                    key={layer.id}
                    value={layer.id}
                    size="sm"
                    className="pressable h-6 cursor-pointer rounded-md px-2 font-mono text-[11px] data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                  >
                    {layer.index} {layer.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>

              <span className="hidden truncate font-mono text-[10px] tracking-wider text-brand xl:inline">
                {currentLayerMeta.spec}
              </span>
            </div>
          </div>

          {/* Left Rail Bottom Signature (desktop) */}
          <div className="relative hidden shrink-0 items-center justify-between border-t border-border/80 bg-background/70 px-6 py-3.5 backdrop-blur-sm lg:flex">
            <p className="font-display text-base text-foreground italic">
              Build the boring parts well.
            </p>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              © {new Date().getFullYear()}
            </span>
          </div>
        </aside>

        {/* ================================================================
            RIGHT DYNAMIC STAGE — Focused Interactive Editorial Canvases
           ================================================================ */}
        <section className="relative flex min-h-0 flex-col bg-background lg:col-span-7">
          {/* Stage Top Bar (coordinates + prev/next stepper + theme toggle) */}
          <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border/80 px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-brand">
                {currentViewMeta.spec}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-line-strong sm:inline"
              >
                —
              </span>
              <span className="hidden truncate text-xs text-muted-foreground sm:inline">
                {currentViewMeta.caption}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  onClick={() => stepView(-1)}
                  aria-label="Previous view"
                  className="cursor-pointer"
                >
                  <ChevronLeftIcon />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  onClick={() => stepView(1)}
                  aria-label="Next view"
                  className="cursor-pointer"
                >
                  <ChevronRightIcon />
                </Button>
              </div>

              <div className="hidden lg:block">
                <ThemeToggle />
              </div>
            </div>
          </div>

          {/* Scrollable Active Canvas */}
          <div
            ref={stageScrollRef}
            className="flex-1 overflow-y-auto px-5 pt-8 pb-28 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12 lg:pb-32"
          >
            <div className="mx-auto w-full max-w-2xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeView}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          transform: "translateY(10px)",
                          filter: "blur(2px)",
                        }
                  }
                  animate={{
                    opacity: 1,
                    transform: "translateY(0px)",
                    filter: "blur(0px)",
                  }}
                  exit={
                    reduceMotion
                      ? undefined
                      : {
                          opacity: 0,
                          transform: "translateY(-6px)",
                          filter: "blur(2px)",
                        }
                  }
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                >
                  {activeView === "overview" && (
                    <OverviewView
                      onSelectView={selectView}
                      onSelectProject={selectProjectAndOpenWork}
                    />
                  )}
                  {activeView === "work" && (
                    <WorkView
                      selectedProjectId={selectedProjectId}
                      onSelectProject={(projectId, layer) => {
                        setSelectedProjectId(projectId);
                        setActiveLayer(layer);
                      }}
                    />
                  )}
                  {activeView === "craft" && (
                    <CraftView onLayerChange={setActiveLayer} />
                  )}
                  {activeView === "now" && <NowView />}
                  {activeView === "connect" && <ConnectView />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Subtle bottom fade behind the stage-centered floating dock */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-background via-background/85 to-transparent lg:block"
          />

          {/* Floating Glass Spatial Dock (centered in right stage on desktop, fixed bottom on mobile) */}
          <SpatialDock
            activeView={activeView}
            onSelectView={selectView}
            onOpenCommand={() => setCommandOpen(true)}
          />
        </section>
      </div>

      {/* Instant ⌘K Quick Jump Command Palette */}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectView={selectView}
        onSelectProject={selectProjectAndOpenWork}
      />
    </div>
  );
}
