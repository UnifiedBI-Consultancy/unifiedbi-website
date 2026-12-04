import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  Lock, 
  Search, 
  Calendar, 
  MessageSquare, 
  Briefcase, 
  ArrowRight, 
  LogOut, 
  Filter,
  CheckCircle2,
  Clock,
  ExternalLink
} from "lucide-react";
import { cn } from "../lib/utils";
import { readBrandStorage } from "../lib/brandStorage";
import { useMeta } from "../lib/useMeta";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const STATUS_CYCLE = ["new", "contacted", "closed"];
const STATUS_STYLES = {
  new: "bg-amber-50 text-amber-600 border border-amber-100",
  contacted: "bg-brand-light text-brand-accent-text border border-blue-100",
  closed: "bg-emerald-50 text-emerald-600 border border-emerald-100",
};
const STATUS_LABELS = { new: "New", contacted: "Contacted", closed: "Closed" };

function useLeadStatuses() {
  const [statuses, setStatuses] = useState(() => {
    try { return JSON.parse(readBrandStorage(localStorage, "unifiedbi_lead_statuses", "nexus_lead_statuses") || "{}"); }
    catch { return {}; }
  });
  const cycleStatus = (id) => {
    setStatuses(prev => {
      const current = prev[id] || "new";
      const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(current) + 1) % STATUS_CYCLE.length];
      const updated = { ...prev, [id]: next };
      localStorage.setItem("unifiedbi_lead_statuses", JSON.stringify(updated));
      return updated;
    });
  };
  const getStatus = (id) => statuses[id] || "new";
  return { getStatus, cycleStatus };
}

export function AdminDashboard() {
  useMeta("Administration", "UnifiedBI Consultancy internal lead and consultation management.");
  const [key, setKey] = useState(() => readBrandStorage(sessionStorage, "unifiedbi_admin_key", "nexus_admin_key") || "");
  const [authorized, setAuthorized] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const { getStatus, cycleStatus } = useLeadStatuses();

  const fetchSubmissions = async (adminKey) => {
    setLoading(true);
    setError(null);
    try {
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
      const res = await fetch(`${baseUrl}/admin/submissions`, {
        headers: { 'X-Admin-Key': adminKey }
      });
      if (!res.ok) throw new Error("Invalid Administrative Key");
      const data = await res.json();
      setSubmissions(data.reverse()); 
      setAuthorized(true);
      sessionStorage.setItem("unifiedbi_admin_key", adminKey);
    } catch (err) {
      setError(err.message);
      setAuthorized(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (key) fetchSubmissions(key);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    fetchSubmissions(key);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("unifiedbi_admin_key");
    sessionStorage.removeItem("nexus_admin_key");
    setAuthorized(false);
    setKey("");
    window.location.reload();
  };

  const filtered = submissions.filter(s => {
    const typeOk = filter === "all" || s.type === filter;
    const statusOk = statusFilter === "all" || getStatus(s._id || s.id) === statusFilter;
    return typeOk && statusOk;
  });

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#FAFCFE] flex items-center justify-center p-6">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="bg-white p-12 rounded-lg shadow-sm shadow-gray-200 border border-gray-100 w-full max-w-md text-center space-y-8"
        >
          <div className="w-20 h-20 bg-brand-navy rounded-lg flex items-center justify-center text-white mx-auto shadow-sm shadow-navy-100">
            <Lock size={32} />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-display font-bold text-brand-navy">UnifiedBI Administration</h2>
            <p className="text-brand-slate text-sm">Administrative access required to view secure transmissions.</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Admin Security Key</label>
              <input
                type="password"
                value={key}
                onChange={e => setKey(e.target.value)}
                placeholder="••••••••••••••••"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-sm focus:bg-white focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all text-center tracking-widest"
              />
            </div>
            {error && <p className="text-red-500 text-xs text-center font-medium animate-pulse">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-brand-navy text-white rounded-xl font-bold text-sm hover:bg-brand-charcoal transition-all shadow-sm shadow-navy-100 disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Establish Secure Connection"}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFCFE] pt-20 pb-20">
      <div className="section-container space-y-10">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-brand-accent-text font-bold text-xs uppercase tracking-[0.3em]">
              <ShieldCheck size={16} />
              Administrative Interface
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-display font-bold text-brand-navy">Inbound Operations</h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white border border-gray-100 rounded-xl p-1 flex shadow-sm">
              {["all", "contact", "booking"].map(t => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={cn(
                    "px-4 md:px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                    filter === t ? "bg-brand-navy text-white shadow-md" : "text-gray-400 hover:text-brand-navy"
                  )}
                >
                  {t}s
                </button>
              ))}
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-1 flex shadow-sm">
              {["all", "new", "contacted", "closed"].map(s => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={cn(
                    "px-3 md:px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                    statusFilter === s ? "bg-brand-navy text-white shadow-md" : "text-gray-400 hover:text-brand-navy"
                  )}
                >
                  {s === "all" ? "All" : STATUS_LABELS[s]}
                </button>
              ))}
            </div>
            <button 
              onClick={handleLogout}
              className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-red-500 hover:border-red-100 transition-all shadow-sm"
              title="Terminate Session"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

        {/* Submissions Grid/Table */}
        <div className="bg-white rounded-lg border border-gray-100 shadow-sm shadow-gray-200/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Transmission Info</th>
                  <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Type</th>
                  <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Lead Entity</th>
                  <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Strategic Detail</th>
                  <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.length > 0 ? filtered.map((s, idx) => (
                  <motion.tr 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={s.id} 
                    className="hover:bg-gray-50/30 transition-colors group"
                  >
                    <td className="px-4 md:px-8 py-4 md:py-6">
                      <div className="text-sm font-bold text-brand-navy">{new Date(s.timestamp).toLocaleDateString()}</div>
                      <div className="text-[10px] text-brand-slate uppercase font-medium">{new Date(s.timestamp).toLocaleTimeString()}</div>
                    </td>
                    <td className="px-4 md:px-8 py-4 md:py-6">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                        s.type === "booking" ? "bg-emerald-50 text-emerald-600" : "bg-brand-light text-brand-accent-text"
                      )}>
                        {s.type === "booking" ? <Calendar size={12} /> : <MessageSquare size={12} />}
                        {s.type}
                      </div>
                    </td>
                    <td className="px-4 md:px-8 py-4 md:py-6">
                      <div className="text-sm font-bold text-brand-navy">{s.name}</div>
                      <div className="text-xs text-brand-slate opacity-60">{s.email}</div>
                    </td>
                    <td className="px-4 md:px-8 py-4 md:py-6">
                      <div className="max-w-md space-y-2">
                        {s.type === "booking" ? (
                          <div className="text-xs text-brand-charcoal leading-relaxed">
                            <span className="font-bold block text-brand-accent-text mb-1">Requested Session: {s.date} @ {s.time}</span>
                            <span className="italic opacity-70">"{s.challenge}"</span>
                          </div>
                        ) : (
                          <div className="text-xs text-brand-charcoal leading-relaxed">
                            <span className="font-bold block text-brand-navy mb-1">{s.company || "Direct Engagement"} • {s.budget || "TBD"}</span>
                            <span className="italic opacity-70">"{s.challenge}"</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 md:px-8 py-4 md:py-6">
                      <button
                        onClick={() => cycleStatus(s._id || s.id)}
                        title="Click to cycle status"
                        className={cn(
                          "px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all hover:opacity-80 active:scale-95",
                          STATUS_STYLES[getStatus(s._id || s.id)]
                        )}
                      >
                        {STATUS_LABELS[getStatus(s._id || s.id)]}
                      </button>
                    </td>
                  </motion.tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-8 py-32 text-center">
                      <div className="max-w-xs mx-auto space-y-4">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mx-auto">
                          <Search size={32} />
                        </div>
                        <p className="text-sm text-brand-slate italic">No active transmissions match current filter parameters.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Stats / Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          {[
            { label: "Total Leads", val: submissions.length, icon: <Briefcase /> },
            { label: "Uptime", val: "99.99%", icon: <Clock /> },
            { label: "Last Sync", val: "Just Now", icon: <ExternalLink /> }
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-lg p-8 flex items-center gap-6 shadow-sm">
              <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-brand-accent-text">{stat.icon}</div>
              <div>
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</span>
                <span className="text-2xl font-bold text-brand-navy">{stat.val}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
