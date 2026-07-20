/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useVitality } from "../context/VitalityContext";

export const StoreScreen: React.FC = () => {
  const {
    gemsBalance,
    streakDays,
    recoveryScore,
    mealQuality,
    marketplaceItems,
    milestones,
    redeemItem,
  } = useVitality();

  const [storeTab, setStoreTab] = useState<"Marketplace" | "My Inventory" | "Achievements">("Marketplace");

  return (
    <div className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      {/* Hero Profile Summary */}
      <section className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-8 space-y-1">
            <span className="text-tertiary font-bold tracking-widest text-xs uppercase block font-headline">MY JOURNEY</span>
            <h2 className="text-4xl md:text-6xl font-extrabold text-on-surface font-headline leading-tight tracking-tighter">
              Wellness <span className="text-primary italic">Champion</span>
            </h2>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <div className="bg-tertiary-container text-on-tertiary-container px-6 py-4 rounded-2xl flex flex-col items-center shadow-md border border-outline-variant/10">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">Total Balance</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                <span className="text-3xl font-black font-headline leading-none">{gemsBalance.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Bento Stats */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/15 flex flex-col justify-between min-h-[220px] shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-primary font-bold text-lg">Active Streak</span>
            <span className="material-symbols-outlined text-tertiary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
          </div>
          <div className="mt-4">
            <div className="text-6xl font-black font-headline text-on-surface tracking-tighter leading-none">{streakDays}</div>
            <p className="text-sm text-on-surface-variant font-light mt-1">Consecutive days reaching goals</p>
          </div>
        </div>

        <div className="bg-secondary-fixed text-on-secondary-fixed p-6 rounded-2xl min-h-[220px] flex flex-col justify-center items-center text-center shadow-sm border border-outline-variant/10">
          <span className="material-symbols-outlined text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
          <div className="text-lg font-bold font-headline leading-tight text-secondary">Recovery Score</div>
          <div className="text-4xl font-black mt-2 font-headline">{recoveryScore}%</div>
        </div>

        <div className="bg-primary-fixed text-on-primary-fixed p-6 rounded-2xl min-h-[220px] flex flex-col justify-center items-center text-center shadow-sm border border-outline-variant/10">
          <span className="material-symbols-outlined text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>nutrition</span>
          <div className="text-lg font-bold font-headline leading-tight text-primary">Meal Quality</div>
          <div className="text-4xl font-black mt-2 font-headline">{mealQuality}</div>
        </div>
      </section>

      {/* Marketplace Tab Controls */}
      <section className="space-y-8">
        <div className="flex items-center gap-8 border-b border-outline-variant/15 pb-1 overflow-x-auto no-scrollbar">
          {(["Marketplace", "My Inventory", "Achievements"] as const).map((tab) => {
            const isSel = storeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setStoreTab(tab)}
                className={`pb-3 font-bold text-lg whitespace-nowrap transition-all ${
                  isSel
                    ? "text-primary border-b-4 border-primary scale-100"
                    : "text-on-surface-variant opacity-50 hover:opacity-100"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {storeTab === "Marketplace" ? (
          /* Shop Grid */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-[fadeIn_0.3s_ease-out]">
            {marketplaceItems.map((item) => (
              <div key={item.id} className="bg-surface-container-low rounded-2xl overflow-hidden group flex flex-col justify-between border border-outline-variant/10 shadow-sm">
                <div>
                  <div className="aspect-square relative overflow-hidden">
                    <img 
                      alt={item.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      src={item.imageUrl} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.tag === "Premium" ? "bg-tertiary text-on-tertiary" : item.tag === "Discount" ? "bg-secondary text-on-secondary" : "bg-primary text-on-primary"
                      }`}>
                        {item.tag}
                      </span>
                      <div className="flex items-center gap-1 text-white font-black text-sm drop-shadow-sm">
                        <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                        <span>{item.cost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold font-headline mb-2 text-on-surface tracking-tight">{item.name}</h3>
                    <p className="text-xs text-on-surface-variant font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                
                <div className="p-6 pt-0">
                  <button
                    onClick={() => redeemItem(item.id)}
                    disabled={item.redeemed}
                    className={`w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-200 active:scale-95 ${
                      item.redeemed
                        ? "bg-surface-container text-outline cursor-not-allowed border border-outline-variant/10"
                        : "bg-primary text-on-primary hover:bg-primary-container shadow-sm"
                    }`}
                  >
                    {item.redeemed ? "Redeemed ✔" : "Redeem Now"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : storeTab === "My Inventory" ? (
          /* Inventory State */
          <div className="bg-surface-container-low rounded-2xl p-10 text-center space-y-4 border border-outline-variant/10 animate-[fadeIn_0.3s_ease-out]">
            <span className="material-symbols-outlined text-5xl text-outline-variant">inventory_2</span>
            <div className="space-y-1">
              <h3 className="text-xl font-bold font-headline">Your Wellness Inventory</h3>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto font-light leading-relaxed">
                Any active coaching licenses, partner yoga studio discount coupons, and profile badges will appear here once redeemed from the Marketplace.
              </p>
            </div>
            
            {/* Show redeemed items dynamically */}
            {marketplaceItems.some(i => i.redeemed) ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto pt-6 text-left">
                {marketplaceItems.filter(i => i.redeemed).map(item => (
                  <div key={item.id} className="p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/15 flex items-center gap-3">
                    <img alt="" className="w-12 h-12 rounded-lg object-cover" src={item.imageUrl} />
                    <div>
                      <h4 className="font-bold text-xs text-on-surface leading-tight">{item.name}</h4>
                      <span className="text-[9px] uppercase font-black text-primary tracking-wider mt-1 block">Active</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <button 
                onClick={() => setStoreTab("Marketplace")}
                className="px-6 py-2 bg-primary text-on-primary rounded-full text-xs font-semibold hover:bg-primary-container transition-all"
              >
                Browse Marketplace
              </button>
            )}
          </div>
        ) : (
          /* Achievements lists */
          <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
            <div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10 text-center">
              <span className="material-symbols-outlined text-5xl text-tertiary">military_tech</span>
              <h3 className="text-xl font-bold font-headline mt-2">Circadian Achievements</h3>
              <p className="text-xs text-on-surface-variant font-light max-w-sm mx-auto leading-relaxed mt-1">
                You receive digital badges and streak accolades automatically as you log consistent sleep and high meal quality.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Unlocked Milestones section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-black font-headline mb-4 flex items-center gap-4 text-on-surface">
          <span>Recent Milestones</span>
          <div className="h-[2px] flex-grow bg-outline-variant/20"></div>
        </h2>
        
        <div className="space-y-4">
          {milestones.map((milestone) => (
            <div key={milestone.id} className="bg-surface-container-lowest p-6 rounded-2xl flex items-center gap-6 border border-outline-variant/10 shadow-sm transition-all hover:scale-[1.005]">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 shadow-inner ${milestone.bgClass}`}>
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {milestone.icon}
                </span>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-lg leading-tight text-on-surface tracking-tight">{milestone.name}</h4>
                <p className="text-xs text-on-surface-variant font-light leading-normal">{milestone.desc}</p>
                <div className="mt-2 text-[10px] font-bold text-tertiary flex items-center gap-1.5 pt-1">
                  <span className="material-symbols-outlined !text-[13px]">calendar_today</span>
                  <span>{milestone.unlockedText}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
