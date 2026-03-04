import React, { useState, useEffect } from 'react';
import LeadManagement from './crm/LeadManagement';
import SalesExecution from './crm/SalesExecution';
import MarketingAutomation from './crm/MarketingAutomation';
import FieldForceAutomation from './crm/FieldForceAutomation';
import PartnerPortals from './crm/PartnerPortals';
import PredictiveConversationalAI from './crm/PredictiveConversationalAI';
import CustomAnalytics from './crm/CustomAnalytics';
import Integrations from './crm/Integrations';
import CustomerService from './crm/CustomerService';
import BillingQuotes from './crm/BillingQuotes';
import ContactAccountManagement from './crm/ContactAccountManagement';

export default function CRMPipeline() {
  const [activeTab, setActiveTab] = useState('Lead Management');

  const tabs = [
    { name: 'Lead Management', icon: 'person_add' },
    { name: 'Sales Execution', icon: 'view_kanban' },
    { name: 'Marketing Automation', icon: 'campaign' },
    { name: 'Accounts & Contacts', icon: 'contact_page' },
    { name: 'Customer Service', icon: 'support_agent' },
    { name: 'Billing & Quotes', icon: 'receipt_long' },
    { name: 'Field Force', icon: 'location_on' },
    { name: 'Partner Portals', icon: 'handshake' },
    { name: 'Predictive & Conv AI', icon: 'smart_toy' },
    { name: 'Custom Analytics', icon: 'query_stats' },
    { name: 'Integrations', icon: 'extension' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Lead Management':
        return <LeadManagement />;
      case 'Sales Execution':
        return <SalesExecution />;
      case 'Marketing Automation':
        return <MarketingAutomation />;
      case 'Accounts & Contacts':
        return <ContactAccountManagement />;
      case 'Customer Service':
        return <CustomerService />;
      case 'Billing & Quotes':
        return <BillingQuotes />;
      case 'Field Force':
        return <FieldForceAutomation />;
      case 'Partner Portals':
        return <PartnerPortals />;
      case 'Predictive & Conv AI':
        return <PredictiveConversationalAI />;
      case 'Custom Analytics':
        return <CustomAnalytics />;
      case 'Integrations':
        return <Integrations />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto custom-scrollbar">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-6 py-6 px-4 md:px-10">
        <div className="flex flex-col gap-2 mb-2">
          <h1 className="text-text-primary text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">CRM & Revenue Operations</h1>
          <p className="text-text-secondary text-base font-normal">AI-driven pipeline prediction, autonomous marketing, and smart resolution.</p>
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
