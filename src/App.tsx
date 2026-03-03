/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import UnifiedLayout from './components/UnifiedLayout';
import CRMPipeline from './screens/CRMPipeline';
import HRManagement from './screens/HRManagement';
import RBAC from './screens/RBAC';
import Dashboard from './screens/Dashboard';
import Finance from './screens/Finance';
import Inventory from './screens/Inventory';
import Automations from './screens/Automations';
import Timesheet from './screens/Timesheet';
import CustomerPortal from './screens/CustomerPortal';
import VendorPortal from './screens/VendorPortal';
import EmployeePortal from './screens/EmployeePortal';
import AIAgents from './screens/AIAgents';
import { RegionProvider } from './context/RegionContext';

export type Role = 'employer' | 'hr_head' | 'hr_executive' | 'employee' | 'customer' | 'vendor';

export default function App() {
  const [role, setRole] = useState<Role>('employer');
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const handleRoleChange = (newRole: string) => {
    const typedRole = newRole as Role;
    setRole(typedRole);
    if (typedRole === 'employer') setCurrentScreen('dashboard');
    if (typedRole === 'hr_head') setCurrentScreen('hr');
    if (typedRole === 'hr_executive') setCurrentScreen('hr');
    if (typedRole === 'employee') setCurrentScreen('employee_portal');
    if (typedRole === 'customer') setCurrentScreen('customer_portal');
    if (typedRole === 'vendor') setCurrentScreen('vendor_portal');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'crm':
        return <CRMPipeline />;
      case 'hr':
        return <HRManagement role={role} />;
      case 'rbac':
        return <RBAC />;
      case 'finance':
        return <Finance />;
      case 'inventory':
        return <Inventory />;
      case 'automations':
        return <Automations />;
      case 'ai_agents':
        return <AIAgents />;
      case 'timesheet':
        return <Timesheet />;
      case 'employee_portal':
        return <EmployeePortal />;
      case 'customer_portal':
        return <CustomerPortal />;
      case 'vendor_portal':
        return <VendorPortal />;
      default:
        if (role === 'employer') return <Dashboard />;
        if (role === 'hr_head') return <HRManagement role={role} />;
        if (role === 'hr_executive') return <HRManagement role={role} />;
        if (role === 'employee') return <EmployeePortal />;
        if (role === 'customer') return <CustomerPortal />;
        if (role === 'vendor') return <VendorPortal />;
        return <Dashboard />;
    }
  };

  return (
    <RegionProvider>
      <UnifiedLayout 
        currentScreen={currentScreen} 
        setCurrentScreen={setCurrentScreen}
        role={role}
        setRole={handleRoleChange}
      >
        {renderScreen()}
      </UnifiedLayout>
    </RegionProvider>
  );
}
