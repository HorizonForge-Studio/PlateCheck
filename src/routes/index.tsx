import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { readFile } from "node:fs/promises";
import { execSync } from "node:child_process";
import { useState } from "react";

const getBusinessName = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const cfg = JSON.parse(await readFile("site.json", "utf8")) as {
      businessName?: string;
    };
    return cfg.businessName?.trim() ?? "";
  } catch {
    return "";
  }
});

const joinWaitlist = createServerFn({ method: "POST" }).handler(
  async (data: { email: string; restaurantName?: string; locationCount?: number }) => {
    const { email, restaurantName, locationCount } = data;
    if (!email || !email.includes("@")) {
      return { ok: false, error: "Please enter a valid email address." };
    }

    // Escape single quotes for SQL safety
    const safeEmail = email.replace(/'/g, "''");
    const safeName = restaurantName ? `'${restaurantName.replace(/'/g, "''")}'` : "NULL";
    const safeCount = locationCount ? locationCount : "NULL";

    try {
      execSync(
        `team-db "INSERT INTO waitlist (email, restaurant_name, location_count) VALUES ('${safeEmail}', ${safeName}, ${safeCount})"`,
        { timeout: 10000 },
      );
      return { ok: true, error: null };
    } catch (err) {
      console.error("Waitlist insert failed:", err);
      return { ok: false, error: "Something went wrong. Please try again." };
    }
  },
);

export const Route = createFileRoute("/")({
  loader: () => getBusinessName(),
  component: Home,
});

function Home() {
  const businessName = Route.useLoaderData();

  const [email, setEmail] = useState("");
  const [restaurantName, setRestaurantName] = useState("");
  const [locationCount, setLocationCount] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await joinWaitlist({
        email,
        restaurantName: restaurantName || undefined,
        locationCount: locationCount ? parseInt(locationCount, 10) : undefined,
      });

      if (result.ok) {
        setSubmitted(true);
        setEmail("");
        setRestaurantName("");
        setLocationCount("");
      } else {
        setError(result.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-['Inter',system-ui,sans-serif]">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
              OS
            </span>
            <span className="text-xl font-bold text-gray-900">
              {businessName}
            </span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-emerald-600">
              How it works
            </a>
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-emerald-600">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-emerald-600">
              Pricing
            </a>
            <Link to="/demo" className="text-sm font-medium text-gray-600 hover:text-emerald-600">
              View Demo
            </Link>
          </div>
          <a
            href="#cta"
            className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md"
          >
            Get early access
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-white pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
              AI-Powered AP Automation for Restaurants
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Stop wasting{" "}
              <span className="text-emerald-600">5–10 hours a week</span> on
              invoice matching
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">
              OrderSnitch reads invoices in seconds, auto-matches against par
              levels and purchase orders, and flags price creep — so you
              recapture that time and protect your food-cost margin.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="#cta"
                className="rounded-xl bg-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-emerald-700 hover:shadow-xl"
              >
                Start saving time
              </a>
              <a
                href="#how-it-works"
                className="rounded-xl border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50"
              >
                See how it works
              </a>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-16 mx-auto max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
              <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-5 py-3">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-gray-400">OrderSnitch Dashboard</span>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                    <p className="text-xs font-medium text-green-700">Invoices Processed</p>
                    <p className="mt-1 text-2xl font-bold text-green-800">247</p>
                    <p className="text-xs text-green-600">this month</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <p className="text-xs font-medium text-amber-700">Price Creep Alerts</p>
                    <p className="mt-1 text-2xl font-bold text-amber-800">12</p>
                    <p className="text-xs text-amber-600">flagged this week</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <p className="text-xs font-medium text-blue-700">Time Saved</p>
                    <p className="mt-1 text-2xl font-bold text-blue-800">34 hrs</p>
                    <p className="text-xs text-blue-600">this month</p>
                  </div>
                </div>
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-700">Recent invoices</span>
                    <span className="text-emerald-600 text-xs font-medium">View all →</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      { vendor: "Sysco Foods", amount: "$1,247.80", status: "Matched", flag: null },
                      { vendor: "US Foods", amount: "$892.35", status: "Flagged", flag: "Price up 8%" },
                      { vendor: "Gordon Food Service", amount: "$2,104.50", status: "Matched", flag: null },
                      { vendor: "Produce Pro", amount: "$445.20", status: "Flagged", flag: "Price up 12%" },
                    ].map((inv, i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2.5">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-gray-900">{inv.vendor}</span>
                          {inv.flag && (
                            <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
                              {inv.flag}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-600">{inv.amount}</span>
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            inv.status === "Matched"
                              ? "bg-green-100 text-green-700"
                              : "bg-amber-100 text-amber-700"
                          }`}>
                            {inv.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              From inbox to approved in minutes. No training required.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Upload or email invoices",
                desc: "Forward vendor invoices to your OrderSnitch inbox or upload them directly. Our AI reads them instantly — no templates, no setup.",
                icon: "📄",
              },
              {
                step: "02",
                title: "Auto-match to POs & par levels",
                desc: "OrderSnitch cross-references every line item against your purchase orders and par-level database. Matches are approved automatically.",
                icon: "🔍",
              },
              {
                step: "03",
                title: "Review flags & approve",
                desc: "Price changes, quantity mismatches, and new vendors get flagged for review. Approve with one click — or dig into the details.",
                icon: "✅",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-emerald-200 hover:shadow-lg"
              >
                <span className="text-4xl">{item.icon}</span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-emerald-600">
                  Step {item.step}
                </p>
                <h3 className="mt-2 text-xl font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-gray-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to control food costs
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Built specifically for restaurants that run on tight margins.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Invoice Scanning",
                desc: "AI reads any invoice format — PDF, photo, scan — and extracts line items, quantities, and prices with 99% accuracy.",
                icon: "📷",
              },
              {
                title: "PO Matching",
                desc: "Every line item is automatically cross-checked against your purchase orders. Matches clear instantly. Discrepancies get flagged.",
                icon: "📋",
              },
              {
                title: "Price-Creep Alerts",
                desc: "We track vendor pricing over time and alert you when a price jumps — so you can negotiate before it hits your P&L.",
                icon: "📈",
              },
              {
                title: "Par-Level Tracking",
                desc: "Set par levels for every ingredient. OrderSnitch flags orders that exceed par before you commit — no more over-ordering.",
                icon: "📦",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-emerald-200 hover:shadow-md"
              >
                <span className="text-3xl">{feat.icon}</span>
                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Per-location pricing that scales with your volume. No hidden fees.
            </p>
          </div>
          <div className="mt-12 mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "$99",
                desc: "Up to 100 invoices/month",
                features: ["AI invoice scanning", "Basic PO matching", "Email support"],
                popular: false,
              },
              {
                name: "Pro",
                price: "$199",
                desc: "Up to 300 invoices/month",
                features: [
                  "Everything in Starter",
                  "Price-creep alerts",
                  "Par-level tracking",
                  "Priority support",
                ],
                popular: true,
              },
              {
                name: "Enterprise",
                price: "$299",
                desc: "500+ invoices/month",
                features: [
                  "Everything in Pro",
                  "Multi-location dashboard",
                  "Vendor negotiation insights",
                  "Dedicated account manager",
                  "API access",
                ],
                popular: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl border-2 p-8 ${
                  tier.popular
                    ? "border-emerald-500 bg-emerald-50 shadow-xl"
                    : "border-gray-200 bg-white"
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                <p className="mt-1 text-sm text-gray-500">{tier.desc}</p>
                <p className="mt-4">
                  <span className="text-4xl font-extrabold text-gray-900">
                    {tier.price}
                  </span>
                  <span className="ml-1 text-gray-500">/mo per location</span>
                </p>
                {tier.popular && (
                  <p className="text-xs text-emerald-600 mt-1">
                    Save 15% with annual billing
                  </p>
                )}
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-gray-700">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta"
                  className={`mt-8 block w-full rounded-xl py-3 text-center text-sm font-semibold transition-all ${
                    tier.popular
                      ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md"
                      : "border border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                  }`}
                >
                  Get started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Waitlist */}
      <section id="cta" className="bg-gradient-to-br from-emerald-700 to-emerald-900 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          {submitted ? (
            <div>
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/30 text-4xl">
                🎉
              </span>
              <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                You're on the list!
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-emerald-100">
                We'll be in touch soon. In the meantime, check out the{" "}
                <Link to="/demo" className="font-semibold text-white underline underline-offset-2 hover:text-emerald-200">
                  product demo
                </Link>{" "}
                to see OrderSnitch in action.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to take back your time?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-emerald-100">
                Join the waitlist. Be the first restaurant in your area to automate
                AP with OrderSnitch.
              </p>
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-10 max-w-md"
              >
                <div className="flex flex-col gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-emerald-500/30 bg-white/10 px-5 py-3.5 text-white placeholder:text-emerald-200/60 backdrop-blur-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
                  />
                  <input
                    type="text"
                    value={restaurantName}
                    onChange={(e) => setRestaurantName(e.target.value)}
                    placeholder="Restaurant name (optional)"
                    className="w-full rounded-xl border border-emerald-500/30 bg-white/10 px-5 py-3.5 text-white placeholder:text-emerald-200/60 backdrop-blur-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
                  />
                  <input
                    type="number"
                    value={locationCount}
                    onChange={(e) => setLocationCount(e.target.value)}
                    placeholder="Number of locations (optional)"
                    min="1"
                    className="w-full rounded-xl border border-emerald-500/30 bg-white/10 px-5 py-3.5 text-white placeholder:text-emerald-200/60 backdrop-blur-sm focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
                  />
                  {error && (
                    <p className="text-sm text-red-300 bg-red-900/30 rounded-lg px-3 py-2">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-white px-8 py-3.5 font-semibold text-emerald-800 transition-all hover:bg-emerald-50 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Signing up..." : "Get early access"}
                  </button>
                </div>
              </form>
              <p className="mt-4 text-sm text-emerald-300">
                No spam. Unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600 text-xs font-bold text-white">
                OS
              </span>
              <span className="text-lg font-bold text-gray-900">{businessName}</span>
            </div>
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} OrderSnitch. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}