import React from 'react';

export default function RBAC() {
  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        {/* Page Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 mb-2">
          <div className="flex min-w-72 flex-col gap-2">
            <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Visual Access Control</h1>
            <p className="text-text-secondary text-base font-normal leading-normal max-w-2xl">
              Manage user permissions with AI-driven role suggestions and anomaly detection.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 border border-border hover:bg-black/5 text-text-primary text-sm font-bold transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-lg">history</span>
              <span>View Logs</span>
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-4 bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-sm transition-all cursor-pointer">
              <span className="material-symbols-outlined text-lg">add</span>
              <span>Create New Role</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface border border-border shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-text-secondary text-sm font-medium">Total Users</p>
              <span className="material-symbols-outlined text-primary bg-primary/10 p-1 rounded">group</span>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-text-primary text-2xl font-bold leading-tight">1,245</p>
              <span className="text-emerald-600 text-xs font-bold mb-1 flex items-center">
                <span className="material-symbols-outlined text-sm">trending_up</span> 5%
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface border border-border shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-text-secondary text-sm font-medium">Pending Assignments</p>
              <span className="material-symbols-outlined text-amber-600 bg-amber-100 p-1 rounded">person_add</span>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-text-primary text-2xl font-bold leading-tight">12</p>
              <span className="text-emerald-600 text-xs font-bold mb-1 flex items-center">
                <span className="material-symbols-outlined text-sm">trending_up</span> 2%
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface border border-border shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-text-secondary text-sm font-medium">Active Roles</p>
              <span className="material-symbols-outlined text-purple-600 bg-purple-100 p-1 rounded">badge</span>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-text-primary text-2xl font-bold leading-tight">8</p>
              <span className="text-text-secondary text-xs font-bold mb-1">Stable</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-xl p-6 bg-surface border border-border shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-text-secondary text-sm font-medium">AI Security Score</p>
              <span className="material-symbols-outlined text-emerald-600 bg-emerald-100 p-1 rounded">security</span>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-text-primary text-2xl font-bold leading-tight">98/100</p>
              <span className="text-emerald-600 text-xs font-bold mb-1 flex items-center">
                <span className="material-symbols-outlined text-sm">check_circle</span> Optimal
              </span>
            </div>
          </div>
        </div>

        {/* AI Alerts Section */}
        <div className="flex flex-col gap-4 mb-4">
          {/* Smart Provisioning Alert */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 rounded-full p-2 text-white shrink-0 mt-1">
                <span className="material-symbols-outlined">smart_toy</span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-blue-900 text-base font-bold leading-tight">AI Role Suggestion</p>
                <p className="text-blue-800 text-sm font-normal leading-normal">
                  3 new hires detected in Engineering. Based on their job titles and department, AI suggests assigning them to the <span className="font-bold text-primary">Standard User</span> role with <span className="font-bold text-primary">Engineering Read-Only</span> access.
                </p>
              </div>
            </div>
            <button className="shrink-0 flex items-center justify-center rounded-lg h-9 px-4 bg-primary hover:bg-primary-hover text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer">
              Apply Suggestions
            </button>
          </div>

          {/* Anomaly Detection Alert */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="bg-red-600 rounded-full p-2 text-white shrink-0 mt-1">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-red-900 text-base font-bold leading-tight">Access Anomaly Detected</p>
                <p className="text-red-800 text-sm font-normal leading-normal">
                  User <span className="font-bold">David Chu (Intern)</span> attempted to access the <span className="font-bold">Finance Payroll Module</span> from an unrecognized IP address outside business hours.
                </p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-white border border-red-200 text-red-700 hover:bg-red-50 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer">
                View Logs
              </button>
              <button className="flex items-center justify-center rounded-lg h-9 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer">
                Revoke Access
              </button>
            </div>
          </div>
        </div>

        {/* Drag & Drop Interface */}
        <div className="flex flex-col xl:flex-row gap-6 h-auto xl:h-[600px] pb-10">
          {/* Unassigned Users */}
          <div className="w-full xl:w-1/4 flex flex-col rounded-xl border border-border bg-surface overflow-hidden">
            <div className="p-4 border-b border-border bg-black/5">
              <h3 className="text-text-primary font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-text-secondary">person_off</span>
                Unassigned Users
                <span className="ml-auto bg-black/10 text-text-secondary text-xs px-2 py-0.5 rounded-full">3</span>
              </h3>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-transparent custom-scrollbar">
              {[
                { name: 'Sarah Jenkins', role: 'DevOps Engineer', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSN5tzldOwG_rMMpjTl_YKd51MMXxiHo581UENIy3z2i7kPdPS8znRkfWO4Qaw-raOtXkEyuu86BIYkmsRu-j0POpCQjYCcM6IBT27oZC5cC1l7DSVf6HY4mOlhuNAXMhwQh_Yr1OuciORHAkSCNM06Qln3VGLAnvnYLnHD_xgdJnQ_cY79wOGcSzdK7G2AXDBX775l8D4sH4KiKi5-t2jH0LXn158FVsjovVO4AdOQYdpHJZMQSL1NPsZfVIXWLDc9Eu6LTaaPw', suggestion: 'Standard User' },
                { name: 'Mark Stoermer', role: 'Marketing Lead', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbwE5UZHGyTHJsbw-MMYdyojXLZtqSmthtdAfOhhUk7MmvdUbW2qaq6c2TEaSdbTEXQeNpk6fIZJstekEZnBUdTH6TwYGTUEvsOT_RQAp6OW8uXsKs3G7gvrxeM8wGbWQQqLOgV7ocrHGpt6r6PidLejnePU3sFTPXWBKV2L1HsrRuGQi5ghnVJlPFfYikWwXQoS010fIT2ekgARGFgNmAtcxK0J9stWYMvRK-eQbU9qM9_3hIqRbbD76gGBVCmb_LCmADygs_fA', suggestion: 'Department Manager' },
                { name: 'David Chu', role: 'Intern', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxgxcT_xiVrrR2vWu4cT5_sSiWemselM8Iub0oa22-DP5iXbQLsXAxi6gwQRB_fMQ2khR88fGAanAew1E7lGoarj5n1khpM8RgGWYOvDkJECx7ipP3FMNjUi3kJSYKKjptvGVB_EOTz2QqH3c-KePwzARjeJis7kyHYW', suggestion: 'Standard User' }
              ].map((user, i) => (
                <div key={i} draggable className="flex flex-col gap-2 p-3 rounded-lg bg-background border border-border cursor-grab hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-text-secondary cursor-grab">drag_indicator</span>
                    <img src={user.img} alt={user.name} className="size-8 rounded-full object-cover" />
                    <div className="flex flex-col">
                      <span className="text-text-primary text-sm font-bold">{user.name}</span>
                      <span className="text-text-secondary text-xs">{user.role}</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 text-blue-800 text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 mt-1 border border-blue-100">
                    <span className="material-symbols-outlined text-[12px]">auto_awesome</span> AI Suggests: {user.suggestion}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Role Buckets */}
          <div className="w-full xl:w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Admin Role */}
            <div className="flex flex-col rounded-xl border border-purple-200 bg-surface overflow-hidden">
              <div className="p-4 border-b border-purple-200 bg-purple-50">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-purple-900 font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-purple-600">admin_panel_settings</span>
                    Global Admin
                  </h3>
                  <button className="text-purple-400 hover:text-purple-700 cursor-pointer"><span className="material-symbols-outlined text-sm">more_horiz</span></button>
                </div>
                <p className="text-xs text-purple-700">Full access to all modules and settings.</p>
              </div>
              <div className="flex-1 p-4 bg-transparent border-2 border-dashed border-transparent hover:border-purple-300 transition-colors rounded-b-xl min-h-[200px]">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border mb-3">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB34TiV2mFQnwMZej5VnxDeSJ58a8yDv8bZkbRm6qDMMsob_q9Rzfb1L-81ghWICwFF2M8SuUz9YxUUc98LS6oQkzFsdjMlo2D-zvOPOYX5Ce4bJOR1Em69tnSFzYis4dDJc5vCs2UNpeMm2AGLcptvXr9XsCWJR6EYavNdIIldkq96GqQcCJPqBwLK-REO7H-6p4PGb46PXbRrnMau9rSl7R2WYsVLML5Bjc7JvuOKQz-uKbjBUkimHtDkx55hCtpq6BlgsU_20w" alt="Alex Morgan" className="size-8 rounded-full object-cover" />
                  <div className="flex flex-col">
                    <span className="text-text-primary text-sm font-bold">Alex Morgan</span>
                    <span className="text-text-secondary text-xs">CEO</span>
                  </div>
                  <button className="ml-auto text-text-secondary hover:text-red-500 cursor-pointer"><span className="material-symbols-outlined text-sm">close</span></button>
                </div>
              </div>
            </div>

            {/* Manager Role */}
            <div className="flex flex-col rounded-xl border border-blue-200 bg-surface overflow-hidden">
              <div className="p-4 border-b border-blue-200 bg-blue-50">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-blue-900 font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-blue-600">manage_accounts</span>
                    Department Manager
                  </h3>
                  <button className="text-blue-400 hover:text-blue-700 cursor-pointer"><span className="material-symbols-outlined text-sm">more_horiz</span></button>
                </div>
                <p className="text-xs text-blue-700">Can view and edit records within their department.</p>
              </div>
              <div className="flex-1 p-4 bg-transparent border-2 border-dashed border-transparent hover:border-blue-300 transition-colors rounded-b-xl min-h-[200px]">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background border border-border mb-3">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4cpSEZ9IxtFQ3i5JKHwVcXj14hRTCcRS0W-sDACVNtk9sO1VyUDQ3mI67d2dCYsI8pJHqUgvRAkdFKv6UT4sMnylAVxpKTvNh8SFy87CRRWzhYnv_MgJAvrkBKQW8vJQmOzcd1CuRAAilQxxkUDxqIjXavFFtSBs_V9cP0O5h5FhyOHcO29295d9SvMSVPmQ-miikBXxDyHgnh7I1wfobIwIr677gTzb0me1X1LsKgt3sQp7xH5ep0JKS8k3zb6AC7zm-DnT15w" alt="Jane Doe" className="size-8 rounded-full object-cover" />
                  <div className="flex flex-col">
                    <span className="text-text-primary text-sm font-bold">Jane Doe</span>
                    <span className="text-text-secondary text-xs">Sales Director</span>
                  </div>
                  <button className="ml-auto text-text-secondary hover:text-red-500 cursor-pointer"><span className="material-symbols-outlined text-sm">close</span></button>
                </div>
              </div>
            </div>

            {/* Employee Role */}
            <div className="flex flex-col rounded-xl border border-emerald-200 bg-surface overflow-hidden">
              <div className="p-4 border-b border-emerald-200 bg-emerald-50">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-emerald-900 font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-600">person</span>
                    Standard User
                  </h3>
                  <button className="text-emerald-400 hover:text-emerald-700 cursor-pointer"><span className="material-symbols-outlined text-sm">more_horiz</span></button>
                </div>
                <p className="text-xs text-emerald-700">Basic access to personal dashboard and tasks.</p>
              </div>
              <div className="flex-1 p-4 bg-transparent border-2 border-dashed border-transparent hover:border-emerald-300 transition-colors rounded-b-xl min-h-[200px] flex flex-col items-center justify-center text-text-secondary">
                <span className="material-symbols-outlined text-3xl mb-2">move_down</span>
                <span className="text-sm">Drop users here</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
