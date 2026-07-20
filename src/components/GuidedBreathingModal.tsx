/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { useVitality } from "../context/VitalityContext";

interface GuidedBreathingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type BreathPhase = "Inhale" | "Hold (Full)" | "Exhale" | "Hold (Empty)";

export const GuidedBreathingModal: React.FC<GuidedBreathingModalProps> = ({ isOpen, onClose }) => {
  const { setGemsBalance, setSuccessFeedback } = useVitality();
  const [isActive, setIsActive] = useState<boolean>(false);
  const [phase, setPhase] = useState<BreathPhase>("Inhale");
  const [secondsRemaining, setSecondsRemaining] = useState<number>(4);
  const [round, setRound] = useState<number>(1);
  const [sessionCompleted, setSessionCompleted] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Restart session state when modal opens
  useEffect(() => {
    if (isOpen) {
      resetSession();
    } else {
      stopSession();
    }
    return () => stopSession();
  }, [isOpen]);

  // Interval timer for breathing phases
  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            // Transition phase
            switchPhase();
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, phase, round]);

  const resetSession = () => {
    setIsActive(false);
    setPhase("Inhale");
    setSecondsRemaining(4);
    setRound(1);
    setSessionCompleted(false);
  };

  const stopSession = () => {
    setIsActive(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const switchPhase = () => {
    if (phase === "Inhale") {
      setPhase("Hold (Full)");
    } else if (phase === "Hold (Full)") {
      setPhase("Exhale");
    } else if (phase === "Exhale") {
      setPhase("Hold (Empty)");
    } else if (phase === "Hold (Empty)") {
      if (round >= 4) {
        // Complete session after 4 rounds (approx. 1 minute)
        handleSessionCompletion();
      } else {
        setPhase("Inhale");
        setRound((prev) => prev + 1);
      }
    }
  };

  const handleSessionCompletion = () => {
    setIsActive(false);
    setSessionCompleted(true);
    setGemsBalance((prev) => prev + 50);
    setSuccessFeedback("Guided Breathwork Completed! Unlocked +50 Gems 🧘");
  };

  if (!isOpen) return null;

  // Custom visual scale based on breath phase
  const getBubbleScaleClass = () => {
    if (!isActive) return "scale-100 bg-primary/20";
    if (phase === "Inhale") return "scale-150 bg-primary/30 transition-all duration-[4000ms] ease-linear";
    if (phase === "Hold (Full)") return "scale-150 bg-primary/40";
    if (phase === "Exhale") return "scale-75 bg-secondary/30 transition-all duration-[4000ms] ease-linear";
    return "scale-75 bg-secondary/20";
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case "Inhale":
        return "Breathe in slowly through your nose...";
      case "Hold (Full)":
        return "Hold your breath in comfortably...";
      case "Exhale":
        return "Exhale gently through your mouth...";
      case "Hold (Empty)":
        return "Rest empty before your next breath...";
      default:
        return "Prepare yourself...";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/60 backdrop-blur-md">
      <div className="bg-surface w-full max-w-md rounded-xl overflow-hidden p-8 shadow-2xl relative border border-outline-variant/10 text-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-10 h-10 flex items-center justify-center text-outline hover:text-on-surface rounded-full hover:bg-surface-container-high transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {!sessionCompleted ? (
          <div className="space-y-8 py-4">
            <div className="space-y-1">
              <span className="text-primary font-bold text-xs uppercase tracking-widest block font-headline">Mindful Breathing</span>
              <h3 className="text-3xl font-extrabold font-headline leading-tight">Box Breathing</h3>
              <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
                A simple 4x4 technique to reduce stress, lower cortisol, and recenter your focus instantly.
              </p>
            </div>

            {/* Breathing Bubble */}
            <div className="h-64 flex items-center justify-center relative">
              {/* Animated pulse rings */}
              {isActive && (
                <div className={`absolute w-32 h-32 rounded-full border border-primary/20 animate-ping`} />
              )}
              {/* Core visual bubble */}
              <div
                className={`w-32 h-32 rounded-full flex flex-col items-center justify-center transition-all ease-linear text-on-surface select-none shadow-inner ${getBubbleScaleClass()}`}
              >
                <span className="text-4xl font-black font-headline">{secondsRemaining}</span>
                <span className="text-[10px] uppercase font-bold tracking-wider">seconds</span>
              </div>
            </div>

            {/* Breathing cues */}
            <div className="space-y-3 min-h-[80px]">
              <div className="text-xl font-bold font-headline text-primary transition-all duration-300">
                {isActive ? phase : "Ready?"}
              </div>
              <p className="text-sm text-on-surface-variant italic max-w-xs mx-auto">
                {isActive ? getPhaseInstruction() : 'Tap "Start guided session" to align your focus.'}
              </p>
            </div>

            {/* Round tracker */}
            {isActive && (
              <div className="text-xs font-semibold text-outline">
                Round <span className="text-primary font-bold">{round}</span> of 4
              </div>
            )}

            {/* Trigger buttons */}
            <div className="pt-2 flex gap-4 justify-center">
              {!isActive ? (
                <button
                  onClick={() => setIsActive(true)}
                  className="px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold rounded-full w-full max-w-xs hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined !text-lg">play_arrow</span>
                  <span>Start Guided Session</span>
                </button>
              ) : (
                <button
                  onClick={stopSession}
                  className="px-8 py-4 bg-surface-container-high text-on-surface-variant font-bold rounded-full w-full max-w-xs hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined !text-lg">pause</span>
                  <span>Pause Session</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-8 py-8">
            <div className="w-24 h-24 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mx-auto shadow-lg shadow-primary/10">
              <span className="material-symbols-outlined !text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-3xl font-extrabold font-headline leading-tight text-primary">Zen State Achieved</h3>
              <p className="text-on-surface-variant text-sm max-w-xs mx-auto">
                Excellent. Your breath has returned to its natural sanctuary, reducing cortisol and optimizing focus.
              </p>
              <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold mt-4">
                <span className="material-symbols-outlined !text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                <span>Unblocked +50 Gems Reward</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold rounded-full w-full max-w-xs hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20"
              >
                Return to Flow
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
