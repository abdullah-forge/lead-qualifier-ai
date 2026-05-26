import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Scrap AI Lead Qualifier",
  description: "Premium dashboard for qualifying leads with Gemini AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-stealth-bg text-stealth-text antialiased flex h-screen overflow-hidden`}>
        {/* Sidebar */}
        <aside className="w-64 bg-stealth-sidebar border-r border-stealth-border flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <h1 className="text-xl font-bold tracking-widest text-white">SCRAP <span className="text-xs text-stealth-muted font-normal">1.0</span></h1>
          </div>
          <div className="px-4 pb-4">
            <button className="w-full bg-[#1e2024] hover:bg-[#25282d] text-sm text-left px-4 py-2 rounded-lg border border-stealth-border transition-colors">
              <span className="text-stealth-muted mr-2">W</span> Workspace / prod
            </button>
          </div>
          
          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            <div className="text-xs font-semibold text-stealth-muted uppercase tracking-wider mb-2 mt-4 px-2">Monitor</div>
            <a href="#" className="flex items-center px-2 py-2 text-sm bg-[#1e2024] text-white rounded-lg">
              <span className="mr-3 text-stealth-accent">◓</span> Overview
            </a>
            <a href="#" className="flex items-center justify-between px-2 py-2 text-sm text-stealth-muted hover:text-white hover:bg-[#1e2024] rounded-lg transition-colors">
              <div className="flex items-center"><span className="mr-3">■</span> Leads</div>
              <span className="text-xs">24</span>
            </a>
            
            <div className="text-xs font-semibold text-stealth-muted uppercase tracking-wider mb-2 mt-6 px-2">Analyze</div>
            <a href="#" className="flex items-center px-2 py-2 text-sm text-stealth-muted hover:text-white hover:bg-[#1e2024] rounded-lg transition-colors">
              <span className="mr-3">☰</span> Evals
            </a>
            <a href="#" className="flex items-center px-2 py-2 text-sm text-stealth-muted hover:text-white hover:bg-[#1e2024] rounded-lg transition-colors">
              <span className="mr-3">$</span> Costs
            </a>
            
            <div className="text-xs font-semibold text-stealth-muted uppercase tracking-wider mb-2 mt-6 px-2">Operate</div>
            <a href="#" className="flex items-center px-2 py-2 text-sm text-stealth-muted hover:text-white hover:bg-[#1e2024] rounded-lg transition-colors">
              <span className="mr-3">⚙</span> Settings
            </a>
          </nav>
          
          <div className="p-4 border-t border-stealth-border">
            <div className="flex items-center space-x-3 bg-[#1e2024] p-2 rounded-lg cursor-pointer">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-blue-600"></div>
              <div>
                <div className="text-sm font-medium text-white">Abdullah</div>
                <div className="text-xs text-stealth-muted">whello544@gmail.com</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Top Bar */}
          <header className="h-16 flex items-center justify-between px-8 border-b border-stealth-border shrink-0">
            <h2 className="text-lg font-semibold text-white">Overview</h2>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search leads, scores, URLs..." 
                  className="bg-stealth-card border border-stealth-border text-sm rounded-full py-1.5 pl-8 pr-4 w-64 focus:outline-none focus:border-stealth-muted transition-colors text-white"
                />
                <span className="absolute left-3 top-2 text-stealth-muted">🔍</span>
              </div>
              <button className="bg-stealth-accent hover:bg-emerald-400 text-white text-sm font-medium py-1.5 px-4 rounded-full transition-colors flex items-center shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                + New Lead
              </button>
            </div>
          </header>
          
          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
