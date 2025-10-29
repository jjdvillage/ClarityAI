import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

type Input = {
  businessName?: string;
  industry?: string;
  websiteUrl?: string;
  metrics?: string;
};

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Input;
  const { businessName = "Your Business", industry = "SMB", websiteUrl = "", metrics = "" } = body;

  const prompt = `You are ClarityAI, a pragmatic strategy copilot for small businesses.
Return a concise JSON object with: summary, priority_score (0-100), kpis (3-5), and weekly_actions (exactly 3 items), each with title, why, impact (Low/Med/High), effort (Low/Med/High).
Keep it practical and specific. Consider industry, website, and metrics if provided.

BUSINESS: ${businessName}
INDUSTRY: ${industry}
WEBSITE: ${websiteUrl}
METRICS: ${metrics}`;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing OPENAI_API_KEY" }, { status: 500 });
  }

  // Call OpenAI's Chat Completions (or Responses) in JSON style
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You create practical, short, and business-savvy action plans." },
        { role: "user", content: prompt }
      ]
    })
  });

  if (!response.ok) {
    const err = await response.text();
    return NextResponse.json({ error: "OpenAI error", detail: err }, { status: 500 });
  }

  const json = await response.json();
  // Handle both tool's 'message' and 'choices[0].message' structures
  const content = json?.choices?.[0]?.message?.content ?? "{}";
  let plan: any = {};
  try {
    plan = JSON.parse(content);
  } catch {
    plan = { summary: "Could not parse model response.", priority_score: 50, kpis: [], weekly_actions: [] };
  }

  return NextResponse.json({ plan }, { headers: { "Cache-Control": "no-store" } });
}