"use client";

import { useMemo } from "react";
import type { AgentInput, ViralBlueprint } from "@/lib/generator";

export interface BlueprintViewProps {
  input?: AgentInput;
  blueprint?: ViralBlueprint;
}

const sectionStyles =
  "rounded-3xl border border-zinc-200 bg-white/80 p-5 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60";

function Pill({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
      {text}
    </span>
  );
}

export function BlueprintView({ input, blueprint }: BlueprintViewProps) {
  const hasResult = Boolean(blueprint);

  const metadata = useMemo(() => {
    if (!input || !blueprint) return [];
    return [
      `Tone: ${input.tone}`,
      `Pacing: ${input.pacing}`,
      `Goal: ${input.goal}`,
      `Length: ${input.durationSeconds}s`,
      input.platformFocus ? `Platform: ${input.platformFocus}` : undefined,
      input.monetization ? `Monetization: ${input.monetization}` : undefined,
    ].filter(Boolean) as string[];
  }, [input, blueprint]);

  if (!hasResult) {
    return (
      <div
        className={`${sectionStyles} flex h-full min-h-[320px] flex-col items-center justify-center text-center`}
      >
        <span className="text-5xl">🎬</span>
        <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          No blueprint yet
        </h2>
        <p className="mt-2 max-w-xs text-sm text-zinc-600 dark:text-zinc-400">
          Configure your topic on the left and let the agent architect
          everything—from hook to CTA—in under a second.
        </p>
      </div>
    );
  }

  if (!blueprint) return null;

  return (
    <div className="grid gap-5">
      <section className={`${sectionStyles} space-y-3`}>
        <header className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {metadata.map((item) => (
              <Pill key={item} text={item} />
            ))}
          </div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Hook Blueprint
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            {blueprint.hook.replace("Quick note:", "").trim()}
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <h3 className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Title Angles
            </h3>
            <ul className="mt-2 grid gap-2 text-sm text-zinc-700 dark:text-zinc-200">
              {blueprint.titleIdeas.map((title) => (
                <li
                  key={title}
                  className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {title}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Retention Mechanics
            </h3>
            <ul className="mt-2 grid gap-2 text-sm text-zinc-700 dark:text-zinc-200">
              {blueprint.retentionMechanics.map((mechanic) => (
                <li
                  key={mechanic}
                  className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {mechanic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${sectionStyles} space-y-4`}>
        <header className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              Shot-by-Shot Scripting
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              Each beat includes timestamp, voiceover, suggested visuals, and
              retention plays.
            </p>
          </div>
          <Pill text="Timeline Flow" />
        </header>

        <ul className="grid gap-3 text-sm">
          {blueprint.segments.map((segment) => (
            <li
              key={segment.label}
              className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-zinc-900 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-white dark:bg-white dark:text-black">
                  {segment.timestamp}
                </span>
                <span className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {segment.label}
                </span>
              </div>
              <p className="mt-2 font-medium text-zinc-900 dark:text-zinc-100">
                {segment.voiceover}
              </p>
              <div className="mt-3 flex flex-col gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                <p>
                  <span className="font-semibold">Visual:</span>{" "}
                  {segment.visual}
                </p>
                <p>
                  <span className="font-semibold">Retention:</span>{" "}
                  {segment.retention}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${sectionStyles} grid gap-4 lg:grid-cols-2`}>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            CTA Stack
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            {input?.callToAction || blueprint.cta}
          </p>
          <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Description & Hashtags
          </h3>
          <pre className="mt-2 whitespace-pre-wrap rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200">
            {blueprint.description}
            {"\n\n"}
            {blueprint.hashtags.join(" ")}
          </pre>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Caption Beatmap
          </h3>
          <ul className="mt-2 grid gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            {blueprint.captionBeats.map((beat) => (
              <li
                key={beat}
                className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {beat}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${sectionStyles} grid gap-4 lg:grid-cols-3`}>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            B-Roll & Shot Ideas
          </h3>
          <ul className="mt-2 grid gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            {blueprint.brollIdeas.map((idea) => (
              <li
                key={idea}
                className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {idea}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Sound Design
          </h3>
          <ul className="mt-2 grid gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            {blueprint.soundDesign.map((sound) => (
              <li
                key={sound}
                className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {sound}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Editing Formula
          </h3>
          <ul className="mt-2 grid gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            {blueprint.editingFormula.map((line) => (
              <li
                key={line}
                className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${sectionStyles} grid gap-4 lg:grid-cols-3`}>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Launch Checklist
          </h3>
          <ul className="mt-2 grid gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            {blueprint.uploadChecklist.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Remix Prompts
          </h3>
          <ul className="mt-2 grid gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            {blueprint.remixPrompts.map((prompt) => (
              <li
                key={prompt}
                className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {prompt}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            Testing & Analytics
          </h3>
          <ul className="mt-2 grid gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            {blueprint.analyticsPlan.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-zinc-200 bg-white px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {item}
              </li>
            ))}
          </ul>
          <ul className="mt-2 grid gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            {blueprint.testingMatrix.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-dashed border-zinc-200 px-3 py-2 dark:border-zinc-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
