/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useVitality } from "../context/VitalityContext";

export const HistoryScreen: React.FC = () => {
  const { chatFeed, caloriesConsumed, waterConsumed, stepsCount, sleepHours, recoveryScore } = useVitality();
  const [expandBreakdown, setExpandBreakdown] = useState<boolean>(false);

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Date Header */}
      <div className="flex justify-center">
        <span className="px-4 py-1.5 bg-surface-container-high text-on-surface-variant text-xs font-semibold rounded-full uppercase tracking-widest shadow-sm">
          Today
        </span>
      </div>

      {/* Chat Feed logs */}
      <div className="space-y-8">
        
        {chatFeed.map((chat) => {
          // Render based on message sender type
          if (chat.sender === "you") {
            return (
              <div key={chat.id} className="flex flex-col items-end w-full animate-[fadeInUp_0.3s_ease-out]">
                <div className="flex items-center gap-2 mb-2 mr-2">
                  <span className="text-[10px] text-outline font-medium">{chat.time}</span>
                  <span className="text-xs font-extrabold text-secondary font-headline uppercase tracking-wide">You</span>
                </div>
                <div className="bg-primary-container text-on-primary-container px-5 py-3.5 rounded-t-2xl rounded-bl-2xl flex items-center gap-2 shadow-sm border border-primary/10">
                  <span className="material-symbols-outlined !text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="font-semibold text-sm">{chat.message}</span>
                </div>
              </div>
            );
          }

          if (chat.sender === "summary") {
            return (
              <div key={chat.id} className="flex flex-col items-start w-full animate-[fadeInUp_0.3s_ease-out]">
                <div className="flex items-center gap-2 mb-2 ml-2">
                  <span className="text-xs font-extrabold text-tertiary font-headline uppercase tracking-wide">Daily Summary</span>
                  <span className="text-[10px] text-outline font-medium">{chat.time}</span>
                </div>
                
                <div className="w-full bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md border border-outline-variant/15">
                  {/* Summary Card Header */}
                  <div className="p-6 bg-gradient-to-br from-tertiary to-tertiary-container text-on-tertiary">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h3 className="text-2xl font-black font-headline leading-none">Great Progress!</h3>
                        <p className="text-on-tertiary/90 text-xs font-light mt-1">
                          You reached {recoveryScore}% of your targets today.
                        </p>
                      </div>
                      <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
                    </div>
                  </div>
                  
                  {/* Summary Stats Grid */}
                  <div className="p-6 grid grid-cols-2 gap-4 bg-white/40">
                    <div className="flex flex-col gap-1 border-r border-outline-variant/10 pr-2">
                      <span className="text-[9px] uppercase font-bold text-outline tracking-wider">Nutrition</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-xl font-bold text-on-surface">{caloriesConsumed.toLocaleString()}</span>
                        <span className="text-[10px] text-on-surface-variant font-light">kcal</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 pl-2">
                      <span className="text-[9px] uppercase font-bold text-outline tracking-wider">Hydration</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-xl font-bold text-on-surface">{waterConsumed}/8</span>
                        <span className="text-[10px] text-on-surface-variant font-light">glasses</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 pt-4 border-t border-r border-outline-variant/10 pr-2">
                      <span className="text-[9px] uppercase font-bold text-outline tracking-wider">Activity</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-xl font-bold text-on-surface">{stepsCount.toLocaleString()}</span>
                        <span className="text-[10px] text-on-surface-variant font-light">steps</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 pt-4 border-t border-outline-variant/10 pl-2">
                      <span className="text-[9px] uppercase font-bold text-outline tracking-wider">Sleep</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-xl font-bold text-on-surface">{sleepHours}h</span>
                        <span className="text-[10px] text-on-surface-variant font-light">rested</span>
                      </div>
                    </div>
                  </div>

                  {/* Expandable full breakdown */}
                  {expandBreakdown && (
                    <div className="px-6 pb-6 pt-4 border-t border-outline-variant/10 bg-surface-container-low/30 space-y-4 animate-[slideDown_0.3s_ease-out]">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Hourly Metrics Breakdown</h4>
                      <div className="space-y-2 font-mono text-xs text-on-surface-variant">
                        <div className="flex justify-between py-1 border-b border-outline-variant/10">
                          <span>08:30 AM - Logged Breakfast</span>
                          <span className="font-bold text-primary">Passed</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-outline-variant/10">
                          <span>09:12 AM - Water Target</span>
                          <span className="font-bold text-primary">500ml Logged</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-outline-variant/10">
                          <span>01:15 PM - Logged Lunch</span>
                          <span className="font-bold text-primary">Completed</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span>08:00 PM - Steps Synchronized</span>
                          <span className="font-bold text-primary">Success</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Expand button */}
                  <div className="px-6 py-4 bg-surface-container-low flex justify-center border-t border-outline-variant/10">
                    <button 
                      onClick={() => setExpandBreakdown(!expandBreakdown)}
                      className="text-primary font-bold text-xs hover:underline uppercase tracking-wide flex items-center gap-1"
                    >
                      <span>{expandBreakdown ? "Hide Details" : "View Full Breakdown"}</span>
                      <span className="material-symbols-outlined !text-sm">
                        {expandBreakdown ? "expand_less" : "expand_more"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          // Vitality chat messages
          return (
            <div key={chat.id} className="flex flex-col items-start max-w-[85%] animate-[fadeInUp_0.3s_ease-out]">
              <div className="flex items-center gap-2 mb-2 ml-2">
                <span className="text-xs font-extrabold text-primary font-headline uppercase tracking-wide">Vitality</span>
                <span className="text-[10px] text-outline font-medium">{chat.time}</span>
              </div>
              
              <div className={`bg-surface-container-lowest p-5 rounded-t-2xl rounded-br-2xl shadow-sm border-l-4 ${chat.time === "10:00 PM" ? "border-secondary opacity-75" : "border-primary"}`}>
                <p className="text-on-surface text-base font-medium leading-relaxed">{chat.message}</p>
                {chat.subtext && (
                  <p className={`mt-2 text-xs font-light leading-relaxed text-on-surface-variant ${chat.message.includes("Rest") ? "italic" : ""}`}>
                    {chat.subtext.startsWith('"') ? chat.subtext : (
                      <>
                        {chat.subtext.split("Action: ").map((part, i) => {
                          if (i === 0 && chat.subtext?.includes("Action: ")) return null;
                          return (
                            <span key={i}>
                              {chat.subtext?.includes("Action: ") && <span className="font-bold text-primary">Action: </span>}
                              {part}
                            </span>
                          );
                        })}
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>
          );
        })}

      </div>

      {/* Yesterday Divider */}
      <div className="flex justify-center py-4">
        <span className="px-4 py-1.5 bg-surface-container-high text-on-surface-variant text-xs font-semibold rounded-full uppercase tracking-widest shadow-sm">
          Yesterday
        </span>
      </div>

      {/* Yesterday Historical Nudges */}
      <div className="flex flex-col items-start max-w-[85%] opacity-60">
        <div className="flex items-center gap-2 mb-2 ml-2">
          <span className="text-xs font-extrabold text-primary font-headline uppercase tracking-wide">Vitality</span>
          <span className="text-[10px] text-outline font-medium">10:00 PM</span>
        </div>
        <div className="bg-surface-container-lowest p-5 rounded-t-2xl rounded-br-2xl shadow-sm border-l-4 border-secondary">
          <p className="text-on-surface text-base font-medium leading-relaxed">Rest is essential. 🌙</p>
          <p className="text-on-surface-variant text-xs font-light leading-relaxed mt-2">
            Ready to wind down? Logging your sleep quality helps us optimize your tomorrow morning routine logs.
          </p>
        </div>
      </div>
    </div>
  );
};
