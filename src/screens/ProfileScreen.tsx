/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useVitality } from "../context/VitalityContext";

export const ProfileScreen: React.FC = () => {
  const {
    fullName,
    setFullName,
    height,
    setHeight,
    weight,
    setWeight,
    goal,
    setGoal,
    calorieGoal,
    setCalorieGoal,
    waterGoal,
    setWaterGoal,
    stepGoal,
    setStepGoal,
    sleepGoal,
    setSleepGoal,
    theme,
    setTheme,
    setSuccessFeedback,
    gemsBalance,
    streakDays,
  } = useVitality();

  const handleGoalChange = (selectedGoal: string) => {
    setGoal(selectedGoal);
    setSuccessFeedback(`Primary goal updated to: ${selectedGoal}`);
  };

  const handleThemeChange = (selectedTheme: "light" | "dark") => {
    setTheme(selectedTheme);
    setSuccessFeedback(`Switched to ${selectedTheme === "dark" ? "Dark" : "Light"} Mode`);
  };

  const goals = [
    { id: "lose", label: "Lose Weight", desc: "Burn calories & optimize metabolic rate", icon: "trending_down" },
    { id: "gain", label: "Build Muscle", desc: "Gain strength & increase lean mass", icon: "fitness_center" },
    { id: "cardio", label: "Cardio Fitness", desc: "Improve cardiovascular endurance & stamina", icon: "favorite" },
    { id: "mindful", label: "Mindful Living", desc: "Reduce stress, meditate & stay hydrated", icon: "self_improvement" },
    { id: "sleep", label: "Perfect Rest", desc: "Normalize circadian rhythm & restore REM", icon: "bedtime" },
  ];

  return (
    <div className="space-y-10 animate-[fadeIn_0.5s_ease-out]">
      {/* Page Title & Profile summary bento */}
      <div className="flex flex-col md:flex-row gap-8 items-center border-l-4 border-primary pl-6 py-2">
        <div className="flex-1 space-y-1">
          <h2 className="text-3xl font-bold font-headline text-on-surface">Your Profile</h2>
          <p className="text-on-surface-variant font-light text-sm">
            Personalize your metrics, daily targets, and visual layout.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-surface-container-low px-5 py-3 rounded-2xl shadow-sm border border-outline-variant/5">
          <span className="material-symbols-outlined text-tertiary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Streaks & Balance</p>
            <p className="text-sm font-bold text-on-surface">
              {streakDays} Days • {gemsBalance} Gems
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left column: Quick details, theme toggle */}
        <div className="md:col-span-5 space-y-8">
          
          {/* Avatar and Name Input Card */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/10 shadow-sm space-y-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 relative shadow-inner">
                <img 
                  alt="User profile" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-on-surface font-headline">{fullName}</h3>
                <p className="text-xs text-on-surface-variant">Vibrant Flow Member</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Full Name</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50 !text-lg">person</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-surface-container-low text-on-surface border border-outline-variant/10 rounded-2xl pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Theme Switcher Bento (Explicit radio buttons requested) */}
          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/10 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined !text-lg">palette</span>
              <h4 className="font-bold text-sm uppercase tracking-wider font-headline">Appearance Theme</h4>
            </div>
            
            <p className="text-xs text-on-surface-variant font-light leading-relaxed">
              Toggle between highly polished light mode or deep emerald-night dark mode.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {/* Light Mode Radio Card */}
              <label 
                onClick={() => handleThemeChange("light")}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  theme === "light"
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-outline-variant/10 hover:border-outline-variant/30 text-on-surface-variant"
                }`}
              >
                <input 
                  type="radio" 
                  name="theme-selection" 
                  checked={theme === "light"}
                  onChange={() => {}} // Handled by onClick of wrapper for easier touch-target
                  className="sr-only"
                />
                <span className="material-symbols-outlined text-2xl mb-2" style={{ fontVariationSettings: theme === "light" ? "'FILL' 1" : "" }}>light_mode</span>
                <span className="text-xs font-bold font-headline">Light Mode</span>
              </label>

              {/* Dark Mode Radio Card */}
              <label 
                onClick={() => handleThemeChange("dark")}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  theme === "dark"
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-outline-variant/10 hover:border-outline-variant/30 text-on-surface-variant"
                }`}
              >
                <input 
                  type="radio" 
                  name="theme-selection" 
                  checked={theme === "dark"}
                  onChange={() => {}}
                  className="sr-only"
                />
                <span className="material-symbols-outlined text-2xl mb-2" style={{ fontVariationSettings: theme === "dark" ? "'FILL' 1" : "" }}>dark_mode</span>
                <span className="text-xs font-bold font-headline">Dark Mode</span>
              </label>
            </div>
          </div>

        </div>

        {/* Right column: Physical Metrics & Health Goals Form */}
        <div className="md:col-span-7 space-y-8">
          
          {/* Physical Essentials (Height / Weight / Dynamic Goal inputs) */}
          <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-outline-variant/10 pb-4">
              <h3 className="text-xl font-bold text-on-surface font-headline flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">straighten</span>
                <span>Physical Metrics</span>
              </h3>
              <span className="text-[10px] uppercase font-black text-primary bg-primary/10 px-3 py-1 rounded-full">Essentials</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Height Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Height (cm)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={height || ""}
                    onChange={(e) => setHeight(Math.max(1, parseInt(e.target.value, 10) || 0))}
                    className="w-full bg-surface-container-low text-on-surface border border-outline-variant/10 rounded-2xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-semibold"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-on-surface-variant font-bold">cm</span>
                </div>
              </div>

              {/* Weight Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">Weight (kg)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={weight || ""}
                    onChange={(e) => setWeight(Math.max(1, parseInt(e.target.value, 10) || 0))}
                    className="w-full bg-surface-container-low text-on-surface border border-outline-variant/10 rounded-2xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-semibold"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-on-surface-variant font-bold">kg</span>
                </div>
              </div>
            </div>

            {/* BMI Mini Calculator Display */}
            {height > 0 && weight > 0 && (
              <div className="bg-primary/5 rounded-2xl p-4 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-primary uppercase tracking-wider">Your Body Mass Index (BMI)</p>
                  <p className="text-sm font-bold text-on-surface">
                    {((weight / ((height / 100) * (height / 100)))).toFixed(1)} kg/m² • 
                    <span className="text-primary ml-1 italic font-medium">
                      {(() => {
                        const bmi = weight / ((height / 100) * (height / 100));
                        if (bmi < 18.5) return "Underweight";
                        if (bmi < 25) return "Healthy";
                        if (bmi < 30) return "Overweight";
                        return "Obese";
                      })()}
                    </span>
                  </p>
                </div>
                <span className="material-symbols-outlined text-primary text-3xl">calculate</span>
              </div>
            )}
          </div>

          {/* Goal Metrics (Calorie, steps, sleep, water goals) */}
          <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-on-surface font-headline border-b border-outline-variant/10 pb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">target</span>
              <span>Daily Target Milestones</span>
            </h3>

            <div className="space-y-6">
              {/* Calorie Goal Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-on-surface-variant">Calorie Target</span>
                  <span className="font-headline font-black text-primary text-sm">{calorieGoal.toLocaleString()} kcal</span>
                </div>
                <input
                  type="range"
                  min="1200"
                  max="4000"
                  step="50"
                  value={calorieGoal}
                  onChange={(e) => setCalorieGoal(parseInt(e.target.value, 10))}
                  className="w-full accent-primary"
                />
              </div>

              {/* Step Goal Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-on-surface-variant">Steps Target</span>
                  <span className="font-headline font-black text-primary text-sm">{stepGoal.toLocaleString()} steps</span>
                </div>
                <input
                  type="range"
                  min="4000"
                  max="20000"
                  step="500"
                  value={stepGoal}
                  onChange={(e) => setStepGoal(parseInt(e.target.value, 10))}
                  className="w-full accent-primary"
                />
              </div>

              {/* Water Goal Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-on-surface-variant">Hydration Target</span>
                  <span className="font-headline font-black text-primary text-sm">{waterGoal} glasses</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="16"
                  step="1"
                  value={waterGoal}
                  onChange={(e) => setWaterGoal(parseInt(e.target.value, 10))}
                  className="w-full accent-primary"
                />
              </div>

              {/* Sleep Goal Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-on-surface-variant">Sleep Duration Target</span>
                  <span className="font-headline font-black text-primary text-sm">{sleepGoal} hours</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="12"
                  step="0.5"
                  value={sleepGoal}
                  onChange={(e) => setSleepGoal(parseFloat(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
            </div>
          </div>

          {/* Primary Goals Selector */}
          <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-on-surface font-headline flex items-center gap-2 border-b border-outline-variant/10 pb-4">
              <span className="material-symbols-outlined text-primary">emoji_events</span>
              <span>Wellness Focus Goal</span>
            </h3>
            
            <p className="text-xs text-on-surface-variant font-light leading-relaxed">
              Choose your main aspiration. Your daily feedback summary adjusts to align with this outcome.
            </p>

            <div className="space-y-3 pt-2">
              {goals.map((g) => {
                const isSelected = goal === g.label;
                return (
                  <div
                    key={g.id}
                    onClick={() => handleGoalChange(g.label)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? "bg-primary/5 border-primary shadow-sm"
                        : "bg-surface-container-low border-transparent hover:border-outline-variant/20"
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${isSelected ? "bg-primary text-on-primary" : "bg-surface-container-lowest text-on-surface-variant"}`}>
                      <span className="material-symbols-outlined !text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>{g.icon}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-on-surface leading-tight">{g.label}</p>
                      <p className="text-xs text-on-surface-variant font-light mt-0.5">{g.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      isSelected ? "border-primary bg-primary" : "border-outline-variant/30"
                    }`}>
                      {isSelected && (
                        <span className="material-symbols-outlined !text-xs text-on-primary font-black">check</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
