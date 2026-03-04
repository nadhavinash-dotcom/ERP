import React, { useState, useEffect } from 'react';
import CoreHR from './hr/CoreHR';
import WorkforcePlanning from './hr/WorkforcePlanning';
import JobRequisitions from './hr/JobRequisitions';
import CandidatePipeline from './hr/CandidatePipeline';
import Interviews from './hr/Interviews';
import OfferOnboarding from './hr/OfferOnboarding';
import PerformanceAnalytics from './hr/PerformanceAnalytics';
import LearningAndDevelopment from './hr/LearningAndDevelopment';
import Payroll from './hr/Payroll';
import TimeAndAttendance from './hr/TimeAndAttendance';
import LeaveManagement from './hr/LeaveManagement';
import ExitManagement from './hr/ExitManagement';
import BenefitsAdministration from './hr/BenefitsAdministration';

interface HRManagementProps {
  role: string;
}

export default function HRManagement({ role }: HRManagementProps) {
  const [activeTab, setActiveTab] = useState('Core HR');

  const allTabs = [
    { name: 'Core HR', icon: 'badge' },
    { name: 'Workforce Planning', icon: 'bar_chart' },
    { name: 'Job Postings', icon: 'post_add' },
    { name: 'Candidate Pipeline', icon: 'groups' },
    { name: 'Interviews', icon: 'record_voice_over' },
    { name: 'Offer & Onboarding', icon: 'handshake' },
    { name: 'Time & Attendance', icon: 'schedule' },
    { name: 'Leave Management', icon: 'event_note' },
    { name: 'Payroll', icon: 'account_balance_wallet' },
    { name: 'Benefits Admin', icon: 'health_and_safety' },
    { name: 'Performance Analytics', icon: 'trending_up' },
    { name: 'Learning & Dev', icon: 'school' },
    { name: 'Exit Management', icon: 'logout' },
  ];

  const tabs = allTabs.filter(tab => {
    if (role === 'employer') return true;
    if (role === 'hr_head') {
      return ['Core HR', 'Workforce Planning', 'Performance Analytics', 'Payroll', 'Benefits Admin', 'Learning & Dev', 'Exit Management'].includes(tab.name);
    }
    if (role === 'hr_executive') {
      return ['Job Postings', 'Candidate Pipeline', 'Interviews', 'Offer & Onboarding', 'Time & Attendance', 'Leave Management', 'Benefits Admin'].includes(tab.name);
    }
    return false;
  });

  useEffect(() => {
    if (tabs.length > 0 && !tabs.find(t => t.name === activeTab)) {
      setActiveTab(tabs[0].name);
    }
  }, [role, tabs, activeTab]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Core HR':
        return <CoreHR />;
      case 'Workforce Planning':
        return <WorkforcePlanning />;
      case 'Job Postings':
        return <JobRequisitions />;
      case 'Candidate Pipeline':
        return <CandidatePipeline />;
      case 'Interviews':
        return <Interviews />;
      case 'Offer & Onboarding':
        return <OfferOnboarding />;
      case 'Time & Attendance':
        return <TimeAndAttendance />;
      case 'Leave Management':
        return <LeaveManagement />;
      case 'Payroll':
        return <Payroll />;
      case 'Benefits Admin':
        return <BenefitsAdministration />;
      case 'Performance Analytics':
        return <PerformanceAnalytics />;
      case 'Learning & Dev':
        return <LearningAndDevelopment />;
      case 'Exit Management':
        return <ExitManagement />;
      default:
        return null;
    }
  };

  if (tabs.length === 0) {
    return <div className="p-8 text-center text-text-secondary">You do not have access to this module.</div>;
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex flex-col gap-2 mb-2">
          <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">HR & Talent Management</h1>
          <p className="text-text-secondary text-base font-normal">AI-driven labor analytics, sourcing, and performance management.</p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b-2 border-border overflow-x-auto custom-scrollbar pb-[-2px] shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 pb-3 px-1 whitespace-nowrap transition-colors cursor-pointer border-b-2 -mb-[2px] ${
                activeTab === tab.name
                  ? 'border-primary text-primary font-bold'
                  : 'border-transparent text-text-secondary hover:text-text-primary font-medium'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
              <span className="text-sm">{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col mt-2">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}
