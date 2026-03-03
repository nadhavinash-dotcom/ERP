import React, { useState } from 'react';

export default function CandidatePipeline() {
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(1);
  const [selectedCandidates, setSelectedCandidates] = useState<number[]>([]);

  const candidates = [
    { id: 1, name: 'Alex Rivera', role: 'Senior AI Engineer', stage: 'Technical Interview', score: 98, source: 'LinkedIn', match: 'High' },
    { id: 2, name: 'Sam Chen', role: 'Senior AI Engineer', stage: 'Screening', score: 92, source: 'Referral', match: 'High' },
    { id: 3, name: 'Jordan Taylor', role: 'Senior AI Engineer', stage: 'Review', score: 85, source: 'Internal Portal', match: 'Medium' },
  ];

  const toggleCandidateSelection = (id: number) => {
    if (selectedCandidates.includes(id)) {
      setSelectedCandidates(selectedCandidates.filter(cId => cId !== id));
    } else {
      setSelectedCandidates([...selectedCandidates, id]);
    }
  };

  const toggleAll = () => {
    if (selectedCandidates.length === candidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(candidates.map(c => c.id));
    }
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Active Pipeline</h2>
          <p className="text-sm text-text-secondary mt-1">
            Managing Senior AI Engineer Role • <span className="text-amber-600 font-bold">Expires: Nov 30, 2024</span>
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface border border-border rounded-xl p-4 shadow-sm flex flex-col items-center justify-center min-w-[120px]">
            <span className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Total Talent</span>
            <span className="text-2xl font-black text-text-primary">1,248</span>
          </div>
          <div className="bg-primary rounded-xl p-4 shadow-sm flex flex-col items-center justify-center min-w-[120px] text-white">
            <span className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">AI Recommended</span>
            <span className="text-2xl font-black">42</span>
          </div>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedCandidates.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 flex items-center justify-between shadow-sm mb-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-3">
            <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full">{selectedCandidates.length} Selected</span>
            <span className="text-sm font-medium text-indigo-900">Bulk Actions:</span>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-white border border-indigo-200 text-indigo-700 rounded text-xs font-bold hover:bg-indigo-100 flex items-center gap-1 cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-[14px]">mail</span> Send Shortlist Email (Auto)
            </button>
            <button className="px-3 py-1.5 bg-white border border-indigo-200 text-indigo-700 rounded text-xs font-bold hover:bg-indigo-100 flex items-center gap-1 cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-[14px]">event_available</span> Send Self-Scheduling Link
            </button>
            <button className="px-3 py-1.5 bg-white border border-indigo-200 text-indigo-700 rounded text-xs font-bold hover:bg-indigo-100 flex items-center gap-1 cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-[14px]">call</span> Mark for Recruiter Call (Manual)
            </button>
            <button className="px-3 py-1.5 bg-white border border-red-200 text-red-700 rounded text-xs font-bold hover:bg-red-50 flex items-center gap-1 cursor-pointer transition-colors ml-2">
              <span className="material-symbols-outlined text-[14px]">block</span> Reject
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-280px)]">
        {/* Left Pane: Candidate List */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-2">
          <div className="flex items-center gap-2 mb-2 px-1">
            <input 
              type="checkbox" 
              checked={selectedCandidates.length === candidates.length}
              onChange={toggleAll}
              className="rounded border-border text-primary focus:ring-primary cursor-pointer w-4 h-4" 
            />
            <span className="text-sm font-bold text-text-secondary">Select All</span>
          </div>

          {candidates.map((candidate) => (
            <div 
              key={candidate.id}
              className={`bg-surface border rounded-xl p-4 shadow-sm cursor-pointer transition-all flex gap-3 ${selectedCandidate === candidate.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}
            >
              <div className="pt-1">
                <input 
                  type="checkbox" 
                  checked={selectedCandidates.includes(candidate.id)}
                  onChange={() => toggleCandidateSelection(candidate.id)}
                  className="rounded border-border text-primary focus:ring-primary cursor-pointer w-4 h-4" 
                />
              </div>
              <div className="flex-1" onClick={() => setSelectedCandidate(candidate.id)}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                    <div className="size-12 rounded-full bg-black/10 overflow-hidden">
                      <div className="w-full h-full bg-slate-300 flex items-center justify-center text-text-secondary font-bold">
                        {candidate.name.charAt(0)}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary text-base">{candidate.name}</h4>
                      <p className="text-xs text-text-secondary">{candidate.role}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                    candidate.match === 'High' ? 'bg-green-100 text-green-700 border-green-200' : 
                    candidate.match === 'Medium' ? 'bg-amber-100 text-amber-700 border-amber-200' : 
                    'bg-red-100 text-red-700 border-red-200'
                  }`}>
                    {candidate.score}% MATCH
                  </span>
                </div>
                <div className="flex gap-2 mb-4">
                  <span className="text-[10px] font-medium text-text-secondary bg-black/5 px-2 py-0.5 rounded border border-border flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px]">share</span> {candidate.source}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-text-secondary flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> Active</span>
                  <span className="font-bold text-primary uppercase tracking-wider">{candidate.stage}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Pane: Candidate Details */}
        <div className="flex-1 bg-surface border border-border rounded-xl shadow-sm overflow-y-auto custom-scrollbar flex flex-col">
          {selectedCandidate ? (
            <>
              {/* Header */}
              <div className="p-6 border-b border-border flex justify-between items-start">
                <div className="flex gap-6">
                  <div className="size-24 rounded-2xl bg-black/5 overflow-hidden border-4 border-white shadow-sm flex items-center justify-center text-3xl font-black text-text-secondary">
                    {candidates.find(c => c.id === selectedCandidate)?.name.charAt(0)}
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-1">
                      <h2 className="text-3xl font-black text-text-primary">{candidates.find(c => c.id === selectedCandidate)?.name}</h2>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-green-200">
                        <span className="material-symbols-outlined text-[14px]">verified</span> Verified
                      </span>
                    </div>
                    <p className="text-text-secondary text-base mb-3">Senior Software Engineer</p>
                    <div className="flex gap-4 text-xs text-text-secondary">
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">location_on</span> Remote</span>
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">mail</span> candidate@example.com</span>
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">share</span> Source: {candidates.find(c => c.id === selectedCandidate)?.source}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="px-4 py-2 border border-border rounded-lg text-sm font-bold text-text-primary hover:bg-black/5 cursor-pointer transition-colors">
                    Reject
                  </button>
                  <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover cursor-pointer transition-colors">
                    Advance Stage
                  </button>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: AI Insights & Scheduling */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                  {/* AI Interview Insights */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="material-symbols-outlined text-primary">auto_awesome</span>
                      <h3 className="font-bold text-text-primary text-lg">AI Screening Summary</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="border border-border rounded-xl p-4 bg-surface shadow-sm">
                        <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Sentiment Analysis</h4>
                        <div className="flex items-start gap-3">
                          <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            <span className="material-symbols-outlined">sentiment_satisfied</span>
                          </div>
                          <div>
                            <h5 className="font-bold text-text-primary">High Confidence</h5>
                            <p className="text-xs text-text-secondary mt-1">Candidate showed 92% positive engagement during technical deep-dive.</p>
                          </div>
                        </div>
                      </div>
                      <div className="border border-border rounded-xl p-4 bg-surface shadow-sm">
                        <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Skill Verification</h4>
                        <div className="flex items-start gap-3">
                          <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            <span className="material-symbols-outlined">bar_chart</span>
                          </div>
                          <div>
                            <h5 className="font-bold text-text-primary">Exceptional Mastery</h5>
                            <p className="text-xs text-text-secondary mt-1">Architecture design answers correlate 100% with senior-level requirements.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-black/5 rounded-xl p-4 border border-border italic text-sm text-text-secondary leading-relaxed">
                      "Candidate demonstrated strong leadership traits when discussing conflict resolution. AI predicts a high culture-fit score of 95% for the Engineering Lead track."
                    </div>
                  </div>

                  {/* Interview Scheduling */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="material-symbols-outlined text-primary">event_available</span>
                      <h3 className="font-bold text-text-primary text-lg">Interview Scheduling</h3>
                    </div>
                    <div className="border border-border rounded-xl p-6 bg-surface shadow-sm">
                      <div className="flex justify-between items-center mb-4">
                        <p className="text-sm text-text-secondary">Found 3 overlapping slots for Interview Panel A (Sarah K., David L., Michelle O.)</p>
                        <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer">
                          <span className="material-symbols-outlined text-[14px]">refresh</span> Refresh
                        </button>
                      </div>
                      
                      <div className="bg-black/5 rounded-lg p-4 mb-6 border border-border">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="material-symbols-outlined text-primary text-[18px]">event_available</span>
                          <h4 className="font-bold text-text-primary text-sm">Self-Scheduling (Machine Action)</h4>
                        </div>
                        <p className="text-xs text-text-secondary mb-3 leading-relaxed">
                          Send a link allowing the candidate to select a time based on the overlapping availability of the hiring panel.
                        </p>
                        <button className="w-full py-2 bg-primary text-white rounded text-xs font-bold hover:bg-primary-hover transition-colors cursor-pointer">
                          Send Scheduling Link
                        </button>
                      </div>

                      <div className="flex items-center gap-4 my-4">
                        <div className="h-px bg-border flex-1"></div>
                        <span className="text-xs font-bold text-text-secondary uppercase">OR MANUAL SCHEDULING</span>
                        <div className="h-px bg-border flex-1"></div>
                      </div>

                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:border-primary/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col items-center justify-center bg-black/5 rounded p-2 min-w-[50px]">
                              <span className="text-[10px] font-bold text-text-secondary uppercase">Oct</span>
                              <span className="text-lg font-black text-text-primary">24</span>
                            </div>
                            <div>
                              <h5 className="font-bold text-text-primary text-sm">10:00 AM - 11:30 AM</h5>
                              <p className="text-xs text-text-secondary mt-0.5">Technical Round 2: Architecture</p>
                            </div>
                          </div>
                          <button className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-bold hover:bg-primary/20 cursor-pointer transition-colors">
                            Select Slot
                          </button>
                        </div>
                        <div className="flex items-center justify-between p-3 border border-border rounded-lg hover:border-primary/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col items-center justify-center bg-black/5 rounded p-2 min-w-[50px]">
                              <span className="text-[10px] font-bold text-text-secondary uppercase">Oct</span>
                              <span className="text-lg font-black text-text-primary">25</span>
                            </div>
                            <div>
                              <h5 className="font-bold text-text-primary text-sm">02:30 PM - 04:00 PM</h5>
                              <p className="text-xs text-text-secondary mt-0.5">Technical Round 2: Architecture</p>
                            </div>
                          </div>
                          <button className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-bold hover:bg-primary/20 cursor-pointer transition-colors">
                            Select Slot
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Competencies & Experience */}
                <div className="flex flex-col gap-6">
                  {/* Core Competencies */}
                  <div className="border border-border rounded-xl p-6 bg-surface shadow-sm">
                    <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-6">Core Competencies</h3>
                    <div className="flex flex-col gap-5">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-text-primary">Distributed Systems</span>
                          <span className="font-bold text-primary">98%</span>
                        </div>
                        <div className="w-full bg-black/5 rounded-full h-1.5">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: '98%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-text-primary">Large Language Models</span>
                          <span className="font-bold text-primary">94%</span>
                        </div>
                        <div className="w-full bg-black/5 rounded-full h-1.5">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: '94%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-text-primary">Cloud Infrastructure (AWS/GCP)</span>
                          <span className="font-bold text-primary">88%</span>
                        </div>
                        <div className="w-full bg-black/5 rounded-full h-1.5">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: '88%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Experience Summary */}
                  <div className="border border-border rounded-xl p-6 bg-surface shadow-sm flex-1">
                    <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-6">Experience Summary</h3>
                    <div className="relative border-l-2 border-border ml-2 flex flex-col gap-6">
                      <div className="relative pl-6">
                        <span className="absolute -left-[9px] top-1 size-4 bg-primary rounded-full border-4 border-surface"></span>
                        <h4 className="font-bold text-text-primary text-sm">Infrastructure Architect @ Meta</h4>
                        <p className="text-xs text-text-secondary mt-1 mb-2">2019 - Present • Scale engineering for WhatsApp Core</p>
                      </div>
                      <div className="relative pl-6">
                        <span className="absolute -left-[9px] top-1 size-4 bg-border rounded-full border-4 border-surface"></span>
                        <h4 className="font-bold text-text-primary text-sm">Senior Backend Engineer @ Stripe</h4>
                        <p className="text-xs text-text-secondary mt-1 mb-2">2016 - 2019 • Payment processing optimization</p>
                      </div>
                    </div>
                    <button className="w-full mt-6 py-2 border border-border rounded-lg text-sm font-bold text-text-secondary hover:text-text-primary hover:bg-black/5 transition-colors cursor-pointer">
                      Download Full Resume
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-text-secondary">
              <span className="material-symbols-outlined text-6xl mb-4 opacity-20">person_search</span>
              <p>Select a candidate to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
