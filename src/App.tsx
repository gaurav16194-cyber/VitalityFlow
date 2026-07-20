/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { VitalityProvider, useVitality } from "./context/VitalityContext";
import { Header } from "./components/Header";
import { BottomNav } from "./components/BottomNav";
import { GuidedBreathingModal } from "./components/GuidedBreathingModal";

// Screens
import { DashboardScreen } from "./screens/DashboardScreen";
import { NourishScreen } from "./screens/NourishScreen";
import { TasksScreen } from "./screens/TasksScreen";
import { HistoryScreen } from "./screens/HistoryScreen";
import { ConnectScreen } from "./screens/ConnectScreen";
import { StoreScreen } from "./screens/StoreScreen";
import { ProfileScreen } from "./screens/ProfileScreen";

const MainLayout: React.FC = () => {
  const { activeTab, successFeedback, setSuccessFeedback } = useVitality();
  const [breathingOpen, setBreathingOpen] = useState<boolean>(false);

  // Renders the correct screen based on active bottom-nav selection
  const renderScreen = () => {
    switch (activeTab) {
      case "daily":
        return <DashboardScreen onOpenBreathing={() => setBreathingOpen(true)} />;
      case "nourish":
        return <NourishScreen />;
      case "tasks":
        return <TasksScreen onOpenBreathing={() => setBreathingOpen(true)} />;
      case "history":
        return <HistoryScreen />;
      case "connect":
        return <ConnectScreen />;
      case "store":
        return <StoreScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <DashboardScreen onOpenBreathing={() => setBreathingOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col justify-between select-none transition-colors duration-300">
      
      {/* Dynamic Toast Success banner overlay */}
      {successFeedback && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-900 text-white px-6 py-3.5 rounded-full shadow-lg flex items-center gap-3 border border-emerald-800 animate-[fadeInDown_0.3s_ease-out] text-sm font-bold">
          <span className="material-symbols-outlined text-emerald-400 !text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
          <span>{successFeedback}</span>
          <button 
            onClick={() => setSuccessFeedback(null)} 
            className="material-symbols-outlined !text-sm text-emerald-300 hover:text-white ml-2"
          >
            close
          </button>
        </div>
      )}

      {/* Main Sticky AppBar header */}
      <Header onOpenBreathing={() => setBreathingOpen(true)} />

      {/* Dynamic Screen Stage rendering */}
      <main className="flex-1 pb-32 pt-6 px-6 max-w-lg mx-auto w-full">
        {renderScreen()}
      </main>

      {/* Floating Sticky Bottom Bar tab-nav */}
      <BottomNav />

      {/* Guided Breathwork Box Breathing Overlay Modal */}
      <GuidedBreathingModal 
        isOpen={breathingOpen} 
        onClose={() => setBreathingOpen(false)} 
      />
    </div>
  );
};

export default function App() {
  return (
    <VitalityProvider>
      <MainLayout />
    </VitalityProvider>
  );
}
export {};
