"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { setTheme, useTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const OPTIONS: {
  value: Theme;
  label: string;
  Icon: React.ComponentType;
}[] = [
  { value: "system", label: "System theme", Icon: MonitorIcon },
  { value: "light", label: "Light theme", Icon: SunIcon },
  { value: "dark", label: "Dark theme", Icon: MoonIcon },
];

export function ThemeToggle({ className }: { className?: string }) {
  const active = useTheme();

  return (
    <ToggleGroup
      type="single"
      size="sm"
      spacing={0}
      variant="outline"
      value={active ?? ""}
      onValueChange={(next) => {
        if (next === "system" || next === "light" || next === "dark") {
          setTheme(next);
        }
      }}
      aria-label="Color theme"
      className={cn("bg-card", className)}
    >
      {OPTIONS.map(({ value, label, Icon }) => (
        <Tooltip key={value}>
          <TooltipTrigger asChild>
            <ToggleGroupItem
              value={value}
              aria-label={label}
              className="pressable cursor-pointer data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
            >
              <Icon />
            </ToggleGroupItem>
          </TooltipTrigger>
          <TooltipContent sideOffset={6}>{label}</TooltipContent>
        </Tooltip>
      ))}
    </ToggleGroup>
  );
}
