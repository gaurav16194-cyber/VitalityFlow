/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useVitality } from "../context/VitalityContext";

interface TasksScreenProps {
  onOpenBreathing: () => void;
}

export const TasksScreen: React.FC<TasksScreenProps> = ({ onOpenBreathing }) => {
  const {
    waterConsumed,
    incrementWater,
    stepsCount,
    syncSteps,
    successFeedback,
    waterGoal,
    stepGoal,
  } = useVitality();

  const [activeFilter, setActiveFilter] = useState<"Todo" | "In-Progress" | "History">("Todo");

  return (
    <div className="space-y-10 animate-[fadeIn_0.5s_ease-out]">
      {/* Header and Filter */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-l-4 border-primary pl-6 py-2">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold font-headline text-on-surface">Daily Habits</h2>
          <p className="text-on-surface-variant font-light text-sm">Complete tasks to grow your wellness bank.</p>
        </div>
        <div className="flex gap-1.5 bg-surface-container-low p-1.5 rounded-full self-start md:self-auto shadow-sm">
          {(["Todo", "In-Progress", "History"] as const).map((filter) => {
            const isSel = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  isSel
                    ? "bg-primary text-on-primary shadow-sm scale-95"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Habits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Habit Card: Hydration (Visible in Todo / In-Progress) */}
        {activeFilter !== "History" && (
          <div className="group relative bg-surface-container-lowest rounded-2xl p-6 transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.04)] border border-outline-variant/10 border-b-4 hover:border-secondary flex flex-col justify-between min-h-[260px]">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-secondary-container/10 text-secondary rounded-2xl">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>water_drop</span>
                </div>
                <div className="flex items-center gap-1 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold">
                  <span className="material-symbols-outlined !text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span>+50 Gems</span>
                </div>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2 text-on-surface tracking-tight">Drink {waterGoal} glasses of water</h3>
              <p className="text-xs text-on-surface-variant font-light leading-relaxed mb-6">
                Essential for cellular hydration, metabolic function, and mental acuity.
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center shadow-inner">
                  {waterConsumed}/{waterGoal}
                </div>
                <span className="text-xs text-secondary font-semibold">Glasses Logged</span>
              </div>
              <button
                onClick={incrementWater}
                className="bg-secondary text-white w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:bg-secondary-container active:scale-90 shadow-md"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </div>
        )}

        {/* Habit Card: Sleep - Featured (Visible in Todo / In-Progress) */}
        {activeFilter === "In-Progress" && (
          <div className="md:col-span-2 group relative bg-surface-container-low rounded-2xl p-6 flex flex-col md:flex-row gap-8 transition-all hover:bg-surface-container border border-outline-variant/10 border-b-4 hover:border-primary">
            <div className="md:w-1/2 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-primary-container/10 text-primary rounded-2xl">
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
                  </div>
                  <div className="flex items-center gap-1 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold">
                    <span className="material-symbols-outlined !text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span>+150 Gems</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold font-headline mb-3 text-on-surface tracking-tight">Sleep by 10 PM</h3>
                <p className="text-on-surface-variant text-xs font-light leading-relaxed mb-6">
                  Restoring your circadian rhythm improves cellular recovery, cognitive processing, and immune defense.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-primary uppercase tracking-wider">Status: </span>
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] rounded-full uppercase font-black">
                  In-Progress
                </span>
              </div>
            </div>

            <div className="md:w-1/2 rounded-2xl overflow-hidden relative min-h-[160px] shadow-inner">
              <img 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWNYGPo-WFbitRJuSDWtf7CvzXrHL1B78446fCXrhuGVvvKMXf2_HgElabQ2gZleZsPLY_gr0KfQa14HsBSrCXHERJz-AFdvtoiN8srz0sg5VtNyF8u8nUCiMFg57s_Dgw21_8imqquaHB0egtsyqdh-c3uSrYSmf8MNJBpE4ApmVswUD4vHwBO4QvXDCOE61QnYCr56oDmVzAWJOClIs2pDEncIaZZEWO95bOOaIAArU-AzVN0mtSr-AgZZqSOCp-Dw2-SVnra-Ak" 
                alt="Bedroom"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
          </div>
        )}

        {/* Habit Card: Steps (Visible in Todo / In-Progress) */}
        {activeFilter !== "History" && (
          <div className="group relative bg-surface-container-lowest rounded-2xl p-6 transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.04)] border border-outline-variant/10 border-b-4 hover:border-tertiary flex flex-col justify-between min-h-[260px]">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-tertiary-container/10 text-tertiary rounded-2xl">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>directions_run</span>
                </div>
                <div className="flex items-center gap-1 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold">
                  <span className="material-symbols-outlined !text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span>+100 Gems</span>
                </div>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2 text-on-surface tracking-tight">{(stepGoal / 1000).toFixed(0)}k Steps Goal</h3>
              <p className="text-xs text-on-surface-variant font-light leading-relaxed mb-4">
                Boosts metabolic efficiency, cardiovascular integrity, and releases stress-reducing endorphins.
              </p>
              
              {/* Progress Bar */}
              <div className="w-full bg-surface-container-high h-2.5 rounded-full mb-3 overflow-hidden shadow-inner">
                <div 
                  className="bg-tertiary h-full rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${(stepsCount / stepGoal) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-tertiary font-headline">
                {stepsCount.toLocaleString()} / {stepGoal.toLocaleString()}
              </span>
              <button 
                onClick={syncSteps}
                className="text-tertiary border-2 border-tertiary/20 hover:bg-tertiary hover:text-white px-5 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 shadow-sm"
              >
                Sync
              </button>
            </div>
          </div>
        )}

        {/* Habit Card: Log Breakfast - Completed (Visible in History) */}
        {activeFilter === "History" && (
          <div className="group relative bg-surface-variant/40 rounded-2xl p-6 border border-outline-variant/20 opacity-85 shadow-sm flex flex-col justify-between min-h-[260px]">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-outline-variant/30 text-on-surface-variant rounded-2xl">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
                </div>
                <div className="flex items-center gap-1 bg-primary text-on-primary px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                  <span className="material-symbols-outlined !text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span>Claimed</span>
                </div>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2 line-through opacity-55 text-on-surface tracking-tight">Log Breakfast</h3>
              <p className="text-xs text-on-surface-variant font-light leading-relaxed">
                Tracking morning nutrition patterns establishes dietary awareness and prevents blood-sugar drops.
              </p>
            </div>
            <div className="text-xs font-medium italic text-on-surface-variant/60 pt-4 border-t border-outline-variant/10">
              Completed 2 hours ago
            </div>
          </div>
        )}

        {/* Habit Card: Mindful Breathing (Visible in Todo / In-Progress) */}
        {activeFilter !== "History" && (
          <div className="group relative bg-surface-container-lowest rounded-2xl p-6 transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.04)] border border-outline-variant/10 border-b-4 hover:border-primary-fixed flex flex-col justify-between min-h-[260px]">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-primary-container/10 text-primary rounded-2xl">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>self_improvement</span>
                </div>
                <div className="flex items-center gap-1 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-bold">
                  <span className="material-symbols-outlined !text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span>+80 Gems</span>
                </div>
              </div>
              <h3 className="text-xl font-bold font-headline mb-2 text-on-surface tracking-tight">5 Min Breathing</h3>
              <p className="text-xs text-on-surface-variant font-light leading-relaxed mb-6">
                Reduces immediate psychological stress, balances neurological pathways, and calms tension.
              </p>
            </div>

            <button
              onClick={onOpenBreathing}
              className="w-full bg-secondary-container/15 hover:bg-secondary-container/25 text-secondary py-3.5 rounded-full font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 active:scale-95 transition-all shadow-sm"
            >
              <span className="material-symbols-outlined !text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
              <span>Start Session</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
