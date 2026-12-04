import { useReducedMotion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { BarChart3 } from "lucide-react";

const DATA = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3000 },
  { month: "Mar", revenue: 2000 },
  { month: "Apr", revenue: 2780 },
  { month: "May", revenue: 1890 },
  { month: "Jun", revenue: 2390 },
  { month: "Jul", revenue: 3490 },
];

export function InteractiveDashboard() {
  const reducedMotion = useReducedMotion();
  return (
    <figure className="bg-white border border-brand-border rounded-lg p-5 sm:p-6 w-full min-w-0">
      <div className="flex items-start justify-between gap-3 border-b border-brand-border pb-4 mb-4">
        <div>
          <p className="text-xs text-brand-slate mb-2">UnifiedBI / Example workspace</p>
          <h2 className="text-lg text-brand-navy">Business performance</h2>
        </div>
        <BarChart3 size={22} className="text-brand-navy shrink-0" />
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-brand-slate mb-2">July revenue / KES</p>
          <p className="text-2xl font-semibold tabular-nums text-brand-navy">3,490,000</p>
        </div>
        <div className="border-l border-brand-border pl-4">
          <p className="text-xs text-brand-slate mb-2">Data status</p>
          <p className="text-sm font-medium text-brand-accent-text">Illustrative only</p>
          <p className="text-xs text-brand-slate mt-1">Not connected to live data</p>
        </div>
      </div>
      <p className="text-xs text-brand-slate mb-2">Monthly revenue / KES thousands</p>
      <div aria-hidden="true" className="min-w-0">
        <ResponsiveContainer width="100%" height={180} minWidth={0}>
          <AreaChart data={DATA} accessibilityLayer={false} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#DCE3EA" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#526174" }} />
            <YAxis width={42} domain={[0, 5000]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#526174" }} />
            <Tooltip formatter={(value) => [`KES ${value.toLocaleString()}k`, "Revenue"]} />
            <Area type="linear" dataKey="revenue" stroke="#2457A6" strokeWidth={2} fill="#EAF0FC" isAnimationActive={!reducedMotion} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="text-xs text-brand-slate mt-4 border-t border-brand-border pt-4">
        Synthetic example, January–July. No client or company performance is implied.
      </figcaption>
      <details className="mt-3 text-xs text-brand-slate">
        <summary className="cursor-pointer py-2">View chart data</summary>
        <table className="w-full mt-2 tabular-nums">
          <caption className="sr-only">Illustrative monthly revenue in Kenyan shillings</caption>
          <thead><tr className="border-b border-brand-border"><th scope="col" className="text-left py-2">Month</th><th scope="col" className="text-right py-2">Revenue / KES</th></tr></thead>
          <tbody>{DATA.map((row) => <tr key={row.month}><th scope="row" className="text-left font-normal py-1">{row.month}</th><td className="text-right">{(row.revenue * 1000).toLocaleString("en-KE")}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}
