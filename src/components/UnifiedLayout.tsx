import React, { useState } from 'react';
import { useRegion } from '../context/RegionContext';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
  role: string;
  setRole: (role: string) => void;
}

export default function UnifiedLayout({ children, currentScreen, setCurrentScreen, role, setRole }: LayoutProps) {
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isRegionDropdownOpen, setIsRegionDropdownOpen] = useState(false);
  const { region, setRegion } = useRegion();

  const allNavItems = [
    { id: 'dashboard', icon: 'dashboard', label: 'Dashboard', roles: ['employer'] },
    { id: 'crm', icon: 'view_kanban', label: 'CRM', roles: ['employer'] },
    { id: 'hr', icon: 'group', label: 'HR Management', roles: ['employer', 'hr_head', 'hr_executive'] },
    { id: 'finance', icon: 'payments', label: 'Finance', roles: ['employer'] },
    { id: 'inventory', icon: 'inventory_2', label: 'Inventory', roles: ['employer'] },
    { id: 'rbac', icon: 'admin_panel_settings', label: 'Access Control', roles: ['employer'] },
    { id: 'automations', icon: 'smart_toy', label: 'Automations', roles: ['employer'] },
    { id: 'ai_agents', icon: 'hub', label: 'AI Agents', roles: ['employer'] },
    
    { id: 'employee_portal', icon: 'person', label: 'My Portal', roles: ['employee'] },
    { id: 'timesheet', icon: 'schedule', label: 'Timesheet & Attendance', roles: ['employee'] },

    { id: 'customer_portal', icon: 'shopping_cart', label: 'My Orders', roles: ['customer'] },
    { id: 'customer_billing', icon: 'receipt_long', label: 'Billing', roles: ['customer'] },

    { id: 'vendor_portal', icon: 'local_shipping', label: 'Purchase Orders', roles: ['vendor'] },
    { id: 'vendor_payments', icon: 'payments', label: 'Payments', roles: ['vendor'] },
  ];

  const navItems = allNavItems.filter(item => item.roles.includes(role));

  const getProfileName = () => {
    if (role === 'employer') return 'Alex Morgan';
    if (role === 'hr_head') return 'Jessica Lee';
    if (role === 'hr_executive') return 'David Smith';
    if (role === 'employee') return 'Sarah Jenkins';
    if (role === 'customer') return 'TechFlow Systems';
    if (role === 'vendor') return 'Global Logistics';
    return 'User';
  };

  const getProfileSubtitle = () => {
    if (role === 'employer') return 'Employer (Admin)';
    if (role === 'hr_head') return 'HR Head';
    if (role === 'hr_executive') return 'HR Executive';
    if (role === 'employee') return 'Engineering Dept';
    if (role === 'customer') return 'Enterprise Client';
    if (role === 'vendor') return 'Tier 1 Supplier';
    return '';
  };

  const getRoleLabel = () => {
    switch (role) {
      case 'employer': return 'Employer (Admin)';
      case 'hr_head': return 'HR Head';
      case 'hr_executive': return 'HR Executive';
      case 'employee': return 'Employee';
      case 'customer': return 'Customer';
      case 'vendor': return 'Vendor';
      default: return 'User';
    }
  };

  return (
    <div className="flex h-screen w-full bg-background text-text-primary font-display overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-border flex flex-col shrink-0">
        <div className="h-16 flex items-center gap-3 px-6 border-b border-border">
          <div className="size-8 rounded bg-primary flex items-center justify-center text-white">
            <span className="material-symbols-outlined">hub</span>
          </div>
          <h2 className="text-lg font-bold tracking-tight text-text-primary">Unified ERP</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1 custom-scrollbar">
          <div className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2 px-3 mt-2">Modules</div>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                currentScreen === item.id 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-text-secondary hover:bg-black/5 hover:text-text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-border">
          <button className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-hover text-white rounded-lg h-10 text-sm font-bold transition-colors mb-4 cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">add</span>
            Create New
          </button>
          <div className="flex items-center gap-3 px-2">
            <div className="size-8 rounded-full bg-cover bg-center ring-2 ring-border" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB34TiV2mFQnwMZej5VnxDeSJ58a8yDv8bZkbRm6qDMMsob_q9Rzfb1L-81ghWICwFF2M8SuUz9YxUUc98LS6oQkzFsdjMlo2D-zvOPOYX5Ce4bJOR1Em69tnSFzYis4dDJc5vCs2UNpeMm2AGLcptvXr9XsCWJR6EYavNdIIldkq96GqQcCJPqBwLK-REO7H-6p4PGb46PXbRrnMau9rSl7R2WYsVLML5Bjc7JvuOKQz-uKbjBUkimHtDkx55hCtpq6BlgsU_20w")' }}></div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-text-primary leading-tight">{getProfileName()}</span>
              <span className="text-xs text-text-secondary">{getProfileSubtitle()}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-background">
        {/* Topbar */}
        <header className="h-16 border-b border-border bg-surface flex items-center justify-between px-6 shrink-0">
          <div className="flex-1 max-w-2xl">
            <div className="relative group flex items-center w-full h-10 rounded-lg bg-black/5 ring-1 ring-black/5 focus-within:ring-primary transition-all">
              <span className="material-symbols-outlined text-text-secondary pl-3">search</span>
              <input 
                type="text" 
                placeholder="Global search across CRM, Inventory, Finance..." 
                className="w-full bg-transparent border-none text-text-primary placeholder-text-secondary px-3 focus:outline-none text-sm"
              />
              <div className="flex gap-1 pr-2">
                <kbd className="px-1.5 py-0.5 rounded bg-white text-text-secondary text-[10px] font-mono border border-border shadow-sm">⌘</kbd>
                <kbd className="px-1.5 py-0.5 rounded bg-white text-text-secondary text-[10px] font-mono border border-border shadow-sm">K</kbd>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 ml-6">
            {/* Region Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsRegionDropdownOpen(!isRegionDropdownOpen)}
                className="flex items-center gap-2 bg-black/5 px-3 py-1.5 rounded-lg text-sm font-medium text-text-primary hover:bg-black/10 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">public</span>
                {region === 'india' ? 'India (INR)' : 'Global (USD)'}
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </button>
              
              {isRegionDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsRegionDropdownOpen(false)}></div>
                  <div className="absolute right-0 top-full mt-1 w-48 bg-surface border border-border rounded-lg shadow-lg z-50 overflow-hidden">
                    <button onClick={() => { setRegion('global'); setIsRegionDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 cursor-pointer flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">language</span> Global (USD)
                    </button>
                    <button onClick={() => { setRegion('india'); setIsRegionDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 cursor-pointer flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">location_on</span> India (INR)
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Role Switcher */}
            <div className="relative">
              <button 
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center gap-2 bg-black/5 px-3 py-1.5 rounded-lg text-sm font-medium text-text-primary hover:bg-black/10 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">person</span>
                {getRoleLabel()}
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </button>
              
              {isRoleDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsRoleDropdownOpen(false)}></div>
                  <div className="absolute right-0 top-full mt-1 w-48 bg-surface border border-border rounded-lg shadow-lg z-50 overflow-hidden">
                    <button onClick={() => { setRole('employer'); setIsRoleDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 cursor-pointer">Employer (Admin)</button>
                    <button onClick={() => { setRole('hr_head'); setIsRoleDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 cursor-pointer">HR Head</button>
                    <button onClick={() => { setRole('hr_executive'); setIsRoleDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 cursor-pointer">HR Executive</button>
                    <button onClick={() => { setRole('employee'); setIsRoleDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 cursor-pointer">Employee</button>
                    <button onClick={() => { setRole('customer'); setIsRoleDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 cursor-pointer">Customer</button>
                    <button onClick={() => { setRole('vendor'); setIsRoleDropdownOpen(false); }} className="w-full text-left px-4 py-2 text-sm hover:bg-black/5 cursor-pointer">Vendor</button>
                  </div>
                </>
              )}
            </div>

            <button className="relative text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 size-2 bg-red-500 rounded-full border border-surface"></span>
            </button>
            <button className="text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <button className="text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
              <span className="material-symbols-outlined">help</span>
            </button>
          </div>
        </header>

        {/* Screen Content */}
        <main className="flex-1 overflow-hidden relative">
          {children}
        </main>
      </div>
    </div>
  );
}
