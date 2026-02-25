/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Sidebar, Tab } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Sales } from './components/Sales';
import { CRM } from './components/CRM';
import { Inventory } from './components/Inventory';
import { Invoicing } from './components/Invoicing';
import { Purchasing } from './components/Purchasing';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && <Dashboard />}
              {activeTab === 'sales' && <Sales />}
              {activeTab === 'crm' && <CRM />}
              {activeTab === 'inventory' && <Inventory />}
              {activeTab === 'invoicing' && <Invoicing />}
              {activeTab === 'purchasing' && <Purchasing />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

