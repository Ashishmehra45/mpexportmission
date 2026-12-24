import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { MISSION_META, PILLARS } from "../data/missionData";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    org: "",
    email: "",
    pillar: PILLARS[0]?.title || "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a6a1f]">
            Exporter Facilitation Desk
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-[#0b1f3a] sm:text-5xl">
            Connect With the Mission Team
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#475569]">
            Apni export readiness, sector cluster, ya scheme facilitation query yahan submit karo.
            Live backend jodne ke liye <code>handleSubmit</code> me apna API POST endpoint connect kar dena.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3.5 text-sm text-[#334155]">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#c59b38]" />
              <span>{MISSION_META.address}</span>
            </div>
            <div className="flex items-start gap-3.5 text-sm text-[#334155]">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#c59b38]" />
              <span>{MISSION_META.email}</span>
            </div>
            <div className="flex items-start gap-3.5 text-sm text-[#334155]">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#c59b38]" />
              <span>{MISSION_META.phone}</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#dfd9c9] bg-white/85 p-7 shadow-sm md:p-9 lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#10b981]" />
              <h2 className="font-editorial mt-4 text-3xl font-medium text-[#0b1f3a]">
                Inquiry Captured
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#475569]">
                Demo UI ready hai — live deployment ke liye backend POST endpoint wire kar lena.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm({
                    name: "",
                    org: "",
                    email: "",
                    pillar: PILLARS[0]?.title || "",
                    message: "",
                  });
                  setSubmitted(false);
                }}
                className="mt-6 rounded-full border border-[#0b1f3a] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#0b1f3a] transition hover:bg-[#0b1f3a] hover:text-[#faf9f5]"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                    Full Name
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#dfd9c9] bg-[#faf9f5] px-4 py-2.5 text-sm text-[#0b1f3a] outline-none focus:border-[#c59b38]"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                    Company / Unit
                  </span>
                  <input
                    value={form.org}
                    onChange={(e) => setForm({ ...form, org: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#dfd9c9] bg-[#faf9f5] px-4 py-2.5 text-sm text-[#0b1f3a] outline-none focus:border-[#c59b38]"
                    placeholder="Organisation name"
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#dfd9c9] bg-[#faf9f5] px-4 py-2.5 text-sm text-[#0b1f3a] outline-none focus:border-[#c59b38]"
                    placeholder="name@company.com"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                    Relevant Pillar
                  </span>
                  <select
                    value={form.pillar}
                    onChange={(e) => setForm({ ...form, pillar: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#dfd9c9] bg-[#faf9f5] px-4 py-2.5 text-sm text-[#0b1f3a] outline-none focus:border-[#c59b38]"
                  >
                    {PILLARS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.number} · {p.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Inquiry Details
                </span>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#dfd9c9] bg-[#faf9f5] px-4 py-2.5 text-sm text-[#0b1f3a] outline-none focus:border-[#c59b38]"
                  placeholder="Share product HS code, target market, or programme question..."
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#0b1f3a] px-6 py-3 text-sm font-semibold text-[#faf9f5] transition hover:bg-[#16345c]"
              >
                Submit Inquiry <Send className="h-4 w-4 text-[#e6cd86]" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}