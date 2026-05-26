"use client";
import { useState, useEffect } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Home() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ total: 0, avgScore: 0, approved: 0 });

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);
    
    setLoading(true);
    try {
      await fetch(`${API_URL}/process-csv`, { method: "POST", body: formData });
      await fetchLeads();
    } catch (err) {
      console.error("Upload failed", err);
    }
    setLoading(false);
  };

  const fetchLeads = async () => {
    try {
      const res = await fetch(`${API_URL}/get-leads`);
      const data = await res.json();
      setLeads(data);
      
      // Calculate stats
      const total = data.length;
      const approved = data.filter((l: any) => l.status === 'approved').length;
      const avgScore = total > 0 ? (data.reduce((acc: number, curr: any) => acc + curr.score, 0) / total).toFixed(1) : 0;
      setStats({ total, avgScore: Number(avgScore), approved });
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const handleAction = async (id: number, status: string) => {
    try {
      await fetch(`${API_URL}/update-lead/${id}?status=${status}`, { method: "POST" });
      fetchLeads();
    } catch (err) {
      console.error("Action failed", err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-stealth-muted">Live monitoring across your pipeline</p>
        <div className="text-xs text-red-400 font-medium cursor-pointer">Filter</div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-stealth-card border border-stealth-border rounded-xl p-5 flex flex-col justify-between h-32 relative overflow-hidden group">
          <div className="text-sm text-stealth-muted font-medium">Total Pending Leads</div>
          <div className="text-3xl font-light text-white">{stats.total.toLocaleString()}</div>
          <div className="text-xs text-stealth-accent flex items-center mt-1">
            ↑ 12.4% vs yesterday
          </div>
          {/* Fake Sparkline */}
          <div className="absolute bottom-0 right-0 left-0 h-10 opacity-30 bg-gradient-to-t from-stealth-accent/20 to-transparent"></div>
        </div>

        <div className="bg-stealth-card border border-stealth-border rounded-xl p-5 flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="text-sm text-stealth-muted font-medium">Avg AI Score</div>
          <div className="text-3xl font-light text-white">{stats.avgScore}<span className="text-lg text-stealth-muted">/10</span></div>
          <div className="text-xs text-red-400 flex items-center mt-1">
            ↓ 0.4 pts vs 7d avg
          </div>
          <div className="absolute bottom-0 right-0 left-0 h-10 opacity-30 bg-gradient-to-t from-red-500/20 to-transparent"></div>
        </div>

        <div className="bg-stealth-card border border-stealth-border rounded-xl p-5 flex flex-col justify-between h-32 relative overflow-hidden">
          <div className="text-sm text-stealth-muted font-medium">Auto-Approved</div>
          <div className="text-3xl font-light text-white">{stats.approved.toLocaleString()}</div>
          <div className="text-xs text-stealth-accent flex items-center mt-1">
            ↑ 2.1% approval rate
          </div>
          <div className="absolute bottom-0 right-0 left-0 h-10 opacity-30 bg-gradient-to-t from-blue-500/20 to-transparent"></div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-stealth-card border border-stealth-border rounded-xl p-6 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-stealth-text">Data Ingestion</h3>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-stealth-accent animate-pulse"></span>
            <span className="text-xs text-stealth-muted">System Active</span>
          </div>
        </div>
        <div className="border-2 border-dashed border-stealth-border hover:border-stealth-muted transition-colors rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer">
          <input 
            type="file" 
            accept=".csv" 
            onChange={handleUpload} 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={loading}
          />
          <div className="text-stealth-muted mb-2 text-2xl">📁</div>
          <div className="text-sm text-white font-medium">Drop CSV file here or click to upload</div>
          <div className="text-xs text-stealth-muted mt-1">Supports columns: name, company, url, email</div>
        </div>
        {loading && (
          <div className="absolute inset-0 bg-stealth-card/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
            <div className="w-16 h-1 bg-stealth-border rounded-full overflow-hidden mb-2">
              <div className="h-full bg-stealth-accent animate-pulse w-1/2"></div>
            </div>
            <p className="text-sm text-stealth-accent font-medium">Gemini AI is analyzing leads...</p>
          </div>
        )}
      </div>

      {/* Leads Table */}
      <div className="bg-stealth-card border border-stealth-border rounded-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-stealth-border flex items-center justify-between">
          <h3 className="text-sm font-semibold text-stealth-text">Pending Evaluation Queue</h3>
          <span className="text-xs text-stealth-muted bg-[#1e2024] px-2 py-1 rounded">Update: Live</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#1e2024]/50 border-b border-stealth-border text-stealth-muted">
                <th className="p-4 font-medium">Lead</th>
                <th className="p-4 font-medium">Company Profile</th>
                <th className="p-4 font-medium">AI Score</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-stealth-muted">
                    No pending leads found. Upload a CSV to begin.
                  </td>
                </tr>
              ) : leads.map((lead) => (
                <tr key={lead.id} className="border-b border-stealth-border/50 hover:bg-[#1e2024]/30 transition-colors group">
                  <td className="p-4">
                    <div className="font-medium text-white">{lead.name}</div>
                    <div className="text-xs text-stealth-muted truncate max-w-[150px]">{lead.email || "No email"}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-white">{lead.company}</div>
                    <a href={lead.url} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline truncate max-w-[150px] block">{lead.url}</a>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <div className={`text-lg font-bold ${lead.score >= 7 ? 'text-stealth-accent' : lead.score >= 4 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {lead.score}
                      </div>
                      <div className="text-xs text-stealth-muted w-48 truncate" title={lead.score_reason}>
                        {lead.score_reason}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-400/10 text-yellow-400 border border-yellow-400/20">
                      Pending
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleAction(lead.id, "approved")} 
                        className="bg-stealth-accent/10 hover:bg-stealth-accent/20 text-stealth-accent border border-stealth-accent/20 px-3 py-1 rounded transition-colors text-xs font-medium"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => handleAction(lead.id, "skipped")} 
                        className="bg-red-400/10 hover:bg-red-400/20 text-red-400 border border-red-400/20 px-3 py-1 rounded transition-colors text-xs font-medium"
                      >
                        Skip
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
