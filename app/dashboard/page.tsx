"use client";
import { useState } from "react";

type Plan = {
  summary: string;
  priority_score: number;
  kpis: string[];
  weekly_actions: { title: string; why: string; impact: string; effort: string }[];
};

export default function DashboardPage() {
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [metrics, setMetrics] = useState("traffic: 1200/mo; conv: 1.2%; revenue: $8k/mo");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function analyze() {
    setLoading(true);
    setError(null);
    setPlan(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessName, industry, websiteUrl, metrics }),
      });
      if (!res.ok) throw new Error("Failed to analyze");
      const data = await res.json();
      setPlan(data.plan as Plan);
    } catch (e:any) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl mb-6">ClarityAI Dashboard</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <section className="card">
          <h2 className="text-xl mb-4">Your Business</h2>
          <div className="space-y-3">
            <input className="w-full rounded-xl border px-3 py-2" placeholder="Business name" value={businessName} onChange={e=>setBusinessName(e.target.value)} />
            <input className="w-full rounded-xl border px-3 py-2" placeholder="Industry (e.g., DTC skincare)" value={industry} onChange={e=>setIndustry(e.target.value)} />
            <input className="w-full rounded-xl border px-3 py-2" placeholder="Website URL (optional)" value={websiteUrl} onChange={e=>setWebsiteUrl(e.target.value)} />
            <textarea className="w-full rounded-xl border px-3 py-2 h-28" placeholder="Key metrics (freeform)" value={metrics} onChange={e=>setMetrics(e.target.value)} />
            <button onClick={analyze} className="btn bg-gray-900 text-white" disabled={loading}>
              {loading ? "Analyzing..." : "Generate 3‑Step Plan"}
            </button>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <p className="text-xs text-gray-500">Tip: Include brief context like target audience, main channel, or pain points.</p>
          </div>
        </section>

        <section className="card">
          <h2 className="text-xl mb-4">Weekly Plan</h2>
          {!plan && <p className="text-gray-600">Run an analysis to see your next three steps with impact/effort scoring.</p>}
          {plan && (
            <div className="space-y-4">
              <p className="text-gray-700">{plan.summary}</p>
              <p className="text-sm text-gray-500">Priority score: <strong>{plan.priority_score}</strong></p>
              <div>
                <h3 className="font-semibold mb-2">KPIs to watch</h3>
                <ul className="list-disc ml-5 text-gray-700">
                  {plan.kpis.map((k, i) => <li key={i}>{k}</li>)}
                </ul>
              </div>
              <div className="space-y-3">
                {plan.weekly_actions.map((a, i) => (
                  <div key={i} className="rounded-xl border p-4">
                    <h4 className="font-semibold">{i+1}. {a.title}</h4>
                    <p className="text-gray-700 mt-1">{a.why}</p>
                    <p className="text-xs text-gray-500 mt-1">Impact: {a.impact} · Effort: {a.effort}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={()=>window.print()} className="btn bg-white border">Export PDF</button>
                <button className="btn bg-white border" onClick={()=>navigator.clipboard.writeText(JSON.stringify(plan, null, 2))}>Copy JSON</button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}