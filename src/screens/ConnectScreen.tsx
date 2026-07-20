/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useVitality } from "../context/VitalityContext";

export const ConnectScreen: React.FC = () => {
  const {
    whatsappConnected,
    whatsappSyncLoading,
    whatsappQRScanned,
    connectWhatsApp,
    whatsappAutomationSettings,
    toggleAutomationSetting,
    setReportFrequency,
    setActiveTab,
  } = useVitality();

  const [showConfigOnly, setShowConfigOnly] = useState<boolean>(false);

  // Connection Flow
  if (!whatsappConnected && !showConfigOnly) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-[fadeIn_0.5s_ease-out]">
        <section className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <h2 className="text-5xl font-extrabold font-headline tracking-tight text-primary leading-tight">
              Seamless <br />
              <span className="text-on-surface">Connection.</span>
            </h2>
            <p className="text-base text-on-surface-variant font-light max-w-md leading-relaxed">
              Integrate your WhatsApp account to receive real-time updates and automate your wellness journey through convenient chat interactions.
            </p>
          </div>

          <div className="bg-surface-container-low rounded-[2rem] p-8 space-y-8 border border-outline-variant/10 shadow-sm">
            {/* Step 1 */}
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-lg flex-shrink-0">
                1
              </div>
              <div className="space-y-2 flex-1">
                <h3 className="text-xl font-semibold font-headline text-on-surface">Initialize Connection</h3>
                <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                  Tap the button below to generate your unique Vitality secure bridge.
                </p>
                
                <button
                  onClick={connectWhatsApp}
                  disabled={whatsappSyncLoading}
                  className="mt-4 px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full font-bold text-base flex items-center gap-3 active:scale-95 transition-transform shadow-md shadow-primary/10 hover:opacity-90 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined">link</span>
                  <span>{whatsappSyncLoading ? "Initializing..." : "Connect WhatsApp"}</span>
                </button>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold text-lg flex-shrink-0">
                2
              </div>
              <div className="space-y-4 w-full flex-1">
                <h3 className="text-xl font-semibold font-headline text-on-surface">Scan QR Code</h3>
                <p className="text-sm text-on-surface-variant font-light leading-relaxed">
                  Open WhatsApp on your phone, go to Linked Devices, and scan the unique generated secure code below.
                </p>

                {/* Simulated QR Code Scanning Interface */}
                <div className="relative w-64 h-64 bg-surface-container-lowest rounded-2xl p-4 flex flex-col items-center justify-center shadow-inner border border-outline-variant/15 overflow-hidden group">
                  {whatsappSyncLoading ? (
                    <>
                      {/* Scanning visual overlay */}
                      <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center z-10 p-4 text-center">
                        <div className="w-48 h-1 bg-primary rounded-full animate-[bounce_2s_infinite] shadow-md shadow-primary/35"></div>
                        <span className="text-xs font-bold text-primary mt-6 tracking-wide uppercase animate-pulse">
                          {whatsappQRScanned ? "Securing Bridge..." : "Syncing QR Code..."}
                        </span>
                      </div>
                      
                      <div className="blur-[2px] opacity-30 select-none">
                        <img 
                          alt="QR Placeholder" 
                          referrerPolicy="no-referrer"
                          className="w-48 h-48"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgvlLPvfzZgZ08WX5TtgEUMaie0dQJ4OFkH09Uf7BucfPKyMBXlCi0dDZcrCplmMAN3CqfQ97H5RObsKb6vdGaLl6HJRXVsFOODlWBqkoXRWJaJlNRXO2giie5u6V66OyO4mGs2LMpDdWjRef6uRTbQxDxjWRhf56E0kPnwn4mDg7fp__hQGCB3LuESkMwwmHeodkQjspasGHSW43jzw7UBSb7jnQp1C59OAouJBHDWEpXsnbe2aR3mzZ9vupOK98be-nwbQw8GVaC" 
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Unconnected initial view */}
                      <div className="absolute inset-0 bg-on-surface/5 flex flex-col items-center justify-center transition-opacity z-10">
                        <span className="material-symbols-outlined text-5xl text-outline mb-2">qr_code_2</span>
                        <span className="text-[10px] font-bold text-outline-variant uppercase tracking-widest">Waiting for Step 1</span>
                      </div>
                      <div className="blur-md opacity-10 select-none">
                        <img 
                          alt="QR Placeholder" 
                          referrerPolicy="no-referrer"
                          className="w-48 h-48"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgvlLPvfzZgZ08WX5TtgEUMaie0dQJ4OFkH09Uf7BucfPKyMBXlCi0dDZcrCplmMAN3CqfQ97H5RObsKb6vdGaLl6HJRXVsFOODlWBqkoXRWJaJlNRXO2giie5u6V66OyO4mGs2LMpDdWjRef6uRTbQxDxjWRhf56E0kPnwn4mDg7fp__hQGCB3LuESkMwwmHeodkQjspasGHSW43jzw7UBSb7jnQp1C59OAouJBHDWEpXsnbe2aR3mzZ9vupOK98be-nwbQw8GVaC" 
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sidebar Info */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-tertiary-container text-on-tertiary-container rounded-[2rem] p-8 relative overflow-hidden border border-outline-variant/10 shadow-sm">
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 text-on-tertiary-container">
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encrypted</span>
              </div>
              <h4 className="text-xl font-bold font-headline leading-snug">Your privacy is our priority.</h4>
              <p className="text-xs opacity-90 leading-relaxed font-light">
                Vitality Flow never reads your private chats or transmits personal medical metrics. All connection bridges operate as a secure, outgoing notification webhook.
              </p>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-[120px]">security</span>
            </div>
          </div>
        </aside>
      </div>
    );
  }

  // Connected Success or Automation Settings Screen view
  return (
    <div className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      
      {/* If connected and we want to show the initial congrats success layout */}
      {!showConfigOnly ? (
        <div className="flex flex-col items-center justify-center py-6 max-w-2xl mx-auto w-full text-center space-y-8">
          <div className="relative mb-4">
            <div className="w-40 h-40 bg-primary-container rounded-full flex items-center justify-center shadow-lg shadow-primary/10">
              <span className="material-symbols-outlined text-on-primary-container !text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            {/* Soft decorative elements */}
            <div className="absolute -top-3 -left-3 w-10 h-10 bg-secondary-container/30 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -right-3 w-12 h-12 bg-tertiary-container/30 rounded-full blur-xl"></div>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tighter leading-tight font-headline">
              Vitality Connected
            </h1>
            <p className="text-on-surface-variant text-base font-light leading-relaxed max-w-md mx-auto">
              Your WhatsApp is now successfully synchronized with Vitality! You're ready to automate your health habits with ease.
            </p>
          </div>

          {/* Chat Preview bubble mockup */}
          <div className="w-full space-y-4 text-left">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-outline">Chat Preview</h2>
              <span className="text-[10px] font-semibold text-secondary flex items-center gap-1">
                <span className="material-symbols-outlined !text-sm">verified</span> Verified Secure
              </span>
            </div>

            <div className="bg-surface-container-high rounded-[2rem] p-6 border border-outline-variant/15 shadow-sm space-y-4">
              <div className="flex flex-col items-start max-w-[85%]">
                <div className="bg-surface-container-lowest rounded-2xl rounded-tl-none p-4 shadow-sm text-sm">
                  <p className="text-on-surface leading-relaxed">
                    Hello! I'm your Vitality assistant. Ready to log your daily breakfast and complete today's meditation?
                  </p>
                  <p className="text-[9px] text-outline text-right mt-2 font-mono">09:41 AM</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-2 pt-1">
                <div className="w-full bg-surface-container-lowest hover:bg-surface-container-high transition-colors py-3 rounded-xl border border-outline-variant/15 flex items-center justify-center gap-2 cursor-pointer">
                  <span className="material-symbols-outlined text-primary text-sm font-bold">check_circle</span>
                  <span className="text-xs font-bold text-primary">Done</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-surface-container-lowest hover:bg-surface-container-high transition-colors py-3 rounded-xl border border-outline-variant/15 flex items-center justify-center gap-2 cursor-pointer">
                    <span className="material-symbols-outlined text-outline text-sm">edit</span>
                    <span className="text-xs font-medium text-on-surface-variant">Edit</span>
                  </div>
                  <div className="bg-surface-container-lowest hover:bg-surface-container-high transition-colors py-3 rounded-xl border border-outline-variant/15 flex items-center justify-center gap-2 cursor-pointer">
                    <span className="material-symbols-outlined text-outline text-sm">fast_forward</span>
                    <span className="text-xs font-medium text-on-surface-variant">Skip</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 w-full flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowConfigOnly(true)}
              className="px-8 py-4 bg-surface-container-high text-on-surface-variant font-bold rounded-full text-sm hover:bg-surface-container transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined !text-lg">tune</span>
              <span>Configure Automation</span>
            </button>
            <button
              onClick={() => setActiveTab("daily")}
              className="px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold rounded-full text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-md shadow-primary/10"
            >
              <span>Go to Dashboard</span>
              <span className="material-symbols-outlined !text-lg">arrow_forward</span>
            </button>
          </div>
        </div>
      ) : (
        /* WhatsApp Automation Configuration Dashboard */
        <div className="space-y-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-outline-variant/10">
            <div>
              <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-background">WhatsApp Automation</h2>
              <p className="text-on-surface-variant text-base font-light mt-1">Configure your real-time chat reminders and summaries.</p>
            </div>
            
            <button
              onClick={() => setShowConfigOnly(false)}
              className="px-5 py-2.5 bg-surface-container-low text-on-surface-variant font-semibold rounded-full text-xs flex items-center gap-1.5 shadow-sm hover:bg-surface-container-high transition-all"
            >
              <span className="material-symbols-outlined !text-sm">arrow_back</span>
              <span>View Success Page</span>
            </button>
          </header>

          <section className="space-y-6">
            
            {/* Automation Option 1: Task Reminders */}
            <div className="bg-surface-container-low rounded-[2rem] p-6 md:p-8 border border-outline-variant/10 shadow-sm space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container/10 text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl">notifications_active</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-background font-headline leading-tight">Daily Task Reminders</h3>
                    <p className="text-xs text-on-surface-variant font-light mt-0.5">Gentle nudges for your planned wellness tasks.</p>
                  </div>
                </div>
                
                {/* Custom toggle switch */}
                <button
                  onClick={() => toggleAutomationSetting("automatedReminders")}
                  className={`w-14 h-8 rounded-full p-1 transition-colors relative flex items-center ${
                    whatsappAutomationSettings.automatedReminders ? "bg-primary justify-end" : "bg-outline-variant/30 justify-start"
                  }`}
                >
                  <div className="w-6 h-6 bg-white rounded-full shadow-sm"></div>
                </button>
              </div>

              {whatsappAutomationSettings.automatedReminders && (
                <div className="bg-surface-container-highest/50 rounded-2xl p-5 border-l-4 border-primary space-y-3">
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Message Preview</p>
                  <div className="bg-white rounded-2xl p-4 shadow-sm max-w-sm border border-outline-variant/10">
                    <p className="text-xs text-on-background leading-relaxed">
                      Hey Alex! 🌿 Ready for your mid-day movement? Your calendar says "15 min Stretches" starts now.
                    </p>
                    <div className="flex gap-2 mt-4">
                      <button className="flex-1 py-2 bg-emerald-50 hover:bg-emerald-100 text-primary font-bold rounded-lg border border-primary/10 text-[10px] uppercase tracking-wider">
                        Got it!
                      </button>
                      <button className="flex-1 py-2 bg-emerald-50 hover:bg-emerald-100 text-primary font-bold rounded-lg border border-primary/10 text-[10px] uppercase tracking-wider">
                        Reschedule
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Automation Option 2: Auto Logs via button */}
            <div className="bg-surface-container-low rounded-[2rem] p-6 md:p-8 border border-outline-variant/10 shadow-sm space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container/10 text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl">bolt</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-background font-headline leading-tight">Auto-Log via WhatsApp Buttons</h3>
                    <p className="text-xs text-on-surface-variant font-light mt-0.5">Log activities directly with one-tap interaction.</p>
                  </div>
                </div>
                
                <button
                  onClick={() => toggleAutomationSetting("weeklyDigest")}
                  className={`w-14 h-8 rounded-full p-1 transition-colors relative flex items-center ${
                    whatsappAutomationSettings.weeklyDigest ? "bg-secondary justify-end" : "bg-outline-variant/30 justify-start"
                  }`}
                >
                  <div className="w-6 h-6 bg-white rounded-full shadow-sm"></div>
                </button>
              </div>

              {whatsappAutomationSettings.weeklyDigest && (
                <div className="bg-surface-container-highest/50 rounded-2xl p-5 border-l-4 border-secondary space-y-3">
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Message Preview</p>
                  <div className="bg-white rounded-2xl p-4 shadow-sm max-w-sm border border-outline-variant/10">
                    <p className="text-xs text-on-background leading-relaxed">
                      Hey Alex! Time to log your breakfast. 🍳
                    </p>
                    <div className="flex flex-col gap-2 mt-4">
                      <button className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-secondary font-bold rounded-lg border border-secondary/10 text-[10px] uppercase tracking-wider">
                        Log Now
                      </button>
                      <button className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-secondary font-bold rounded-lg border border-secondary/10 text-[10px] uppercase tracking-wider">
                        Remind in 1hr
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Automation Option 3: Weekly Progress Snapshots */}
            <div className="bg-surface-container-low rounded-[2rem] p-6 md:p-8 border border-outline-variant/10 shadow-sm space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-tertiary-container/10 text-tertiary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl">analytics</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-background font-headline leading-tight">Weekly Progress Summary</h3>
                    <p className="text-xs text-on-surface-variant font-light mt-0.5">Visual snapshots of your consistency and wins.</p>
                  </div>
                </div>
                
                <button
                  onClick={() => toggleAutomationSetting("smartSleepAlerts")}
                  className={`w-14 h-8 rounded-full p-1 transition-colors relative flex items-center ${
                    whatsappAutomationSettings.smartSleepAlerts ? "bg-tertiary justify-end" : "bg-outline-variant/30 justify-start"
                  }`}
                >
                  <div className="w-6 h-6 bg-white rounded-full shadow-sm"></div>
                </button>
              </div>

              {whatsappAutomationSettings.smartSleepAlerts && (
                <div className="bg-surface-container-highest/50 rounded-2xl p-5 border-l-4 border-tertiary space-y-3">
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Message Preview</p>
                  <div className="bg-white rounded-2xl p-4 shadow-sm max-w-sm border border-outline-variant/10">
                    <p className="text-xs text-on-background font-bold">Weekly Snapshot: 🏆</p>
                    <p className="text-xs text-on-background font-light leading-relaxed mt-1">
                      You completed 92% of your hydration and meditation goals! Click below to view your full recovery report.
                    </p>
                    <button className="w-full py-2 bg-orange-50 hover:bg-orange-100 text-tertiary font-bold rounded-lg border border-tertiary/10 text-[10px] uppercase tracking-wider mt-4">
                      View Full Report
                    </button>
                  </div>
                </div>
              )}
            </div>

          </section>

          {/* Report Frequency Selection */}
          <section className="bg-surface-container-high rounded-[2rem] p-8 space-y-6">
            <h3 className="text-2xl font-headline font-bold text-on-background tracking-tight">Report Frequency</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => setReportFrequency("daily")}
                className={`group relative flex items-center justify-between p-5 bg-surface-container-lowest rounded-2xl border-2 transition-all ${
                  whatsappAutomationSettings.frequency === "daily" ? "border-primary" : "border-transparent"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`material-symbols-outlined text-3xl ${whatsappAutomationSettings.frequency === "daily" ? "text-primary" : "text-outline"}`}>today</span>
                  <div className="text-left">
                    <p className="font-bold text-on-background text-sm">Daily Reports</p>
                    <p className="text-xs text-on-surface-variant font-light mt-0.5">Every morning at 8:00 AM</p>
                  </div>
                </div>
                {whatsappAutomationSettings.frequency === "daily" && (
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                )}
              </button>

              <button
                onClick={() => setReportFrequency("weekly")}
                className={`group relative flex items-center justify-between p-5 bg-surface-container-lowest rounded-2xl border-2 transition-all ${
                  whatsappAutomationSettings.frequency === "weekly" ? "border-primary" : "border-transparent"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`material-symbols-outlined text-3xl ${whatsappAutomationSettings.frequency === "weekly" ? "text-primary" : "text-outline"}`}>calendar_view_week</span>
                  <div className="text-left">
                    <p className="font-bold text-on-background text-sm">Weekly Reports</p>
                    <p className="text-xs text-on-surface-variant font-light mt-0.5">Every Sunday evening</p>
                  </div>
                </div>
                {whatsappAutomationSettings.frequency === "weekly" && (
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                )}
              </button>
            </div>
          </section>

          {/* Info Banner */}
          <div className="p-6 rounded-2xl bg-primary/5 flex items-start gap-4 border border-primary/10">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              WhatsApp automation utilizes state-of-the-art secure routing. Vitality Flow values your medical privacy and guarantees your personal data is never shared with third parties or advertising services.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
