import React from 'react';

export default function PredictiveConversationalAI() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Predictive & Conversational AI</h2>
          <p className="text-sm text-text-secondary mt-1">Auto-scoring leads, high-intent highlights, and 24/7 smart chatbots.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">smart_toy</span> Configure Chatbot
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Predictive AI Section */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-purple-600">psychology</span>
            <h3 className="font-bold text-text-primary text-lg">Predictive Lead Scoring</h3>
          </div>
          <p className="text-sm text-text-secondary">
            AI analyzes historical data, engagement metrics, and firmographics to auto-score leads and highlight high-intent prospects.
          </p>
          
          <div className="bg-black/5 rounded-lg p-4 border border-border">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-text-primary text-sm">High-Intent Prospects Identified</span>
              <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded-full">Today</span>
            </div>
            <div className="text-3xl font-black text-purple-600 mb-1">48</div>
            <p className="text-xs text-text-secondary">Based on recent website activity and email opens.</p>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <h4 className="font-bold text-text-primary text-sm">Top Scored Leads</h4>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-white">
              <div>
                <p className="font-bold text-text-primary text-sm">TechFlow Systems</p>
                <p className="text-xs text-text-secondary">Enterprise License</p>
              </div>
              <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold border border-green-200">
                <span className="material-symbols-outlined text-[14px]">trending_up</span> Score: 94
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-white">
              <div>
                <p className="font-bold text-text-primary text-sm">Global Industries</p>
                <p className="text-xs text-text-secondary">Platform Upgrade</p>
              </div>
              <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold border border-green-200">
                <span className="material-symbols-outlined text-[14px]">trending_up</span> Score: 88
              </div>
            </div>
          </div>
        </div>

        {/* Conversational AI Section */}
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-blue-600">forum</span>
            <h3 className="font-bold text-text-primary text-lg">Conversational AI Chatbots</h3>
          </div>
          <p className="text-sm text-text-secondary">
            Smart chatbots deployed for 24/7 lead capture and instant preliminary qualification across website and social channels.
          </p>
          
          <div className="bg-black/5 rounded-lg p-4 border border-border">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-text-primary text-sm">Leads Captured via Chat</span>
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">This Week</span>
            </div>
            <div className="text-3xl font-black text-blue-600 mb-1">312</div>
            <p className="text-xs text-text-secondary">24% increase from last week.</p>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <h4 className="font-bold text-text-primary text-sm">Recent Chat Qualifications</h4>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-white">
              <div>
                <p className="font-bold text-text-primary text-sm">Visitor #4892</p>
                <p className="text-xs text-text-secondary">Looking for pricing on Pro tier</p>
              </div>
              <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-bold border border-blue-200">
                Qualified
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-white">
              <div>
                <p className="font-bold text-text-primary text-sm">Visitor #4901</p>
                <p className="text-xs text-text-secondary">Support query regarding API</p>
              </div>
              <div className="flex items-center gap-1 bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-bold border border-gray-200">
                Routed to Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
