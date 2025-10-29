import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="section">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <p className="inline-block text-xs uppercase tracking-widest text-gray-500">Business Strategy Copilot</p>
              <h1 className="text-4xl md:text-5xl">Weekly, 3‑step action plans for your business.</h1>
              <p className="text-gray-700">ClarityAI analyzes your market, website, and KPIs to deliver crystal‑clear priorities. No fluff, just next steps.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/dashboard" className="btn bg-gray-900 text-white">Open the App</Link>
                <a href="#pricing" className="btn bg-white text-gray-900 border">See Pricing</a>
              </div>
              <div className="text-xs text-gray-500">No login required for the demo. Real analysis when you add your data.</div>
            </div>
            <div className="card bg-white">
              <div className="space-y-3">
                <div className="h-4 w-1/3 bg-gray-100 rounded" />
                <div className="h-3 w-1/2 bg-gray-100 rounded" />
                <div className="h-40 bg-gray-100 rounded" />
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-24 bg-gray-100 rounded" />
                  <div className="h-24 bg-gray-100 rounded" />
                  <div className="h-24 bg-gray-100 rounded" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="section bg-white">
          <SectionHeading kicker="Why Clarity" title="Clarity, Focus, Growth" subtitle="Stop guessing. Get a ranked list of what to do next — and why." />
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6 mt-10">
            {[
              { title: "Market Intelligence", desc: "Analyze competitors, keywords, and reviews to surface your gaps." },
              { title: "Actionable Plans", desc: "Three concrete steps each week with impact estimates and effort scoring." },
              { title: "Simple Tracking", desc: "Check off tasks, track KPIs, and watch the needle move." },
            ].map((f, i) => (
              <div key={i} className="card">
                <h3 className="text-xl mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="section">
          <SectionHeading kicker="Proof" title="Loved by founders and operators" />
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6 mt-10">
            {[
              { name: "Ava R.", quote: "It’s like having a mini‑consultant in my pocket." },
              { name: "Jordan M.", quote: "The 3 steps per week changed how we prioritize." },
              { name: "Chen L.", quote: "Easy, clean, and actually useful." },
            ].map((t, i) => (
              <div key={i} className="card">
                <p className="text-gray-700">“{t.quote}”</p>
                <p className="mt-3 text-sm text-gray-500">— {t.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="section bg-white">
          <SectionHeading kicker="Pricing" title="Simple plans for serious builders" />
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6 mt-10">
            {[
              { name: "Starter", price: "$29/mo", features: ["Weekly plan", "Email summary", "Basic metrics"] },
              { name: "Pro", price: "$79/mo", features: ["Everything in Starter", "Competitor insights", "Custom prompts", "Export to Notion"] },
              { name: "Team", price: "$199/mo", features: ["5 seats", "Shared KPIs", "Priority support"] },
            ].map((p, i) => (
              <div key={i} className="card flex flex-col">
                <h3 className="text-xl">{p.name}</h3>
                <p className="text-3xl mt-2">{p.price}</p>
                <ul className="mt-4 space-y-2 text-gray-600">
                  {p.features.map((f, idx) => <li key={idx}>• {f}</li>)}
                </ul>
                <a href="/dashboard" className="btn bg-gray-900 text-white mt-6">Start Now</a>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section">
          <SectionHeading kicker="FAQ" title="Answers you care about" />
          <div className="container mx-auto px-4 mt-10 space-y-4 max-w-3xl">
            {[
              { q: "Is my data secure?", a: "We only process what you submit and never sell your data." },
              { q: "Do I need to connect tools?", a: "No. You can start with basic info, then connect tools later." },
              { q: "What model do you use?", a: "You control this in settings; defaults to a cost‑effective GPT‑4o‑mini equivalent." }
            ].map((item, i) => (
              <details key={i} className="card">
                <summary className="cursor-pointer text-lg">{item.q}</summary>
                <p className="mt-2 text-gray-600">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}