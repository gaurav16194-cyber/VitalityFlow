/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useVitality } from "../context/VitalityContext";

interface HeaderProps {
  onOpenBreathing: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBreathing }) => {
  const { activeTab, setActiveTab, gemsBalance } = useVitality();

  // Different titles based on active tab to replicate individual screens perfectly
  const getHeaderTitle = () => {
    if (activeTab === "profile") {
      return "Profile";
    }
    if (activeTab === "daily" || activeTab === "store" || activeTab === "nourish") {
      return "Vitality";
    }
    return "Vitality Flow";
  };

  // Profile image changes based on active tabs to match Stitch exported previews
  const getProfileImage = () => {
    if (activeTab === "profile") {
      return "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200";
    }
    if (activeTab === "nourish") {
      return "https://lh3.googleusercontent.com/aida-public/AB6AXuB0NXq5ERR1L8Pbr9_lKKpfvx-kMud-KR-bcqzoOJabIEOoDvs5vx2w48T0jeOZcogUCoXBMk7aIDJzASB5lNUHB1fm0eR_n6vacFS0GO4uLKeRAtGAfdVD_89miwX1dxJyi_LCdMCIVRPTpBdh9k8D370iWjjEG-5oqC7RomUZOOK1RiBdCx5uU90S74lccnjHDsFVG2E1kgrHGclWbVJCyvPFryKEF98qll2WXZ6u8CR4HxXrz498SjkQ2TtlZs0qANCFyovB6X5P";
    }
    if (activeTab === "store") {
      return "https://lh3.googleusercontent.com/aida-public/AB6AXuCwH_kJ05nRaprxXoGIV5g3zgbFCcIuxri5y8_X8u0CrGlIUL5eoWhgAd5pCmHGMGsKPVd_DmG9pLl89MRbdiER-Z9lzY_twPCL4Mw-ovgIRTfKuv1PByM4pfCcN7qJKpJle9JB8tac4kWRvK0hFt2cqz0Bkr-KnhKG0W5_1Fky2w0VpXYhLy9yUhc0VJ8BT-IOSdpWj7xKp8Ej4_oqGuY8XPBB7IdNMG8rNPjB9NTESATKmzcxGoV_KwEFkP73xZGFxVezOKqf2RUG";
    }
    if (activeTab === "history") {
      return "https://lh3.googleusercontent.com/aida-public/AB6AXuCfjb5ELRZLmwYqP9lA2Og7methWlMXuwDtgQmU3OYcIBVmHczl0O3qlv3duy4n1sNQJuWWYgpu1uBg9fv0xy-0ByU5m2NsCA_JY1Ya5w4XPTc0jmxpWbsChCvSNvQgEn27shdOT_Nu3inazzwUon6qjmbj8LE6HqWVwy6MT5z-5RksvEclv9Nbe35_5NRsFTAF91RAW3kJ0ZVDQ3BCvVXdNM904xpz8MJhod3ZzgvZwwgbaPf40DhipTgBspKgseqkr9W68dcuBwbM";
    }
    return "https://lh3.googleusercontent.com/aida-public/AB6AXuC5LuA2HDnb0o-wTwnTa0IQhy8jNjv9U0Uv6s5jICdIMQgGLxqBCkPj1pldQ71bpedmyBOxDk76oIt8h0mA5SjNVoTNaPjhpGKH8nQd0Gba6Wl07nZfBKJaHdFRD0bV6I78kEYQM7oeclOVk3MDr8toJlvOv7WOYCgmDv7M9xPbI77w773XyJyWMnWCWt2VxPASf3gSsGlYQIQJJEZJHWWAN6Fy6RZ4hrhBwl2Cl-0GxVICp26pANmFMCIF4FDSPj8AIzTj2G9-scNb";
  };

  return (
    <header className="sticky top-0 w-full z-40 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 border-b border-outline-variant/10 shadow-none">
      <div className="flex items-center gap-3">
        {/* User Profile avatar */}
        <div 
          onClick={() => setActiveTab("profile")}
          className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-fixed cursor-pointer transition-transform hover:scale-105 active:scale-95 duration-200"
        >
          <img 
            alt="User Profile" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover" 
            src={getProfileImage()} 
          />
        </div>
        <h1 className="text-2xl font-black text-primary font-headline tracking-tight">
          {getHeaderTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Quick info chips or buttons tailored by Tab */}
        {activeTab !== "store" && (
          <button 
            onClick={() => setActiveTab("store")}
            className="flex items-center gap-1 px-3 py-1 bg-tertiary-container/10 text-tertiary rounded-full text-xs font-bold transition-colors hover:bg-tertiary-container/25"
          >
            <span className="material-symbols-outlined !text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            <span>{gemsBalance}</span>
          </button>
        )}

        {/* Breathing Quick button */}
        <button 
          onClick={onOpenBreathing}
          title="Box Breathing Exercise"
          className="material-symbols-outlined p-2 rounded-full text-primary hover:bg-primary/10 transition-colors active:scale-95 duration-200"
        >
          self_improvement
        </button>

        {activeTab === "history" ? (
          <button 
            onClick={() => setActiveTab("connect")}
            className="material-symbols-outlined p-2 rounded-full text-primary hover:bg-primary/10 transition-colors active:scale-95 duration-200"
          >
            settings
          </button>
        ) : (
          <button 
            onClick={() => setActiveTab("store")}
            className="material-symbols-outlined p-2 rounded-full text-primary hover:bg-primary/10 transition-colors active:scale-95 duration-200"
          >
            redeem
          </button>
        )}
      </div>
    </header>
  );
};
