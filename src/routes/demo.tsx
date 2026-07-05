import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/demo")({
  component: DemoPage,
});

function DemoPage() {
  return (
    <div className="font-['Inter',system-ui,sans-serif] min-h-screen bg-gray-50">
      {/* Demo Nav */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600 text-xs font-bold text-white">
              OS
            </span>
            <span className="text-lg font-bold text-gray-900">OrderSnitch</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
              Demo Mode
            </span>
            <Link
              to="/"
              className="text-sm font-medium text-gray-600 hover:text-emerald-600"
            >
              Back to site
            </Link>
          </div>
        </div>
      </nav>

      {/* Dashboard */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            The Bistro on Main &middot; Last synced 2 min ago
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Invoices This Month", value: "247", change: "+12% vs last month", color: "green" },
            { label: "Avg. Approval Time", value: "4 min", change: "Was 45 min before OrderSnitch", color: "blue" },
            { label: "Price Creep Alerts", value: "12", change: "Total savings at risk: $847", color: "red" },
            { label: "Par Level Exceptions", value: "5", change: "Over-ordering flagged this week", color: "amber" },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                {kpi.label}
              </p>
              <p className={`mt-1 text-3xl font-bold ${
                kpi.color === "green" ? "text-emerald-700" :
                kpi.color === "blue" ? "text-blue-700" :
                kpi.color === "red" ? "text-red-700" : "text-amber-700"
              }`}>
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-gray-500">{kpi.change}</p>
            </div>
          ))}
        </div>

        {/* Invoices Table */}
        <div className="mt-8 rounded-xl border border-gray-200 bg-white">
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
            <h2 className="font-bold text-gray-900">Pending Invoices</h2>
            <div className="flex gap-2">
              <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50">
                Filter
              </button>
              <button className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700">
                Refresh
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-3">Vendor</th>
                  <th className="px-6 py-3">Invoice #</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Received</th>
                  <th className="px-6 py-3">Match Status</th>
                  <th className="px-6 py-3">Alerts</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { vendor: "Sysco Foods", inv: "INV-2024-8912", amount: "$1,247.80", date: "Today 9:12 AM", match: "Matched", alert: null },
                  { vendor: "US Foods", inv: "INV-2024-4451", amount: "$892.35", date: "Today 7:45 AM", match: "Partial", alert: "Price up 8% — chicken breast ($2.89 → $3.12/lb)" },
                  { vendor: "Gordon Food Service", inv: "INV-2024-3320", amount: "$2,104.50", date: "Yesterday 4:22 PM", match: "Matched", alert: null },
                  { vendor: "Produce Pro", inv: "INV-2024-2298", amount: "$445.20", date: "Yesterday 2:15 PM", match: "Mismatch", alert: "Qty exceeded par — 60 lbs vs 40 lb par" },
                  { vendor: "Performance Food Group", inv: "INV-2024-7731", amount: "$1,689.30", date: "Yesterday 11:30 AM", match: "Matched", alert: null },
                  { vendor: "Ben E. Keith", inv: "INV-2024-6543", amount: "$523.75", date: "2 days ago", match: "Partial", alert: "New vendor — no price history available" },
                  { vendor: "Cheney Brothers", inv: "INV-2024-5098", amount: "$1,112.40", date: "2 days ago", match: "Matched", alert: null },
                  { vendor: "FreshPoint", inv: "INV-2024-3872", amount: "$334.60", date: "3 days ago", match: "Mismatch", alert: "Price up 12% — avocado case ($38 → $42.50)" },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-gray-50 transition-colors hover:bg-gray-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                    <td className="px-6 py-3.5 font-medium text-gray-900">{row.vendor}</td>
                    <td className="px-6 py-3.5 text-gray-600">{row.inv}</td>
                    <td className="px-6 py-3.5 font-medium text-gray-900">{row.amount}</td>
                    <td className="px-6 py-3.5 text-gray-600">{row.date}</td>
                    <td className="px-6 py-3.5">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        row.match === "Matched" ? "bg-green-100 text-green-700" :
                        row.match === "Partial" ? "bg-amber-100 text-amber-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {row.match}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 max-w-[220px]">
                      {row.alert ? (
                        <span className="text-xs text-red-600 font-medium">{row.alert}</span>
                      ) : (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-3.5">
                      <button className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        row.match === "Matched"
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                      }`}>
                        {row.match === "Matched" ? "Approve" : "Review"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Approval Flow */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="font-bold text-gray-900">Recent Alerts</h3>
            <div className="mt-4 space-y-3">
              {[
                { vendor: "US Foods", item: "Chicken breast", change: "+8%", impact: "$23.40" },
                { vendor: "FreshPoint", item: "Avocado cases", change: "+12%", impact: "$18.00" },
                { vendor: "Sysco Foods", item: "Cooking oil (5gal)", change: "+5%", impact: "$8.75" },
              ].map((alert, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border border-red-100 bg-red-50 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{alert.vendor}</p>
                    <p className="mt-0.5 text-xs text-gray-600">{alert.item} &middot; {alert.change}</p>
        </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-red-700">+{alert.impact}</span>
                    {/* eslint-disable-next-line react/no-unescaped-entities */}
                    <button className="rounded-md border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100">
                      Flag for negotiation
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <h3 className="font-bold text-gray-900">Next Steps</h3>
            <ul className="mt-4 space-y-3">
              {[
                { step: "Review 3 flagged invoices", urgency: "High" },
                { step: "Update par levels for produce", urgency: "Medium" },
                { step: "Approve 4 matched invoices", urgency: "Low" },
                { step: "Compare pricing: US Foods vs Sysco chicken breast", urgency: "Medium" },
              ].map((item, i) => (
                <li key={i} className="flex items-center justify-between rounded-lg border border-gray-100 bg-white px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      item.urgency === "High" ? "bg-red-500" :
                      item.urgency === "Medium" ? "bg-amber-500" : "bg-green-500"
                    }`} />
                    <span className="text-sm text-gray-700">{item.step}</span>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    item.urgency === "High" ? "bg-red-100 text-red-700" :
                    item.urgency === "Medium" ? "bg-amber-100 text-amber-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    {item.urgency}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Demo Footer */}
      <footer className="border-t border-gray-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-xs text-gray-400">
            This is a simulated product demo. No real data is displayed. &copy; {new Date().getFullYear()} OrderSnitch.
          </p>
        </div>
      </footer>
    </div>
  );
}