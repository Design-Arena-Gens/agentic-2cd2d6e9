"use client";

import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { AgentForm } from "@/components/AgentForm";
import { BlueprintView } from "@/components/BlueprintView";
import type { AgentInput, ViralBlueprint } from "@/lib/generator";

interface AgentResponse {
  input: AgentInput;
  blueprint: ViralBlueprint;
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agentResponse, setAgentResponse] = useState<AgentResponse>();

  const handleGenerate = async (payload: AgentInput) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error ?? "Generation failed.");
      }

      const data = (await response.json()) as AgentResponse;
      setAgentResponse(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unexpected error occurred.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const gradientStyle = useMemo(
    () =>
      ({
        backgroundImage:
          "radial-gradient(circle at top left, rgba(244, 63, 94, 0.18), transparent 45%), radial-gradient(circle at 90% 10%, rgba(56, 189, 248, 0.14), transparent 40%), radial-gradient(circle at 20% 80%, rgba(34, 197, 94, 0.16), transparent 45%)",
      }) satisfies CSSProperties,
    [],
  );

  return (
    <div
      className="min-h-screen bg-zinc-50 pb-16 pt-20 text-zinc-900 antialiased dark:bg-black dark:text-zinc-100"
      style={gradientStyle}
    >
      <main className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:px-8">
        <AgentForm loading={loading} onGenerate={handleGenerate} />
        <div className="relative">
          {error ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-red-200 bg-red-50/60 p-6 text-center text-red-700 shadow-sm dark:border-red-400/30 dark:bg-red-400/10 dark:text-red-200">
              <span className="text-4xl">🚨</span>
              <p className="mt-3 text-sm font-medium">{error}</p>
              <p className="mt-2 text-xs opacity-80">
                Refresh and try again—most issues resolve instantly.
              </p>
            </div>
          ) : (
            <BlueprintView
              blueprint={agentResponse?.blueprint}
              input={agentResponse?.input}
            />
          )}
        </div>
      </main>
    </div>
  );
}
