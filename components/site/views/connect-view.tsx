"use client";

import { useState } from "react";
import { ArrowUpRightIcon, MailIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CopyEmailButton } from "../copy-email-button";
import { CONNECT_PROMPTS, EMAIL, GITHUB, LOCATION } from "../content";

export function ConnectView() {
  const [topicId, setTopicId] = useState<string>(CONNECT_PROMPTS[0].id);

  const selectedTopic =
    CONNECT_PROMPTS.find((item) => item.id === topicId) ?? CONNECT_PROMPTS[0];

  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    selectedTopic.subject
  )}`;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs tracking-wider text-brand uppercase">
          05 / Direct Line
        </span>
        <h1 className="text-4xl leading-[1.08] font-medium tracking-tight text-foreground sm:text-5xl">
          Have something{" "}
          <em className="font-display text-[1.12em] font-normal text-brand italic">
            worth building?
          </em>
        </h1>
        <p className="max-w-lg pt-2 text-base leading-relaxed text-muted-foreground">
          Reach me at{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="editorial-link font-medium text-foreground"
          >
            {EMAIL}
          </a>{" "}
          or on{" "}
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer noopener"
            className="editorial-link font-medium text-foreground"
          >
            GitHub
          </a>
          . I read everything; I answer the specific ones first.
        </p>
      </div>

      {/* Topic context picker */}
      <div className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-card p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Choose a subject starter
          </span>
          <span className="font-mono text-[11px] text-brand">
            {selectedTopic.subject}
          </span>
        </div>

        <ToggleGroup
          type="single"
          value={topicId}
          onValueChange={(value) => {
            if (value) setTopicId(value);
          }}
          spacing={2}
          className="flex w-full flex-wrap justify-start"
          aria-label="Conversation topic"
        >
          {CONNECT_PROMPTS.map((prompt) => (
            <ToggleGroupItem
              key={prompt.id}
              value={prompt.id}
              variant="outline"
              size="sm"
              className="pressable cursor-pointer rounded-lg px-3 text-xs data-[state=on]:border-brand/50 data-[state=on]:bg-brand-soft data-[state=on]:text-brand"
            >
              {prompt.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <Separator className="my-1" />

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button size="lg" asChild>
            <a href={mailtoHref}>
              <MailIcon data-icon="inline-start" />
              Open email draft
            </a>
          </Button>

          <CopyEmailButton variant="outline" size="lg" label={EMAIL} />

          <Button variant="ghost" size="lg" asChild>
            <a href={GITHUB} target="_blank" rel="noreferrer noopener">
              shaheersystems
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </div>

      {/* Calm working metadata */}
      <dl className="grid grid-cols-2 gap-4 pt-1 sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <dt className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Location
          </dt>
          <dd className="text-sm font-medium text-foreground">{LOCATION}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Engagement
          </dt>
          <dd className="text-sm font-medium text-foreground">
            Contract · Async remote
          </dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Motto
          </dt>
          <dd className="font-display text-base text-foreground italic">
            Build the boring parts well.
          </dd>
        </div>
      </dl>
    </div>
  );
}
