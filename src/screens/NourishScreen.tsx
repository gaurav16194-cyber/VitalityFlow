/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useVitality } from "../context/VitalityContext";
import { MealLog, SleepLog } from "../types";

export const NourishScreen: React.FC = () => {
  const {
    logMeal,
    logSleep,
    mealLogs,
    sleepHours,
    successFeedback,
    sleepGoal,
  } = useVitality();

  const [mealInput, setMealInput] = useState<string>("");
  const [selectedMealType, setSelectedMealType] = useState<MealLog["mealType"]>("Breakfast");
  
  const [sleepInputHours, setSleepInputHours] = useState<number>(7);
  const [selectedSleepQuality, setSelectedSleepQuality] = useState<SleepLog["quality"]>("satisfied");

  // Calorie dictionary for quick lookups
  const foodCalories: Record<string, number> = {
    "avocado toast": 320,
    "greek yogurt": 180,
    "coffee": 45,
    "banana": 105,
    "grilled chicken salad": 420,
    "grilled salmon bowl": 450,
    "protein shake": 280,
    "mixed nuts": 160,
    "oatmeal": 220,
    "apple with peanut butter": 250,
  };

  const handleLogMealSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!mealInput.trim()) return;

    const trimmed = mealInput.toLowerCase().trim();
    // Lookup calories or default to 300 kcal
    let calories = 300;
    for (const key of Object.keys(foodCalories)) {
      if (trimmed.includes(key)) {
        calories = foodCalories[key];
        break;
      }
    }

    logMeal(selectedMealType, mealInput, calories);
    setMealInput("");
  };

  const handleQuickAdd = (foodName: string) => {
    const calories = foodCalories[foodName.toLowerCase()] || 200;
    logMeal("Snacks", foodName, calories);
  };

  const handleSaveSleep = () => {
    logSleep(sleepInputHours, selectedSleepQuality);
  };

  return (
    <div className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      {/* Welcome Hero (Asymmetric) */}
      <section className="flex flex-col md:flex-row gap-8 items-end">
        <div className="flex-1 space-y-2">
          <h1 className="text-5xl md:text-6xl font-extrabold font-headline text-on-surface leading-tight tracking-tight">
            Nourish <br /> <span className="text-primary italic">&amp;</span> Restore.
          </h1>
          <p className="text-on-surface-variant max-w-xs font-light text-base leading-relaxed">
            Your daily record of vitality. Balance your energy through conscious eating and restorative rest.
          </p>
        </div>
        <div className="w-full md:w-64 h-48 rounded-2xl overflow-hidden relative group cursor-pointer shadow-md">
          <img 
            alt="Healthy Meal" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNGFLsO14BpZma-5lWPq7dpKghmnHJGPuIKRW1ghKYyl28EcHkI3bgKCI61y8148uvqWVYKTdL5OYnWrfSMXPUkPnXhP-M9YbNzLy7od81pmkji2UbKimX3cNvtEog5QUzhf-elxXDEpF1z-xO6gNnZAuzt3Qvfn36yM0r0HUm6bf9yz-bUDh-vus0qMmyJxQAgGqBsF_6-_Bjh8FUU0o_aQCGVozgM_2XD9w0H_wdJjCQrkhEQveQ25kaoXPBVLzUpC36WNC0UQHj" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute bottom-4 left-4 text-white">
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">DAILY GOAL</span>
            <p className="text-xl font-bold font-headline">85% Vitality</p>
          </div>
        </div>
      </section>

      {/* Bento Grid Logging Panels */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Food Logger Section */}
        <div className="md:col-span-7 bg-surface-container-low rounded-[2rem] p-8 space-y-8 border border-outline-variant/10 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-headline text-primary">Food Log</h2>
            <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {(["Breakfast", "Lunch", "Dinner", "Snacks"] as const).map((type) => {
              const isSel = selectedMealType === type;
              // Map custom icons to types
              const iconMap = {
                Breakfast: "breakfast_dining",
                Lunch: "lunch_dining",
                Dinner: "dinner_dining",
                Snacks: "cookie",
              };
              return (
                <button
                  key={type}
                  onClick={() => setSelectedMealType(type)}
                  className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all ${
                    isSel
                      ? "bg-primary text-on-primary border-primary shadow-sm"
                      : "bg-surface-container-lowest hover:bg-primary-fixed-dim/20 border-outline-variant/15 text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl">{iconMap[type]}</span>
                  <span className="text-xs font-semibold">{type}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleLogMealSubmit} className="space-y-4">
            <div className="relative">
              <input
                value={mealInput}
                onChange={(e) => setMealInput(e.target.value)}
                className="w-full bg-surface-container-lowest text-on-surface border border-outline-variant/20 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/40 text-sm"
                placeholder={`What did you eat for ${selectedMealType}?`}
                type="text"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-primary text-on-primary rounded-full px-5 text-xs font-bold flex items-center gap-1 hover:bg-primary-container transition-colors active:scale-95 duration-200"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>Log</span>
              </button>
            </div>

            <div className="flex gap-2 flex-wrap pt-1">
              <span 
                onClick={() => handleQuickAdd("Avocado Toast")}
                className="px-4 py-1.5 bg-secondary-fixed-dim/20 text-on-secondary-fixed hover:bg-secondary-fixed-dim/40 rounded-full text-xs font-medium cursor-pointer transition-colors"
              >
                + Avocado Toast
              </span>
              <span 
                onClick={() => handleQuickAdd("Greek Yogurt")}
                className="px-4 py-1.5 bg-secondary-fixed-dim/20 text-on-secondary-fixed hover:bg-secondary-fixed-dim/40 rounded-full text-xs font-medium cursor-pointer transition-colors"
              >
                + Greek Yogurt
              </span>
              <span 
                onClick={() => handleQuickAdd("Coffee")}
                className="px-4 py-1.5 bg-secondary-fixed-dim/20 text-on-secondary-fixed hover:bg-secondary-fixed-dim/40 rounded-full text-xs font-medium cursor-pointer transition-colors"
              >
                + Coffee
              </span>
            </div>
          </form>
        </div>

        {/* Sleep Logger Section */}
        <div className="md:col-span-5 bg-secondary-fixed-dim/45 rounded-[2rem] p-8 flex flex-col justify-between border border-outline-variant/10 shadow-sm">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold font-headline text-secondary">Sleep Log</h2>
              <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/70 ml-1">Sleep Duration</label>
                <div className="flex items-end gap-2">
                  <input
                    value={sleepInputHours}
                    onChange={(e) => setSleepInputHours(Math.max(1, Math.min(24, parseInt(e.target.value, 10) || 0)))}
                    className="bg-transparent border-b-2 border-secondary/20 text-4xl font-black text-secondary w-16 focus:outline-none focus:border-secondary transition-colors"
                    type="number"
                  />
                  <span className="text-base font-bold text-secondary/60 pb-1">hours</span>
                </div>
                <input 
                  type="range" 
                  min="3" 
                  max="14" 
                  step="0.5"
                  value={sleepInputHours}
                  onChange={(e) => setSleepInputHours(parseFloat(e.target.value))}
                  className="w-full accent-secondary mt-2"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-secondary/70 ml-1">Sleep Quality</label>
                <div className="flex justify-between bg-white/40 backdrop-blur-md rounded-full p-1 border border-white/25">
                  {(["dissatisfied", "neutral", "satisfied", "very_satisfied"] as const).map((q) => {
                    const isSel = selectedSleepQuality === q;
                    const emojiMap = {
                      dissatisfied: "sentiment_dissatisfied",
                      neutral: "sentiment_neutral",
                      satisfied: "sentiment_satisfied",
                      very_satisfied: "sentiment_very_satisfied",
                    };
                    return (
                      <button
                        key={q}
                        onClick={() => setSelectedSleepQuality(q)}
                        className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${
                          isSel 
                            ? "bg-secondary text-white shadow-md" 
                            : "hover:bg-white/40 text-secondary"
                        }`}
                        title={q.replace("_", " ")}
                      >
                        <span className="material-symbols-outlined text-xl">{emojiMap[q]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveSleep}
            className="w-full mt-8 py-4 bg-secondary text-on-secondary rounded-full font-bold flex items-center justify-center gap-2 shadow-lg shadow-secondary/15 hover:scale-[1.01] active:scale-95 transition-all"
          >
            <span>Save Night's Rest</span>
          </button>
        </div>

        {/* Visual Feedback / Recent Success Banner */}
        <div className="md:col-span-12 flex flex-col md:flex-row gap-6">
          <div className="flex-1 bg-surface-container-highest rounded-2xl p-6 flex items-center gap-6 border border-outline-variant/10 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-primary-container/10 text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <div>
              <h4 className="font-bold text-on-surface text-base">Logging Station Online</h4>
              <p className="text-sm text-on-surface-variant font-light">
                {mealLogs.length > 0 
                  ? `Latest item: ${mealLogs[0].name} (${mealLogs[0].calories} kcal)`
                  : "Ready to log your breakfast, calorie counts, or deep sleep cycles!"
                }
              </p>
            </div>
            <div className="ml-auto">
              <span className="text-[10px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">
                Active
              </span>
            </div>
          </div>

          <div className="md:w-1/3 bg-tertiary-container text-on-tertiary-container rounded-2xl p-6 flex items-center justify-between group cursor-pointer hover:bg-tertiary transition-colors shadow-sm">
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">Reward Points</p>
              <p className="text-xl font-black font-headline tracking-tight">+20 Streak Boost</p>
            </div>
            <span className="material-symbols-outlined text-4xl opacity-50 group-hover:opacity-90 transition-opacity">military_tech</span>
          </div>
        </div>

      </div>

      {/* Insights Layered Graph Section */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold font-headline text-on-surface tracking-tight px-2">Insights Journey</h3>
        
        <div className="relative rounded-[2rem] overflow-hidden h-72 shadow-md border border-outline-variant/10 bg-on-background">
          <img 
            alt="Sleep Abstract" 
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-60" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAdkxVkGHlvs4kHr9YPioxJIrIEeI5TeORhlOn84s-uxlmpOaKEtRRzd5HQEbh9cRD3-8Tm3YHL1YrcTSxPlpdcRxvAaFsoLTdVZnM1eBMx0h1NpHb_Rnq4TmfE-FfrhyieWubogIokBmMSgqedPNwo1RlYxLZJLgN2BOk-TTiY_fhjtodUWeb-Cl65oH-l4am0sduaKcIxFQzRFEmvoxZZ4KEuDCEXqH6QIJ00UDs5O4B7se3IW2WojTpEyqS6klDDiBLr9WwGCYR" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
          
          <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-secondary-container font-semibold">Logged Sleep Duration</p>
                <p className="text-4xl font-black font-headline tracking-tight">{sleepHours}h 00m</p>
                <p className="text-xs text-slate-300 font-light">Daily average REST cycle target: {sleepGoal}h</p>
              </div>
              
              {/* Dynamic Sleep Stage Height Column Visualization */}
              <div className="h-28 flex items-end gap-2 w-full sm:w-64 pb-2">
                <div className="flex-1 bg-white/20 h-[35%] rounded-t-lg transition-all duration-700" title="REM Cycle"></div>
                <div className="flex-1 bg-white/45 h-[65%] rounded-t-lg transition-all duration-700" title="Light Sleep"></div>
                <div className="flex-1 bg-white/20 h-[45%] rounded-t-lg transition-all duration-700" title="Interrupted"></div>
                <div className="flex-1 bg-white/80 h-[90%] rounded-t-lg transition-all duration-700" title="Deep REM"></div>
                <div className="flex-1 bg-white/50 h-[60%] rounded-t-lg transition-all duration-700" title="Dreaming"></div>
                <div className="flex-1 bg-white/30 h-[30%] rounded-t-lg transition-all duration-700" title="NREM Cycle"></div>
                <div className="flex-1 bg-secondary h-[100%] rounded-t-lg transition-all duration-700" title="Restorative Goal"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
