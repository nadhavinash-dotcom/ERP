import React from 'react';

export default function LearningAndDevelopment() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-text-primary">Learning & Development</h2>
          <p className="text-sm text-text-secondary mt-1">Manage LMS, skill gaps, certifications, and compliance training.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover flex items-center gap-2 cursor-pointer transition-colors">
            <span className="material-symbols-outlined text-[18px]">school</span> Assign Course
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* LMS Auto-Assignment */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">menu_book</span>
                <h3 className="font-bold text-text-primary">LMS Auto-Assignments</h3>
              </div>
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded border border-indigo-200 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Driven
              </span>
            </div>
            <p className="text-sm text-text-secondary mb-4 leading-relaxed">
              AI auto-assigns courses based on an employee's recent project struggles or new role requirements.
            </p>
            
            <div className="flex flex-col gap-3">
              <div className="border border-border rounded-lg p-4 flex items-start gap-4 bg-black/5">
                <div className="bg-blue-100 text-blue-600 p-2 rounded-lg mt-1"><span className="material-symbols-outlined text-[18px]">play_circle</span></div>
                <div className="flex-1">
                  <h4 className="font-bold text-text-primary text-sm">Advanced React Patterns</h4>
                  <p className="text-xs text-text-secondary mt-1 mb-2">Assigned to <span className="font-bold">Alex Rivera</span> based on recent PR review feedback.</p>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-text-secondary flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> 2h 30m</span>
                    <span className="text-text-secondary flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span> Due in 14 days</span>
                  </div>
                </div>
                <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View Details</button>
              </div>

              <div className="border border-border rounded-lg p-4 flex items-start gap-4 bg-black/5">
                <div className="bg-purple-100 text-purple-600 p-2 rounded-lg mt-1"><span className="material-symbols-outlined text-[18px]">play_circle</span></div>
                <div className="flex-1">
                  <h4 className="font-bold text-text-primary text-sm">Leadership Fundamentals</h4>
                  <p className="text-xs text-text-secondary mt-1 mb-2">Assigned to <span className="font-bold">Sarah Jenkins</span> due to recent promotion to Team Lead.</p>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-text-secondary flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">schedule</span> 4h 00m</span>
                    <span className="text-text-secondary flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span> Due in 30 days</span>
                  </div>
                </div>
                <button className="text-primary text-sm font-bold hover:underline cursor-pointer">View Details</button>
              </div>
            </div>
          </div>

          {/* Skill Matrix */}
          <div className="bg-surface border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">grid_on</span>
                <h3 className="font-bold text-text-primary">Real-Time Skill Matrix</h3>
              </div>
            </div>
            <p className="text-sm text-text-secondary mb-6 leading-relaxed">
              AI scans daily work output (like closed deals or resolved tickets) to update the company's real-time skill gaps.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Engineering Skills</h4>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-text-primary">React / Next.js</span>
                      <span className="font-bold text-green-600">Strong (85%)</span>
                    </div>
                    <div className="w-full bg-black/5 rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-text-primary">Python / Django</span>
                      <span className="font-bold text-amber-600">Average (60%)</span>
                    </div>
                    <div className="w-full bg-black/5 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-text-primary">Cloud Architecture (AWS)</span>
                      <span className="font-bold text-red-600">Gap Detected (30%)</span>
                    </div>
                    <div className="w-full bg-black/5 rounded-full h-1.5">
                      <div className="bg-red-500 h-1.5 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-3">Sales Skills</h4>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-text-primary">Enterprise Negotiation</span>
                      <span className="font-bold text-green-600">Strong (90%)</span>
                    </div>
                    <div className="w-full bg-black/5 rounded-full h-1.5">
                      <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-text-primary">Cold Outreach</span>
                      <span className="font-bold text-amber-600">Average (65%)</span>
                    </div>
                    <div className="w-full bg-black/5 rounded-full h-1.5">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Certifications */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-amber-600">workspace_premium</span>
              <h3 className="font-bold text-amber-900">Certifications</h3>
            </div>
            <p className="text-sm text-amber-800 mb-4 leading-relaxed">
              AI auto-enrolls employees in refresher courses 30 days before a critical license expires.
            </p>
            
            <div className="flex flex-col gap-3">
              <div className="bg-white border border-amber-200 rounded-lg p-3">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-text-primary text-sm">AWS Solutions Architect</h4>
                  <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-200">Expiring in 28 days</span>
                </div>
                <p className="text-xs text-text-secondary mb-2">Holder: David Smith</p>
                <div className="flex items-center gap-2 text-xs text-amber-700 font-medium bg-amber-50 p-2 rounded">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span> Auto-enrolled in refresher course
                </div>
              </div>
            </div>
          </div>

          {/* Compliance */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-red-600">gavel</span>
              <h3 className="font-bold text-red-900">Compliance</h3>
            </div>
            <p className="text-sm text-red-800 mb-4 leading-relaxed">
              AI temporarily locks system access if mandatory security training isn't completed by the deadline.
            </p>
            
            <div className="flex flex-col gap-3">
              <div className="bg-white border border-red-200 rounded-lg p-3">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-text-primary text-sm">Data Privacy & Security 2024</h4>
                  <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded border border-red-200">Overdue</span>
                </div>
                <p className="text-xs text-text-secondary mb-2">Employee: Mark Thompson</p>
                <div className="flex items-center gap-2 text-xs text-red-700 font-medium bg-red-50 p-2 rounded">
                  <span className="material-symbols-outlined text-[16px]">lock</span> System access temporarily restricted
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
