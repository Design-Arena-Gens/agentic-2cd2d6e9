"use client";

import { useMemo, useState } from "react";
import type { AgentInput, Pacing, Tone } from "@/lib/generator";

type Goal = AgentInput["goal"];

const toneOptions: { value: Tone; label: string; description: string }[] = [
  {
    value: "hype",
    label: "Hype",
    description: "High-energy punchlines with quick pattern interrupts.",
  },
  {
    value: "story",
    label: "Story",
    description: "Cinematic storytelling with cliffhangers and reveals.",
  },
  {
    value: "educational",
    label: "Edu",
    description: "Value dense explainer cadence with crisp delivery.",
  },
  {
    value: "controversial",
    label: "Spicy",
    description: "Contrarian takes engineered for debate and stitches.",
  },
  {
    value: "inspirational",
    label: "Inspire",
    description: "Emotional peaks and motivational momentum.",
  },
];

const pacingOptions: { value: Pacing; label: string }[] = [
  { value: "turbo", label: "Turbo (0.3s beats)" },
  { value: "fast", label: "Fast (0.6s beats)" },
  { value: "cinematic", label: "Cinematic (story arcs)" },
  { value: "chill", label: "Chill (lo-fi flow)" },
];

const goalOptions: { value: Goal; label: string }[] = [
  { value: "subscribe", label: "Grow Subscribers" },
  { value: "click", label: "Drive Link Clicks" },
  { value: "share", label: "Farm Shares" },
  { value: "lead", label: "Capture Leads" },
];

const monetizationOptions: {
  value: NonNullable<AgentInput["monetization"]>;
  label: string;
}[] = [
  { value: "affiliate", label: "Affiliate Push" },
  { value: "product", label: "Own Product" },
  { value: "service", label: "Service Offer" },
  { value: "community", label: "Community / Cohort" },
];

const platformOptions = [
  { value: "youtube", label: "YouTube Shorts" },
  { value: "tiktok", label: "TikTok" },
  { value: "instagram", label: "Instagram Reels" },
];

export interface AgentFormProps {
  loading?: boolean;
  onGenerate: (input: AgentInput) => Promise<void>;
}

function sanitizeDuration(value: string) {
  const next = Number.parseInt(value, 10);
  if (Number.isNaN(next)) return 30;
  return Math.min(60, Math.max(12, next));
}

export function AgentForm({ loading, onGenerate }: AgentFormProps) {
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("ambitious creators");
  const [tone, setTone] = useState<Tone>("hype");
  const [pacing, setPacing] = useState<Pacing>("fast");
  const [goal, setGoal] = useState<Goal>("subscribe");
  const [durationSeconds, setDurationSeconds] = useState(32);
  const [platformFocus, setPlatformFocus] =
    useState<NonNullable<AgentInput["platformFocus"]>>("youtube");
  const [monetization, setMonetization] =
    useState<NonNullable<AgentInput["monetization"]>>();
  const [callToAction, setCallToAction] = useState("");
  const [includeCaptions, setIncludeCaptions] = useState(true);
  const [includeShotList, setIncludeShotList] = useState(true);

  const disabled = topic.trim().length === 0 || loading;

  const memoizedConfig = useMemo(
    () => ({
      topic: topic.trim(),
      audience: audience.trim(),
      tone,
      pacing,
      goal,
      durationSeconds,
      platformFocus,
      monetization,
      callToAction: callToAction.trim() || undefined,
      includeCaptions,
      includeShotList,
    }),
    [
      topic,
      audience,
      tone,
      pacing,
      goal,
      durationSeconds,
      platformFocus,
      monetization,
      callToAction,
      includeCaptions,
      includeShotList,
    ],
  );

  return (
    <form
      className="grid gap-6 rounded-3xl border border-zinc-200 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-black/40"
      onSubmit={async (event) => {
        event.preventDefault();
        if (disabled) return;
        await onGenerate(memoizedConfig);
      }}
    >
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Viral Shorts Agent
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Feed the agent a topic and it returns a shot-by-shot viral blueprint.
          </p>
        </div>
        <span className="rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-300">
          Auto-optimizing hooks
        </span>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Topic / Offer
          </span>
          <input
            required
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="e.g. 5 AI automations that print leads"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-white dark:focus:ring-white/20"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Core Audience
          </span>
          <input
            value={audience}
            onChange={(event) => setAudience(event.target.value)}
            placeholder="e.g. solo SaaS founders"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-white dark:focus:ring-white/20"
          />
        </label>

        <fieldset className="grid gap-3 md:col-span-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Narrative Tone
          </span>
          <div className="grid gap-2 md:grid-cols-3">
            {toneOptions.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setTone(item.value)}
                className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                  tone === item.value
                    ? "border-zinc-900 bg-zinc-900 text-white shadow-lg dark:border-white dark:bg-white dark:text-black"
                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                }`}
              >
                <span className="font-semibold">{item.label}</span>
                <p className="mt-1 text-xs opacity-80">{item.description}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="grid gap-3">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Beat Tempo
          </span>
          <div className="grid gap-2">
            {pacingOptions.map((item) => (
              <label
                key={item.value}
                className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
              >
                <span>{item.label}</span>
                <input
                  type="radio"
                  name="pacing"
                  checked={pacing === item.value}
                  onChange={() => setPacing(item.value)}
                />
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="grid gap-3">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Conversion Goal
          </span>
          <div className="grid gap-2">
            {goalOptions.map((item) => (
              <label
                key={item.value}
                className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
              >
                <span>{item.label}</span>
                <input
                  type="radio"
                  name="goal"
                  checked={goal === item.value}
                  onChange={() => setGoal(item.value)}
                />
              </label>
            ))}
          </div>
        </fieldset>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            CTA Copy (optional override)
          </span>
          <input
            value={callToAction}
            onChange={(event) => setCallToAction(event.target.value)}
            placeholder="e.g. Comment 'AI' for the toolkit"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-white dark:focus:ring-white/20"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Platform Focus
          </span>
          <select
            value={platformFocus}
            onChange={(event) =>
              setPlatformFocus(event.target.value as typeof platformFocus)
            }
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-white dark:focus:ring-white/20"
          >
            {platformOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Monetization Layer
          </span>
          <select
            value={monetization ?? ""}
            onChange={(event) =>
              setMonetization(
                (event.target.value || undefined) as typeof monetization,
              )
            }
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-white dark:focus:ring-white/20"
          >
            <option value="">No direct monetization</option>
            {monetizationOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
            Final Cut Length (seconds)
          </span>
          <input
            type="number"
            min={12}
            max={60}
            value={durationSeconds}
            onChange={(event) =>
              setDurationSeconds(sanitizeDuration(event.target.value))
            }
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:border-white dark:focus:ring-white/20"
          />
        </label>

        <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <p className="font-medium text-zinc-700 dark:text-zinc-200">
              Include Caption Strategy
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Adds beat-by-beat subtitle plan.
            </p>
          </div>
          <input
            type="checkbox"
            checked={includeCaptions}
            onChange={(event) => setIncludeCaptions(event.target.checked)}
          />
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <p className="font-medium text-zinc-700 dark:text-zinc-200">
              Include Shot List
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Adds b-roll and camera move suggestions.
            </p>
          </div>
          <input
            type="checkbox"
            checked={includeShotList}
            onChange={(event) => setIncludeShotList(event.target.checked)}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={disabled}
        className="group flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-zinc-600 dark:bg-white dark:text-black dark:hover:bg-zinc-100"
      >
        {loading ? (
          <>
            <span className="h-2 w-2 animate-ping rounded-full bg-white" />
            Calibrating viral blueprint…
          </>
        ) : (
          <>
            <span className="text-lg">⚡</span> Generate Viral Blueprint
          </>
        )}
      </button>

      <pre className="hidden rounded-2xl bg-zinc-900/90 p-4 text-xs text-zinc-100 dark:bg-zinc-100/10">
        {JSON.stringify(memoizedConfig, null, 2)}
      </pre>
    </form>
  );
}
