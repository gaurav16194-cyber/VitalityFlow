/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useVitality } from "../context/VitalityContext";

interface DashboardScreenProps {
  onOpenBreathing: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ onOpenBreathing }) => {
  const {
    caloriesConsumed,
    intentions,
    toggleIntention,
    gemsBalance,
    recoveryScore,
    sleepHours,
    streakDays,
    claimStreakReward,
    streakClaimed,
    fullName,
    calorieGoal,
  } = useVitality();

  // Targets
  const CALORIES_TARGET = calorieGoal;
  const calPercent = Math.min(100, Math.round((caloriesConsumed / CALORIES_TARGET) * 100));

  // Count remaining intentions
  const remainingIntentionsCount = intentions.filter((i) => !i.completed).length;

  return (
    <div className="space-y-10 animate-[fadeIn_0.5s_ease-out]">
      {/* Welcome Section */}
      <section className="space-y-1">
        <h2 className="text-4xl font-headline font-extrabold tracking-tight text-primary">Morning, {fullName}.</h2>
        <p className="text-on-surface-variant text-base opacity-85">You're blooming today. Let's keep the momentum!</p>
      </section>

      {/* Bento Grid: Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Nutrition Card (Large) */}
        <div className="md:col-span-7 bg-surface-container-lowest p-8 rounded-[2rem] flex flex-col justify-between min-h-[320px] relative overflow-hidden shadow-sm border border-outline-variant/10">
          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined !text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
              <span className="font-bold tracking-wider uppercase text-xs">Nutrition Progress</span>
            </div>
            <h3 className="text-3xl font-headline font-bold text-on-surface tracking-tight">Vibrant Fueling</h3>
            <p className="text-on-surface-variant mt-2 text-sm max-w-xs leading-relaxed">
              You've reached {calPercent}% of your calorie plan for the day. {calPercent < 100 ? "Maintain energy with clean, whole nutrients!" : "Splendid! Daily energy quota satisfied."}
            </p>
          </div>
          
          <div className="flex items-end justify-between mt-8 relative z-10">
            <div className="flex flex-col">
              <span className="text-4xl font-headline font-black text-primary">{caloriesConsumed.toLocaleString()}</span>
              <span className="text-sm text-on-surface-variant font-medium">kcal consumed</span>
            </div>
            {/* Circular Progress Indicator SVG */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-surface-container-low" cx="64" cy="64" fill="transparent" r="50" stroke="currentColor" strokeWidth="10"></circle>
                <circle 
                  className="text-primary transition-all duration-1000 ease-out" 
                  cx="64" 
                  cy="64" 
                  fill="transparent" 
                  r="50" 
                  stroke="currentColor" 
                  strokeWidth="10"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - calPercent / 100)}`}
                  strokeLinecap="round"
                ></circle>
              </svg>
              <span className="absolute font-headline font-bold text-xl text-primary">{calPercent}%</span>
            </div>
          </div>
          {/* Decorative subtle background gradient blur */}
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        {/* Sleep Card (Medium) */}
        <div className="md:col-span-5 bg-secondary-container text-on-secondary-container p-8 rounded-[2rem] flex flex-col justify-between min-h-[320px] relative overflow-hidden shadow-sm">
          <div className="relative z-10 space-y-4 w-full">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined !text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
              <span className="font-bold tracking-wider uppercase text-xs">Deep Rest</span>
            </div>
            <h3 className="text-3xl font-headline font-bold tracking-tight">Sleep Quality</h3>
            
            <div className="mt-4 space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Deep REM</span>
                  <span className="opacity-80">2h 15m</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[65%] rounded-full"></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Restorative</span>
                  <span className="opacity-80">5h 45m</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[85%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-white/10 relative z-10">
            <p className="text-xs font-medium italic opacity-90 leading-relaxed">
              "Your heart rate variability shows a Peak Recovery Score of {recoveryScore}% today."
            </p>
          </div>
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/15 pointer-events-none"></div>
        </div>

        {/* Task List Section */}
        <div className="md:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-headline font-bold text-on-surface tracking-tight">Daily Intentions</h3>
            <span className="text-xs font-bold text-primary px-3 py-1 bg-primary-fixed rounded-full tracking-wide">
              {remainingIntentionsCount === 0 ? "ALL CLEAR" : `${remainingIntentionsCount} REMAINING`}
            </span>
          </div>

          <div className="space-y-3">
            {intentions.map((intention) => (
              <div
                key={intention.id}
                onClick={() => toggleIntention(intention.id)}
                className={`group flex items-center gap-4 p-5 rounded-2xl border transition-all cursor-pointer ${
                  intention.completed
                    ? "bg-surface-container-high/40 border-outline-variant/20 opacity-70"
                    : "bg-surface-container-low border-transparent hover:border-primary/20 hover:shadow-sm"
                }`}
              >
                <div 
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    intention.completed 
                      ? "border-primary bg-primary text-on-primary" 
                      : "border-primary group-hover:bg-primary/5"
                  }`}
                >
                  {intention.completed && (
                    <span className="material-symbols-outlined !text-sm font-black">check</span>
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-bold text-on-surface text-base ${intention.completed ? "line-through opacity-60" : ""}`}>
                    {intention.text}
                  </p>
                  <p className="text-xs text-on-surface-variant font-light mt-0.5">
                    {intention.subtext}
                  </p>
                </div>
                <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-secondary/5 px-2.5 py-1 rounded-full">
                  +{intention.xp} XP
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Rewards Sidebar */}
        <div className="md:col-span-4 space-y-6">
          <h3 className="text-2xl font-headline font-bold text-on-surface tracking-tight">Rewards</h3>
          
          <div className="bg-gradient-to-br from-tertiary to-tertiary-container p-6 rounded-2xl text-on-tertiary-container relative overflow-hidden shadow-md flex flex-col justify-between min-h-[220px]">
            <div className="relative z-10 space-y-2">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
              <h4 className="text-xl font-headline font-bold leading-tight">{streakDays}-Day Streak!</h4>
              <p className="text-xs opacity-90 leading-normal">
                You reached your targets {streakDays} days in a row. Unlock the "Golden Harvester" badge!
              </p>
            </div>
            
            <button
              onClick={claimStreakReward}
              disabled={streakClaimed}
              className={`mt-4 w-full py-3 rounded-full font-bold text-sm transition-all shadow-md active:scale-95 ${
                streakClaimed
                  ? "bg-white/20 text-white/60 cursor-not-allowed"
                  : "bg-white text-tertiary hover:shadow-lg"
              }`}
            >
              {streakClaimed ? "Gems Claimed ✔" : "Claim 50 Gems"}
            </button>
            {/* Overlapping organic vector background circles */}
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-tertiary/25 rounded-full pointer-events-none"></div>
          </div>

          <div className="bg-surface-container-high p-6 rounded-2xl flex items-center gap-4 border border-outline-variant/10 shadow-sm">
            <div className="w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center text-tertiary shadow-sm border border-outline-variant/15">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Gems Balance</p>
              <p className="text-2xl font-headline font-black text-on-surface leading-none mt-1">
                {gemsBalance.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Featured Insight Card */}
      <section className="bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.03)] border border-outline-variant/10">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 h-64 md:h-auto min-h-[240px] relative">
            <img 
              alt="Mindful stretching" 
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm-DcYT_VZzI8v1HmD0SWtRlUMnbNPCpx2shb2RvEOESiZBSOeUZI8IfL4tKb_ULtWLj6sPD91nhTKw8-b0iIVwiOY9PyNrhvy7a5fyu_JKzqbAbJFpX40htLsreX5UTHXUJS6Bb-_YSeGdvAvXN8QbhaLCelYmYi4UjZjaGGTu1UbLX9szlDj9RSmMzfSpIp7wcW-A5RxiGFjVm7v3ARTqgBsdi_UdOE6x0KXz5Otj_VY0rNuW8Tp60ZKtybuJE0J0HR9gVYvnAOs" 
            />
            {/* Blend Overlay */}
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
          </div>
          <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-center space-y-4">
            <span className="text-primary font-bold text-xs tracking-widest uppercase block font-headline">Daily Insight</span>
            <h3 className="text-3xl font-headline font-bold text-on-surface leading-snug">Focus on Mindful Breathing</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed font-light">
              Scientific studies demonstrate that just 5 minutes of focused box-breathwork can immediately reduce cortisol levels by 20% and trigger the parasympathetic nervous system. Try the Box Breathing sequence to recenter.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenBreathing}
                className="px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold rounded-full w-full sm:w-auto hover:opacity-90 hover:scale-[1.01] active:scale-95 transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined !text-lg">self_improvement</span>
                <span>Start Guided Session</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Floating Trigger Button for breathing overlay */}
      <div className="fixed bottom-24 right-6 z-30">
        <button 
          onClick={onOpenBreathing}
          title="Guided breathwork session"
          className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full shadow-lg hover:scale-105 active:scale-95 transition-transform duration-200 flex items-center justify-center"
        >
          <span className="material-symbols-outlined !text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>self_improvement</span>
        </button>
      </div>
    </div>
  );
};
