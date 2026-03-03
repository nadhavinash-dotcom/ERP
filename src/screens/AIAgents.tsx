import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const performanceData: Record<string, any[]> = {
  super: [
    { name: 'Mon', tasks: 1200, accuracy: 99.9 },
    { name: 'Tue', tasks: 1350, accuracy: 99.8 },
    { name: 'Wed', tasks: 1400, accuracy: 99.9 },
    { name: 'Thu', tasks: 1250, accuracy: 100 },
    { name: 'Fri', tasks: 1500, accuracy: 99.9 },
    { name: 'Sat', tasks: 800, accuracy: 100 },
    { name: 'Sun', tasks: 900, accuracy: 100 },
  ],
  crm: [
    { name: 'Mon', tasks: 450, accuracy: 98.5 },
    { name: 'Tue', tasks: 520, accuracy: 99.0 },
    { name: 'Wed', tasks: 480, accuracy: 98.8 },
    { name: 'Thu', tasks: 600, accuracy: 99.2 },
    { name: 'Fri', tasks: 550, accuracy: 99.5 },
    { name: 'Sat', tasks: 200, accuracy: 99.8 },
    { name: 'Sun', tasks: 150, accuracy: 100 },
  ],
  hr: [
    { name: 'Mon', tasks: 120, accuracy: 100 },
    { name: 'Tue', tasks: 150, accuracy: 99.5 },
    { name: 'Wed', tasks: 180, accuracy: 100 },
    { name: 'Thu', tasks: 140, accuracy: 99.8 },
    { name: 'Fri', tasks: 160, accuracy: 100 },
    { name: 'Sat', tasks: 40, accuracy: 100 },
    { name: 'Sun', tasks: 30, accuracy: 100 },
  ],
  finance: [
    { name: 'Mon', tasks: 300, accuracy: 99.9 },
    { name: 'Tue', tasks: 350, accuracy: 99.9 },
    { name: 'Wed', tasks: 400, accuracy: 99.8 },
    { name: 'Thu', tasks: 380, accuracy: 100 },
    { name: 'Fri', tasks: 420, accuracy: 99.9 },
    { name: 'Sat', tasks: 100, accuracy: 100 },
    { name: 'Sun', tasks: 80, accuracy: 100 },
  ],
};

const interactionLogs: Record<string, any[]> = {
  super: [
    { id: 1, time: '10:42 AM', user: 'System', prompt: 'Deal #089 Closed Won. Initiate downstream.', response: 'Triggered CRM to Finance handoff. Instructed Finance Agent to generate invoice.', action: 'Cross-Module Sync', status: 'Success' },
    { id: 2, time: '09:15 AM', user: 'Admin', prompt: 'Check system health across all modules.', response: 'All modules operating normally. No sync conflicts detected.', action: 'Health Check', status: 'Success' },
  ],
  crm: [
    { id: 1, time: '11:05 AM', user: 'Sarah Jenkins', prompt: 'Draft follow-up email for Lead #102 mentioning enterprise scalability.', response: 'Drafted email emphasizing our auto-scaling infrastructure and 99.99% uptime SLA.', action: 'Email Generation', status: 'Success' },
    { id: 2, time: '10:30 AM', user: 'System', prompt: 'Analyze call transcript for Deal #089.', response: 'Sentiment: Highly Positive. Key topics: Pricing, Implementation timeline.', action: 'Sentiment Analysis', status: 'Success' },
    { id: 3, time: '09:45 AM', user: 'Mark Thompson', prompt: 'Find leads similar to Acme Corp.', response: 'Found 14 matching accounts in the manufacturing sector with >$50M revenue.', action: 'Lead Search', status: 'Success' },
  ],
  hr: [
    { id: 1, time: '11:30 AM', user: 'System', prompt: 'Parse new resume for Senior Dev role.', response: 'Extracted skills: React, Node.js, AWS. Contextual match: 92%.', action: 'Resume Parsing', status: 'Success' },
    { id: 2, time: '10:15 AM', user: 'Alex Rivera', prompt: 'What is the WFH policy?', response: 'Employees can work from home up to 3 days a week. Core hours are 10 AM - 3 PM.', action: 'Policy FAQ', status: 'Success' },
    { id: 3, time: '09:00 AM', user: 'System', prompt: 'Calculate commissions for October.', response: 'Calculated commissions for 12 sales reps. Total payout: $42,500.', action: 'Commission Calc', status: 'Success' },
  ],
  finance: [
    { id: 1, time: '11:45 AM', user: 'System', prompt: 'Generate invoice for Deal #089.', response: 'Created Invoice #INV-2024-89 for $12,500. Emailed to billing@acmecorp.com.', action: 'Invoice Generation', status: 'Success' },
    { id: 2, time: '10:20 AM', user: 'System', prompt: 'Audit expense report #EXP-2041.', response: 'Flagged duplicate Uber receipt ($45.20). Approved remaining 4 items.', action: 'Expense Audit', status: 'Flagged' },
  ],
};

export default function AIAgents() {
  const [activeAgent, setActiveAgent] = useState('super');
  const [activeTab, setActiveTab] = useState<'overview' | 'logs'>('overview');

  const agents = [
    { id: 'super', name: 'ERP Super Agent', icon: 'psychology', color: 'bg-indigo-100 text-indigo-700 border-indigo-200', desc: 'Orchestrates cross-module workflows and ensures data consistency.' },
    { id: 'crm', name: 'CRM Agent', icon: 'support_agent', color: 'bg-blue-100 text-blue-700 border-blue-200', desc: 'Handles lead scoring, email drafting, and pipeline prediction.' },
    { id: 'hr', name: 'HR Agent', icon: 'engineering', color: 'bg-emerald-100 text-emerald-700 border-emerald-200', desc: 'Manages onboarding, resume screening, and employee queries.' },
    { id: 'finance', name: 'Finance Agent', icon: 'account_balance', color: 'bg-amber-100 text-amber-700 border-amber-200', desc: 'Automates invoice matching, expense auditing, and cash flow forecasting.' },
  ];

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        
        {/* Header */}
        <div className="flex flex-col gap-2 mb-2">
          <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] flex items-center gap-3">
            <span className="material-symbols-outlined text-4xl text-primary">hub</span>
            AI Agent Command Center
          </h1>
          <p className="text-text-secondary text-base font-normal">
            Monitor and configure the autonomous AI agents powering your ERP ecosystem.
          </p>
        </div>

        {/* Global Data Flow Visualization */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">account_tree</span>
            End-to-End Data Flow & Accuracy
          </h3>
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-4 p-8 bg-black/5 rounded-lg border border-border overflow-hidden">
            
            {/* Connecting Lines (bg) */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-border -translate-y-1/2 hidden md:block z-0"></div>
            
            {/* CRM Node */}
            <div className="relative z-10 flex flex-col items-center gap-2 w-48">
              <div className="size-16 rounded-full bg-blue-100 border-2 border-blue-300 flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-3xl text-blue-700">support_agent</span>
              </div>
              <div className="text-center bg-white p-2 rounded border border-border shadow-sm w-full">
                <p className="text-xs font-bold text-text-primary">CRM Agent</p>
                <p className="text-[10px] text-text-secondary">Closed Won Deal</p>
                <p className="text-[10px] text-emerald-600 font-bold mt-1">100% Accuracy</p>
              </div>
            </div>

            {/* Super Agent Node (Center) */}
            <div className="relative z-10 flex flex-col items-center gap-2 w-56">
              <div className="size-20 rounded-full bg-indigo-100 border-2 border-indigo-400 flex items-center justify-center shadow-lg ring-4 ring-indigo-50">
                <span className="material-symbols-outlined text-4xl text-indigo-700">psychology</span>
              </div>
              <div className="text-center bg-white p-2 rounded border border-indigo-200 shadow-sm w-full">
                <p className="text-sm font-bold text-indigo-900">ERP Super Agent</p>
                <p className="text-[10px] text-indigo-700">Validates & Orchestrates</p>
                <div className="flex justify-center gap-1 mt-1">
                  <span className="bg-indigo-100 text-indigo-800 text-[9px] px-1 rounded font-bold">Data Sync</span>
                  <span className="bg-indigo-100 text-indigo-800 text-[9px] px-1 rounded font-bold">Conflict Check</span>
                </div>
              </div>
            </div>

            {/* Finance & HR Nodes */}
            <div className="relative z-10 flex flex-col gap-6 w-48">
              <div className="flex flex-col items-center gap-2">
                <div className="size-12 rounded-full bg-amber-100 border-2 border-amber-300 flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-2xl text-amber-700">account_balance</span>
                </div>
                <div className="text-center bg-white p-2 rounded border border-border shadow-sm w-full">
                  <p className="text-xs font-bold text-text-primary">Finance Agent</p>
                  <p className="text-[10px] text-text-secondary">Auto-Invoice Gen</p>
                  <p className="text-[10px] text-emerald-600 font-bold mt-1">99.8% Match Rate</p>
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="size-12 rounded-full bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-2xl text-emerald-700">engineering</span>
                </div>
                <div className="text-center bg-white p-2 rounded border border-border shadow-sm w-full">
                  <p className="text-xs font-bold text-text-primary">HR Agent</p>
                  <p className="text-[10px] text-text-secondary">Commission Calc</p>
                  <p className="text-[10px] text-emerald-600 font-bold mt-1">Zero Discrepancy</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Agent Details Section */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Agent Selector */}
          <div className="w-full lg:w-1/3 flex flex-col gap-3">
            {agents.map(agent => (
              <button
                key={agent.id}
                onClick={() => setActiveAgent(agent.id)}
                className={`flex items-start gap-4 p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  activeAgent === agent.id 
                    ? `bg-surface shadow-md ${agent.color.split(' ')[2]}` // Use the border color from the string
                    : 'bg-surface border-border hover:bg-black/5'
                }`}
              >
                <div className={`size-12 rounded-lg flex items-center justify-center shrink-0 ${agent.color.split(' ').slice(0,2).join(' ')}`}>
                  <span className="material-symbols-outlined text-2xl">{agent.icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-text-primary">{agent.name}</h4>
                  <p className="text-xs text-text-secondary mt-1 line-clamp-2">{agent.desc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Active Agent Dashboard */}
          <div className="w-full lg:w-2/3 bg-surface border border-border rounded-xl shadow-sm flex flex-col overflow-hidden">
            {/* Header */}
            <div className={`p-6 border-b flex flex-col gap-4 ${agents.find(a => a.id === activeAgent)?.color.split(' ').slice(0,2).join(' ')} border-opacity-20`}>
              <div className="flex items-center gap-4">
                <div className="size-16 rounded-xl bg-white/50 flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-4xl">{agents.find(a => a.id === activeAgent)?.icon}</span>
                </div>
                <div>
                  <h2 className="text-2xl font-black">{agents.find(a => a.id === activeAgent)?.name}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="flex items-center gap-1 text-xs font-bold bg-white/50 px-2 py-0.5 rounded">
                      <span className="size-2 rounded-full bg-green-500 animate-pulse"></span> Online & Active
                    </span>
                    <span className="text-xs font-medium opacity-80">
                      Last synced: {activeAgent === 'super' ? 'Just now' : activeAgent === 'crm' ? '2 mins ago' : activeAgent === 'hr' ? '5 mins ago' : '1 min ago'}
                    </span>
                  </div>
                </div>
                <div className="ml-auto flex gap-2">
                  <button className="px-3 py-1.5 bg-white/50 hover:bg-white/80 rounded-lg text-sm font-bold transition-colors cursor-pointer">
                    Configure
                  </button>
                  <button className="px-3 py-1.5 bg-black/10 hover:bg-black/20 rounded-lg text-sm font-bold transition-colors cursor-pointer">
                    View Logs
                  </button>
                </div>
              </div>
              
              <div className="flex gap-6 mt-2">
                <button 
                  onClick={() => setActiveTab('overview')}
                  className={`text-sm font-bold pb-2 border-b-2 transition-colors ${activeTab === 'overview' ? 'border-current opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  Overview
                </button>
                <button 
                  onClick={() => setActiveTab('logs')}
                  className={`text-sm font-bold pb-2 border-b-2 transition-colors ${activeTab === 'logs' ? 'border-current opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  Interaction Logs
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col gap-6 bg-background/50">
              
              {activeTab === 'overview' ? (
                <>
                  {/* Activity Log */}
                  <div className="flex flex-col gap-3">
                    <h3 className="font-bold text-text-primary text-sm uppercase tracking-wider">Live Activity Stream</h3>
                    <div className="bg-white border border-border rounded-lg p-4 flex flex-col gap-4">
                      
                      {activeAgent === 'super' && (
                        <>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-indigo-500 text-sm mt-0.5">sync</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Cross-Module Sync:</span> Deal #089 marked Closed Won. Triggering downstream actions.</p>
                              <p className="text-xs text-text-secondary">1 min ago</p>
                            </div>
                          </div>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-emerald-500 text-sm mt-0.5">check_circle</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Data Validation:</span> Verified inventory levels for Deal #089. Stock reserved.</p>
                              <p className="text-xs text-text-secondary">1 min ago</p>
                            </div>
                          </div>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-amber-500 text-sm mt-0.5">notifications_active</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Delegation:</span> Instructed Finance Agent to generate Invoice #INV-2024-89.</p>
                              <p className="text-xs text-text-secondary">Just now</p>
                            </div>
                          </div>
                        </>
                      )}

                      {activeAgent === 'crm' && (
                        <>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-blue-500 text-sm mt-0.5">mail</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Email Drafted:</span> Generated response for Lead #102 based on "Enterprise Scalability" context.</p>
                              <p className="text-xs text-text-secondary">5 mins ago</p>
                            </div>
                          </div>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-purple-500 text-sm mt-0.5">analytics</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Score Updated:</span> Increased engagement score for Deal #089 to 72% after positive call sentiment.</p>
                              <p className="text-xs text-text-secondary">12 mins ago</p>
                            </div>
                          </div>
                        </>
                      )}

                      {activeAgent === 'hr' && (
                        <>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-emerald-500 text-sm mt-0.5">person_add</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Resume Screened:</span> Candidate #402 scored 92/100 for Senior Dev role. Auto-scheduled interview.</p>
                              <p className="text-xs text-text-secondary">1 hr ago</p>
                            </div>
                          </div>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-blue-500 text-sm mt-0.5">payments</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Commission Calc:</span> Calculated $4,250 commission for Sales Rep (Deal #089). Sent to payroll.</p>
                              <p className="text-xs text-text-secondary">Just now</p>
                            </div>
                          </div>
                        </>
                      )}

                      {activeAgent === 'finance' && (
                        <>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-amber-500 text-sm mt-0.5">receipt_long</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Invoice Generated:</span> Created #INV-2024-89 for Deal #089. Emailed to client billing contact.</p>
                              <p className="text-xs text-text-secondary">Just now</p>
                            </div>
                          </div>
                          <div className="flex gap-3 items-start">
                            <span className="material-symbols-outlined text-emerald-500 text-sm mt-0.5">fact_check</span>
                            <div>
                              <p className="text-sm text-text-primary"><span className="font-bold">Expense Audit:</span> Auto-approved 14 standard travel expenses. Flagged 1 for manual review.</p>
                              <p className="text-xs text-text-secondary">2 hrs ago</p>
                            </div>
                          </div>
                        </>
                      )}

                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white border border-border rounded-lg p-4 text-center">
                      <p className="text-xs text-text-secondary font-bold uppercase mb-1">Tasks Completed</p>
                      <p className="text-2xl font-black text-text-primary">
                        {activeAgent === 'super' ? '1,402' : activeAgent === 'crm' ? '845' : activeAgent === 'hr' ? '312' : '920'}
                      </p>
                      <p className="text-[10px] text-emerald-500 font-bold mt-1">Today</p>
                    </div>
                    <div className="bg-white border border-border rounded-lg p-4 text-center">
                      <p className="text-xs text-text-secondary font-bold uppercase mb-1">Accuracy Rate</p>
                      <p className="text-2xl font-black text-text-primary">
                        {activeAgent === 'super' ? '99.9%' : activeAgent === 'crm' ? '98.5%' : activeAgent === 'hr' ? '100%' : '99.8%'}
                      </p>
                      <p className="text-[10px] text-emerald-500 font-bold mt-1">Last 30 Days</p>
                    </div>
                    <div className="bg-white border border-border rounded-lg p-4 text-center">
                      <p className="text-xs text-text-secondary font-bold uppercase mb-1">Time Saved</p>
                      <p className="text-2xl font-black text-text-primary">
                        {activeAgent === 'super' ? '42 hrs' : activeAgent === 'crm' ? '28 hrs' : activeAgent === 'hr' ? '15 hrs' : '36 hrs'}
                      </p>
                      <p className="text-[10px] text-emerald-500 font-bold mt-1">This Week</p>
                    </div>
                  </div>

                  {/* Performance Trends Chart */}
                  <div className="flex flex-col gap-3 mt-2">
                    <h3 className="font-bold text-text-primary text-sm uppercase tracking-wider">Performance Trends (7 Days)</h3>
                    <div className="bg-white border border-border rounded-lg p-4 h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={performanceData[activeAgent]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                          <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                          <YAxis yAxisId="right" orientation="right" domain={[95, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            labelStyle={{ fontWeight: 'bold', color: '#111827', marginBottom: '4px' }}
                          />
                          <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#4b5563' }} />
                          <Area yAxisId="left" type="monotone" dataKey="tasks" name="Tasks Completed" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorTasks)" />
                          <Area yAxisId="right" type="monotone" dataKey="accuracy" name="Accuracy (%)" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorAccuracy)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-text-primary text-sm uppercase tracking-wider">Interaction Logs</h3>
                    <div className="flex gap-2">
                      <input type="text" placeholder="Search logs..." className="px-3 py-1.5 border border-border rounded-lg text-sm bg-white" />
                      <button className="px-3 py-1.5 border border-border rounded-lg text-sm font-bold bg-white hover:bg-black/5 transition-colors cursor-pointer flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">filter_list</span> Filter
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                    {interactionLogs[activeAgent]?.map((log) => (
                      <div key={log.id} className="bg-white border border-border rounded-lg p-4 flex flex-col gap-3 shadow-sm">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2">
                            <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                              <span className="material-symbols-outlined text-[14px]">{log.user === 'System' ? 'settings' : 'person'}</span>
                            </div>
                            <span className="text-sm font-bold text-text-primary">{log.user}</span>
                            <span className="text-xs text-text-secondary">• {log.time}</span>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${log.status === 'Success' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-amber-100 text-amber-700 border-amber-200'}`}>
                            {log.status}
                          </span>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                          <div className="bg-black/5 rounded p-3">
                            <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Prompt / Trigger</p>
                            <p className="text-sm text-text-primary">{log.prompt}</p>
                          </div>
                          <div className="bg-primary/5 border border-primary/10 rounded p-3">
                            <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">AI Response & Action</p>
                            <p className="text-sm text-text-primary">{log.response}</p>
                            <div className="mt-2 flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px] text-primary">bolt</span>
                              <span className="text-xs font-bold text-primary">Action Taken: {log.action}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
