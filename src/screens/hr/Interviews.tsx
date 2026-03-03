import React from 'react';

export default function Interviews() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Candidate Interviews</h2>
          <p className="text-sm text-text-secondary mt-1">AI-assisted interview scheduling, transcription, and sentiment analysis.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span> Schedule Interview
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Interviews */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex-1">
            <h3 className="font-bold text-text-primary mb-4">Today's Schedule</h3>
            <div className="flex flex-col gap-4">
              {/* Interview 1 */}
              <div className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer border-l-4 border-l-primary">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-primary">10:00 AM - 11:00 AM</span>
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded">Technical</span>
                </div>
                <h4 className="font-bold text-text-primary text-sm">Alex Rivera</h4>
                <p className="text-xs text-text-secondary mb-3">Senior Software Engineer</p>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="size-6 rounded-full bg-slate-200 border-2 border-surface"></div>
                    <div className="size-6 rounded-full bg-slate-300 border-2 border-surface"></div>
                  </div>
                  <span className="text-xs text-text-secondary">+ Panel A</span>
                </div>
              </div>
              
              {/* Interview 2 */}
              <div className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-text-secondary">01:30 PM - 02:15 PM</span>
                  <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded">Culture Fit</span>
                </div>
                <h4 className="font-bold text-text-primary text-sm">Sam Chen</h4>
                <p className="text-xs text-text-secondary mb-3">Senior Architect</p>
                <div className="flex items-center gap-2">
                  <div className="size-6 rounded-full bg-slate-200 border-2 border-surface"></div>
                  <span className="text-xs text-text-secondary">Sarah Jenkins</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Active Interview / AI Copilot */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-surface border border-border rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
            <div className="p-4 border-b border-border bg-black/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <h3 className="font-bold text-text-primary">Live Interview: Alex Rivera</h3>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-white border border-border rounded text-xs font-bold text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                  End Meeting
                </button>
              </div>
            </div>
            
            <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Video Feed Placeholder */}
              <div className="flex flex-col gap-4">
                <div className="aspect-video bg-black rounded-lg relative overflow-hidden">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTDtN5ZTIfj35tZgJSIjGQnS75rQjDs8HUJui9v6mNRgg57oHPzeTfT66rf3lTiItDcdQEsRZDPrBVpsgA5Q_UVvThnsX_7nPFgUFFqje9Og_vJUAVXwur5hqgD1A31asjP2CbowTN74O28UrlALviiem8cEft9gb3V5AtCtRXf-S_mDMTP6wNak5ASJPdKc06WajJHrFMfN1nNoeqoKHkoCYB48FT9eaKJZ9iWsAN4_v8N-qOAQ3Dm-uDmfjxncEv1ofdBxMHlw" alt="Candidate" className="w-full h-full object-cover opacity-80" />
                  <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">Alex Rivera</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="aspect-video bg-black rounded-lg relative overflow-hidden">
                    <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">You</div>
                  </div>
                  <div className="aspect-video bg-black rounded-lg relative overflow-hidden">
                    <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">David L.</div>
                  </div>
                </div>
              </div>

              {/* AI Copilot */}
              <div className="flex flex-col border border-border rounded-lg overflow-hidden">
                <div className="p-3 bg-primary/10 border-b border-primary/20 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">auto_awesome</span>
                  <h4 className="font-bold text-primary text-sm">AI Interview Copilot</h4>
                </div>
                <div className="flex-1 p-4 overflow-y-auto custom-scrollbar flex flex-col gap-4 bg-black/5">
                  <div className="bg-white border border-border rounded-lg p-3 shadow-sm">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Suggested Question</p>
                    <p className="text-sm text-text-primary">"Can you elaborate on how you handled the database migration at Meta without downtime?"</p>
                    <div className="flex justify-end mt-2">
                      <button className="text-primary text-xs font-bold hover:underline cursor-pointer">Ask This</button>
                    </div>
                  </div>
                  
                  <div className="bg-white border border-border rounded-lg p-3 shadow-sm">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Live Sentiment</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="material-symbols-outlined text-green-500">sentiment_satisfied</span>
                      <span className="text-sm font-medium text-text-primary">Highly Engaged (92%)</span>
                    </div>
                    <div className="w-full bg-black/5 rounded-full h-1.5 mt-2">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>

                  <div className="bg-white border border-border rounded-lg p-3 shadow-sm">
                    <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Live Transcript Snippet</p>
                    <p className="text-xs text-text-secondary italic">...so we implemented a dual-write strategy to ensure data consistency across the old and new clusters before fully cutting over...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
