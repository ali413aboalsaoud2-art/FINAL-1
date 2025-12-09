import React, { useState } from 'react';
import { TabType } from './types';
import Calculator from './components/Calculator';
import Procedures from './components/Procedures';
import Maintenance from './components/Maintenance';
import AskAI from './components/AskAI';
import { Beaker, BookOpen, Wrench, MessageSquare, FlaskConical } from 'lucide-react';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabType>(TabType.CALCULATOR);

  const renderContent = () => {
    switch (currentTab) {
      case TabType.CALCULATOR:
        return <Calculator />;
      case TabType.PROCEDURES:
        return <Procedures />;
      case TabType.MAINTENANCE:
        return <Maintenance />;
      case TabType.ASK_AI:
        return <AskAI />;
      default:
        return <Calculator />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-tr from-blue-600 to-cyan-500 p-2 rounded-lg text-white">
                <FlaskConical size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-cyan-600">
                  DistillMaster Pro
                </h1>
                <p className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">Engineering & Lab Suite</p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                { type: TabType.CALCULATOR, label: 'Calculator', icon: Beaker },
                { type: TabType.PROCEDURES, label: 'Procedures', icon: BookOpen },
                { type: TabType.MAINTENANCE, label: 'Maintenance', icon: Wrench },
                { type: TabType.ASK_AI, label: 'Expert AI', icon: MessageSquare },
              ].map((item) => (
                <button
                  key={item.type}
                  onClick={() => setCurrentTab(item.type)}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                    currentTab === item.type
                      ? 'border-blue-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}
                >
                  <item.icon size={16} className="mr-2" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-3 z-50">
        {[
          { type: TabType.CALCULATOR, label: 'Calc', icon: Beaker },
          { type: TabType.PROCEDURES, label: 'Guides', icon: BookOpen },
          { type: TabType.MAINTENANCE, label: 'Maint', icon: Wrench },
          { type: TabType.ASK_AI, label: 'AI', icon: MessageSquare },
        ].map((item) => (
          <button
            key={item.type}
            onClick={() => setCurrentTab(item.type)}
            className={`flex flex-col items-center p-2 rounded-lg ${
              currentTab === item.type ? 'text-blue-600 bg-blue-50' : 'text-gray-400'
            }`}
          >
            <item.icon size={20} />
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
