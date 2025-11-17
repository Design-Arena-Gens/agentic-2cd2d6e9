import { NextResponse } from "next/server";
import { generateBlueprint, type AgentInput } from "@/lib/generator";

const MAX_DURATION = 60;
const MIN_DURATION = 12;

function normalizeDuration(value: number) {
  if (Number.isNaN(value)) return 30;
  return Math.min(MAX_DURATION, Math.max(MIN_DURATION, Math.round(value)));
}

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<AgentInput>;

  const topic = (payload.topic ?? "").trim();
  const audience = (payload.audience ?? "").trim();

  if (!topic) {
    return NextResponse.json(
      { error: "Topic is required to generate a blueprint." },
      { status: 400 },
    );
  }

  const input: AgentInput = {
    topic,
    audience,
    tone: payload.tone ?? "hype",
    pacing: payload.pacing ?? "fast",
    goal: payload.goal ?? "subscribe",
    callToAction: payload.callToAction?.trim() || undefined,
    durationSeconds: normalizeDuration(payload.durationSeconds ?? 32),
    monetization: payload.monetization ?? undefined,
    platformFocus: payload.platformFocus ?? "youtube",
    includeCaptions: payload.includeCaptions ?? true,
    includeShotList: payload.includeShotList ?? true,
  };

  try {
    const blueprint = generateBlueprint(input);
    return NextResponse.json({ input, blueprint });
  } catch (error) {
    console.error("Blueprint generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate blueprint." },
      { status: 500 },
    );
  }
}
