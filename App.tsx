
import React, { useState, useEffect } from 'react';
import { RegisterType } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CaseRecordView from './components/registers/CaseRecordView';
import CaseKeyView from './components/registers/CaseKeyView';
import GiftedView from './components/registers/GiftedView';
import LateAchieversView from './components/registers/LateAchieversView';
import AbsenteesView from './components/registers/AbsenteesView';
import HealthView from './components/registers/HealthView';
import ParentLossView from './components/registers/ParentLossView';
import CounselingView from './components/registers/CounselingView';
import AnnualPlanView from './components/registers/AnnualPlanView';
import DailyPlanView from './components/registers/DailyPlanView';
import DailyActivityView from './components/registers/DailyActivityView';
import ReportsView from './components/registers/ReportsView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<RegisterType | 'dashboard'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Persistence logic (Offline functionality)
  // Each component will handle its own localStorage sync or we could centralize it.
  // For simplicity and robustness in this scale, each view manages its own state synced with localStorage.

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={(tab) => setActiveTab(tab)} />;
      case RegisterType.CASE_RECORD:
        return <CaseRecordView />;
      case RegisterType.CASE_KEY:
        return <CaseKeyView />;
      case RegisterType.GIFTED:
        return <GiftedView />;
      case RegisterType.LATE_ACHIEVERS:
        return <LateAchieversView />;
      case RegisterType.ABSENTEES:
        return <AbsenteesView />;
      case RegisterType.HEALTH:
        return <HealthView />;
      case RegisterType.PARENT_LOSS:
        return <ParentLossView />;
      case RegisterType.COUNSELING_SESSION:
        return <CounselingView />;
      case RegisterType.ANNUAL_PLAN:
        return <AnnualPlanView />;
      case RegisterType.DAILY_PLAN:
        return <DailyPlanView />;
      case RegisterType.DAILY_ACTIVITY:
        return <DailyActivityView />;
      case RegisterType.REPORTS:
        return <ReportsView />;
      default:
        return <Dashboard onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 overflow-hidden" dir="rtl">
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <Header setIsSidebarOpen={setIsSidebarOpen} activeTab={activeTab} />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>

        {/* Footer Attribution */}
        <footer className="bg-white border-t border-gray-200 py-3 px-6 text-center text-sm text-gray-500">
          إعداد المرشد التربوي الاستاذ محمد شمهود غريب الغراوي &copy; {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
};

export default App;
