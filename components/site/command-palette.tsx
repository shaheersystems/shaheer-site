"use client";

import {
  ArrowUpRightIcon,
  CompassIcon,
  CopyIcon,
  FolderGit2Icon,
  LayersIcon,
  MailIcon,
  MonitorIcon,
  MoonIcon,
  NotebookPenIcon,
  SparklesIcon,
  SunIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { setTheme } from "@/lib/theme";
import {
  EMAIL,
  GITHUB,
  PROJECTS,
  VIEWS,
  type ViewId,
} from "./content";

const VIEW_ICONS: Record<ViewId, React.ComponentType> = {
  overview: CompassIcon,
  work: FolderGit2Icon,
  craft: LayersIcon,
  now: NotebookPenIcon,
  connect: MailIcon,
};

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectView: (view: ViewId) => void;
  onSelectProject: (projectId: string) => void;
};

/**
 * Keyboard-triggered quick jump palette (⌘K / Ctrl+K).
 * Follows Emil Kowalski's Raycast principle: zero open/close animation
 * so keyboard navigation feels instantaneous.
 */
export function CommandPalette({
  open,
  onOpenChange,
  onSelectView,
  onSelectProject,
}: CommandPaletteProps) {
  const run = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast.success("Email copied to clipboard", { description: EMAIL });
    } catch {
      toast.error("Couldn't copy email", { description: EMAIL });
    }
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Quick navigation"
      description="Jump to a section, project, or action."
      className="animate-none duration-0 sm:max-w-lg"
    >
      <Command>
        <CommandInput placeholder="Jump to view, project, or action..." />
        <CommandList>
          <CommandEmpty>No matching views or actions.</CommandEmpty>

          <CommandGroup heading="Views">
            {VIEWS.map((view) => {
              const Icon = VIEW_ICONS[view.id];
              return (
                <CommandItem
                  key={view.id}
                  onSelect={() => run(() => onSelectView(view.id))}
                >
                  <Icon />
                  <span>{view.label}</span>
                  <CommandShortcut>{view.key}</CommandShortcut>
                </CommandItem>
              );
            })}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Projects">
            {PROJECTS.map((project) => (
              <CommandItem
                key={project.id}
                onSelect={() => run(() => onSelectProject(project.id))}
              >
                <SparklesIcon />
                <span className="truncate">{project.title}</span>
                <CommandShortcut>{project.context}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => run(copyEmail)}>
              <CopyIcon />
              <span>Copy email ({EMAIL})</span>
            </CommandItem>
            <CommandItem
              onSelect={() =>
                run(() => {
                  window.open(GITHUB, "_blank", "noopener,noreferrer");
                })
              }
            >
              <ArrowUpRightIcon />
              <span>Open GitHub (shaheersystems)</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Theme">
            <CommandItem onSelect={() => run(() => setTheme("light"))}>
              <SunIcon />
              <span>Light theme</span>
            </CommandItem>
            <CommandItem onSelect={() => run(() => setTheme("dark"))}>
              <MoonIcon />
              <span>Dark theme</span>
            </CommandItem>
            <CommandItem onSelect={() => run(() => setTheme("system"))}>
              <MonitorIcon />
              <span>System theme</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
