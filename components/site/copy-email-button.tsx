"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EMAIL } from "./content";

type CopyEmailButtonProps = {
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
  label?: string;
  className?: string;
};

/**
 * Emil Kowalski blur-masked crossfade state button: swaps idle -> copied
 * with subtle blur + opacity blending so the transition feels like one fluid
 * transformation rather than two labels blinking over each other.
 */
export function CopyEmailButton({
  variant = "outline",
  size = "lg",
  label = EMAIL,
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const timerRef = useRef<number | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (blurTimerRef.current) window.clearTimeout(blurTimerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setTransitioning(true);
      blurTimerRef.current = window.setTimeout(() => {
        setCopied(true);
        setTransitioning(false);
      }, 90);

      toast.success("Email copied to clipboard", {
        description: EMAIL,
      });

      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setTransitioning(true);
        blurTimerRef.current = window.setTimeout(() => {
          setCopied(false);
          setTransitioning(false);
        }, 90);
      }, 2200);
    } catch {
      toast.error("Couldn't copy email", {
        description: `Reach me directly at ${EMAIL}`,
      });
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleCopy}
      className={cn("cursor-pointer", className)}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 transition-[filter,opacity] duration-150 ease-[var(--ease-out)]",
          transitioning ? "opacity-55 blur-[2px]" : "opacity-100 blur-0"
        )}
      >
        {copied ? (
          <CheckIcon data-icon="inline-start" />
        ) : (
          <CopyIcon data-icon="inline-start" />
        )}
        <span>{copied ? "Copied email" : label}</span>
      </span>
    </Button>
  );
}
