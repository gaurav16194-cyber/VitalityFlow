/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Tab } from "../types";
import { useVitality } from "../context/VitalityContext";

interface TabItem {
  id: Tab;
  label: string;
  icon: string;
}

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useVitality();

  const tabs: TabItem[] = [
    { id: "daily", label: "Daily", icon: "dashboard" },
    { id: "nourish", label: "Nourish", icon: "restaurant" },
    { id: "tasks", label: "Tasks", icon: "checklist" },
    { id: "history", label: "History", icon: "history" },
    { id: "connect", label: "Connect", icon: "link" },
    { id: "store", label: "Store", icon: "payments" },
    { id: "profile", label: "Profile", icon: "person" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 bg-surface/80 backdrop-blur-2xl rounded-t-[2.5rem] shadow-[0_-8px_32px_rgba(0,0,0,0.06)] border-t border-outline-variant/10">
      <div className="flex justify-around items-center px-2 py-4 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-2.5 rounded-full transition-all duration-300 ease-spring active:scale-90 ${
                isActive
                  ? "bg-primary/20 text-primary scale-95 font-semibold"
                  : "text-outline hover:text-primary"
              }`}
            >
              <span 
                className="material-symbols-outlined transition-all !text-xl"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {tab.icon}
              </span>
              <span className="font-['Lexend'] text-[9px] mt-0.5 leading-none">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
