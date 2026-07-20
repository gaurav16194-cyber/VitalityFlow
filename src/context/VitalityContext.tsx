/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { Tab, MealLog, SleepLog, Intention, MarketplaceItem, Milestone, ChatNotification } from "../types";

interface VitalityContextProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  caloriesConsumed: number;
  waterConsumed: number;
  stepsCount: number;
  sleepHours: number;
  streakDays: number;
  gemsBalance: number;
  mealQuality: "High" | "Medium" | "Low";
  recoveryScore: number;
  intentions: Intention[];
  mealLogs: MealLog[];
  sleepLogs: SleepLog[];
  marketplaceItems: MarketplaceItem[];
  milestones: Milestone[];
  chatFeed: ChatNotification[];
  whatsappConnected: boolean;
  whatsappSyncLoading: boolean;
  whatsappQRScanned: boolean;
  whatsappAutomationSettings: {
    automatedReminders: boolean;
    weeklyDigest: boolean;
    smartSleepAlerts: boolean;
    frequency: "daily" | "weekly";
  };
  toggleIntention: (id: string) => void;
  incrementWater: () => void;
  syncSteps: () => void;
  logMeal: (mealType: MealLog["mealType"], name: string, calories: number) => void;
  logSleep: (hours: number, quality: SleepLog["quality"]) => void;
  redeemItem: (id: string) => boolean;
  connectWhatsApp: () => void;
  toggleAutomationSetting: (key: "automatedReminders" | "weeklyDigest" | "smartSleepAlerts") => void;
  setReportFrequency: (freq: "daily" | "weekly") => void;
  claimStreakReward: () => void;
  streakClaimed: boolean;
  successFeedback: string | null;
  setSuccessFeedback: (msg: string | null) => void;
  
  // Profile & Theme essentials
  height: number;
  setHeight: (h: number) => void;
  weight: number;
  setWeight: (w: number) => void;
  goal: string;
  setGoal: (g: string) => void;
  calorieGoal: number;
  setCalorieGoal: (g: number) => void;
  waterGoal: number;
  setWaterGoal: (g: number) => void;
  stepGoal: number;
  setStepGoal: (g: number) => void;
  sleepGoal: number;
  setSleepGoal: (g: number) => void;
  fullName: string;
  setFullName: (n: string) => void;
  theme: "light" | "dark";
  setTheme: (t: "light" | "dark") => void;
}

const VitalityContext = createContext<VitalityContextProps | undefined>(undefined);

export const VitalityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Tab Navigation
  const [activeTab, setActiveTab] = useState<Tab>(() => {
    const saved = localStorage.getItem("vf_active_tab");
    return saved ? (saved as Tab) : "daily";
  });

  useEffect(() => {
    localStorage.setItem("vf_active_tab", activeTab);
  }, [activeTab]);

  // 2. Metrics & Dynamic State
  const [waterConsumed, setWaterConsumed] = useState<number>(() => {
    const saved = localStorage.getItem("vf_water");
    return saved ? parseInt(saved, 10) : 3;
  });

  const [stepsCount, setStepsCount] = useState<number>(() => {
    const saved = localStorage.getItem("vf_steps");
    return saved ? parseInt(saved, 10) : 8420;
  });

  const [sleepHours, setSleepHours] = useState<number>(() => {
    const saved = localStorage.getItem("vf_sleep_hours");
    return saved ? parseInt(saved, 10) : 7;
  });

  const [streakDays, setStreakDays] = useState<number>(() => {
    const saved = localStorage.getItem("vf_streak");
    return saved ? parseInt(saved, 10) : 14;
  });

  const [gemsBalance, setGemsBalance] = useState<number>(() => {
    const saved = localStorage.getItem("vf_gems");
    return saved ? parseInt(saved, 10) : 1250;
  });

  const [streakClaimed, setStreakClaimed] = useState<boolean>(() => {
    return localStorage.getItem("vf_streak_claimed") === "true";
  });

  const [recoveryScore, setRecoveryScore] = useState<number>(() => {
    const saved = localStorage.getItem("vf_recovery_score");
    return saved ? parseInt(saved, 10) : 92;
  });

  const [mealQuality, setMealQuality] = useState<"High" | "Medium" | "Low">("High");

  const [successFeedback, setSuccessFeedback] = useState<string | null>(null);

  // Intentions (Daily Checklists)
  const [intentions, setIntentions] = useState<Intention[]>(() => {
    const saved = localStorage.getItem("vf_intentions");
    if (saved) return JSON.parse(saved);
    return [
      { id: "int_1", text: "Morning Meditation", subtext: "10 minutes of focus breathing", xp: 15, completed: false },
      { id: "int_2", text: "Hydration Ritual", subtext: "Drink 500ml before lunch", xp: 10, completed: false },
      { id: "int_3", text: "Evening Stretching", subtext: "Release tension from the day", xp: 20, completed: false },
    ];
  });

  // Food logs
  const [mealLogs, setMealLogs] = useState<MealLog[]>(() => {
    const saved = localStorage.getItem("vf_meal_logs");
    if (saved) return JSON.parse(saved);
    return [
      { id: "meal_1", mealType: "Lunch", name: "Grilled Salmon Bowl", calories: 450, timestamp: "Today, 1:15 PM" },
      { id: "meal_2", mealType: "Breakfast", name: "Avocado Toast with Egg", calories: 380, timestamp: "Today, 8:30 AM" },
      { id: "meal_3", mealType: "Snacks", name: "Greek Yogurt with Berries", calories: 210, timestamp: "Today, 10:45 AM" },
    ];
  });

  // Sleep logs
  const [sleepLogs, setSleepLogs] = useState<SleepLog[]>(() => {
    const saved = localStorage.getItem("vf_sleep_logs");
    if (saved) return JSON.parse(saved);
    return [
      { id: "sleep_1", durationHours: 7, quality: "satisfied", timestamp: "Yesterday, 10:30 PM" },
    ];
  });

  // Marketplace items
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>(() => {
    const saved = localStorage.getItem("vf_store_items");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "item_1",
        name: "AI Nutrition Coach",
        desc: "Unlock personalized real-time dietary adjustments based on your metabolism.",
        cost: 2500,
        tag: "Premium",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4NHZ9uVaZ0SuHU4wFvBlVUGjJtglBTGYx8t10Fl-4lPYONc5IwfnXWjA7cFl7YnC_ay9V0_SHOcvWuL7k5sDUW2smQJhYuOsCZj_h3SeAs8fhnm4IKhmjDc_RyX1dvj8JEFry-NFy0H1-ZuwSTUfN-dT-udbR8s_RA2_AaZBAY2CqK-dLvwVi6xASFsAM_MvPEHop_OC9WQb92NCla4aV3PY4EQVlyhAVa9uMok07vQ5i_UwCYA0RFaziOjsIaQDSA5ttROfVlRXo",
        redeemed: false,
      },
      {
        id: "item_2",
        name: "Yoga Studio Pass",
        desc: "Get 50% off a monthly membership at any partner Zen-Flow studio locations.",
        cost: 800,
        tag: "Discount",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQYBnH8K-KCb2iDlm3jOma5evEyvElcSx1j4q89KCgCHh_2aE95reboMfF_L1PG8suUkK7gw6j0qa-AgCBs8h_mPw0vziS9n66K1v2-VaXr8AieEbLhxywGWE33iwX34sG-AiiqwI8av2RD92gNfYlz03AXyKbnCOKGaSkjeRYBqi2nGy31bToG6BlaehfMFLbddC05lQkUK0syVVrZb0I026TxQO_4qo6odz2YTcThhi059ntMYRADTvn0z22pEHDQ_GCBdzteU2z",
        redeemed: false,
      },
      {
        id: "item_3",
        name: "Golden Pacer",
        desc: "A prestigious digital badge displayed on your public leaderboard profile.",
        cost: 150,
        tag: "Badge",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLDDvnDv3AEcxgStAwl1m7N8YeY3qctONgQsUPd265spD38USbK0lAwF1yPGFeBDYFGY6a4bW9Yeu5kWtCt-8c2KKZQbWmAoh77cWLTE5iKtdlO4kKbREiHA3_12I_LMmGIGjmZRQMJaDdeEFw-xpOvyY2oiVEPkJVoq5EKY5xU3ZO-nic8HuhY9GYcUXEL1fGnuIVDsHjU6wO13PX2BBpq62bthArvslZYTvnHiJF1kEzzlTCPo8MG5bRwwoQLJYMKYw98eF9Cl-W",
        redeemed: false,
      },
    ];
  });

  // Milestones
  const [milestones, setMilestones] = useState<Milestone[]>(() => {
    const saved = localStorage.getItem("vf_milestones");
    if (saved) return JSON.parse(saved);
    return [
      { id: "mile_1", name: "Marathoner Spirit", desc: "Completed 100km total walking distance in one month.", unlockedText: "Unlocked 2 days ago", icon: "directions_run", bgClass: "bg-primary-fixed text-primary" },
      { id: "mile_2", name: "Hydration Hero", desc: "Stayed within hydration targets for 7 consecutive days.", unlockedText: "Unlocked 5 days ago", icon: "water_drop", bgClass: "bg-secondary-fixed text-secondary" },
    ];
  });

  // WhatsApp Connectivity State
  const [whatsappConnected, setWhatsappConnected] = useState<boolean>(() => {
    return localStorage.getItem("vf_wa_connected") === "true";
  });
  const [whatsappSyncLoading, setWhatsappSyncLoading] = useState<boolean>(false);
  const [whatsappQRScanned, setWhatsappQRScanned] = useState<boolean>(() => {
    return localStorage.getItem("vf_wa_qr_scanned") === "true";
  });

  const [whatsappAutomationSettings, setWhatsappAutomationSettings] = useState(() => {
    const saved = localStorage.getItem("vf_wa_settings");
    if (saved) return JSON.parse(saved);
    return {
      automatedReminders: true,
      weeklyDigest: false,
      smartSleepAlerts: false,
      frequency: "daily" as "daily" | "weekly",
    };
  });

  // Chat notifications history feed
  const [chatFeed, setChatFeed] = useState<ChatNotification[]>(() => {
    const saved = localStorage.getItem("vf_chat_feed");
    if (saved) return JSON.parse(saved);
    return [
      { id: "chat_1", sender: "vitality", time: "09:00 AM", type: "task", message: "Good morning! Time to kickstart your hydration. 💧", subtext: "Action: Drink 500ml water to stay on track for your daily goal.", completed: true },
      { id: "chat_2", sender: "you", time: "09:12 AM", type: "text", message: "Completed" },
      { id: "chat_3", sender: "vitality", time: "01:30 PM", type: "text", message: "Lunchtime check-in! 🥗", subtext: `"A healthy outside starts from the inside."` },
      { id: "chat_4", sender: "summary", time: "08:00 PM", type: "summary", message: "Great Progress!", subtext: "You reached 92% of your targets today." },
      { id: "chat_5", sender: "vitality", time: "10:00 PM", type: "text", message: "Rest is essential. 🌙", subtext: "Ready to wind down? Logging your sleep helps us optimize your tomorrow." },
    ];
  });

  // Profile & Theme essentials
  const [height, setHeight] = useState<number>(() => {
    const saved = localStorage.getItem("vf_height");
    return saved ? parseInt(saved, 10) : 175;
  });

  const [weight, setWeight] = useState<number>(() => {
    const saved = localStorage.getItem("vf_weight");
    return saved ? parseInt(saved, 10) : 70;
  });

  const [goal, setGoal] = useState<string>(() => {
    const saved = localStorage.getItem("vf_goal");
    return saved ? saved : "Cardio Fitness";
  });

  const [calorieGoal, setCalorieGoal] = useState<number>(() => {
    const saved = localStorage.getItem("vf_calorie_goal");
    return saved ? parseInt(saved, 10) : 2000;
  });

  const [waterGoal, setWaterGoal] = useState<number>(() => {
    const saved = localStorage.getItem("vf_water_goal");
    return saved ? parseInt(saved, 10) : 8;
  });

  const [stepGoal, setStepGoal] = useState<number>(() => {
    const saved = localStorage.getItem("vf_step_goal");
    return saved ? parseInt(saved, 10) : 10000;
  });

  const [sleepGoal, setSleepGoal] = useState<number>(() => {
    const saved = localStorage.getItem("vf_sleep_goal");
    return saved ? parseInt(saved, 10) : 8;
  });

  const [fullName, setFullName] = useState<string>(() => {
    const saved = localStorage.getItem("vf_full_name");
    return saved ? saved : "Alex";
  });

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("vf_theme");
    return saved === "dark" ? "dark" : "light";
  });

  // Sync profile & theme state to local storage
  useEffect(() => {
    localStorage.setItem("vf_height", height.toString());
  }, [height]);

  useEffect(() => {
    localStorage.setItem("vf_weight", weight.toString());
  }, [weight]);

  useEffect(() => {
    localStorage.setItem("vf_goal", goal);
  }, [goal]);

  useEffect(() => {
    localStorage.setItem("vf_calorie_goal", calorieGoal.toString());
  }, [calorieGoal]);

  useEffect(() => {
    localStorage.setItem("vf_water_goal", waterGoal.toString());
  }, [waterGoal]);

  useEffect(() => {
    localStorage.setItem("vf_step_goal", stepGoal.toString());
  }, [stepGoal]);

  useEffect(() => {
    localStorage.setItem("vf_sleep_goal", sleepGoal.toString());
  }, [sleepGoal]);

  useEffect(() => {
    localStorage.setItem("vf_full_name", fullName);
  }, [fullName]);

  useEffect(() => {
    localStorage.setItem("vf_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Calculate calories consumed dynamically
  const caloriesConsumed = mealLogs.reduce((acc, log) => acc + log.calories, 0);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("vf_water", waterConsumed.toString());
  }, [waterConsumed]);

  useEffect(() => {
    localStorage.setItem("vf_steps", stepsCount.toString());
  }, [stepsCount]);

  useEffect(() => {
    localStorage.setItem("vf_sleep_hours", sleepHours.toString());
  }, [sleepHours]);

  useEffect(() => {
    localStorage.setItem("vf_streak", streakDays.toString());
  }, [streakDays]);

  useEffect(() => {
    localStorage.setItem("vf_gems", gemsBalance.toString());
  }, [gemsBalance]);

  useEffect(() => {
    localStorage.setItem("vf_streak_claimed", streakClaimed.toString());
  }, [streakClaimed]);

  useEffect(() => {
    localStorage.setItem("vf_recovery_score", recoveryScore.toString());
  }, [recoveryScore]);

  useEffect(() => {
    localStorage.setItem("vf_intentions", JSON.stringify(intentions));
  }, [intentions]);

  useEffect(() => {
    localStorage.setItem("vf_meal_logs", JSON.stringify(mealLogs));
  }, [mealLogs]);

  useEffect(() => {
    localStorage.setItem("vf_sleep_logs", JSON.stringify(sleepLogs));
  }, [sleepLogs]);

  useEffect(() => {
    localStorage.setItem("vf_store_items", JSON.stringify(marketplaceItems));
  }, [marketplaceItems]);

  useEffect(() => {
    localStorage.setItem("vf_milestones", JSON.stringify(milestones));
  }, [milestones]);

  useEffect(() => {
    localStorage.setItem("vf_wa_connected", whatsappConnected.toString());
  }, [whatsappConnected]);

  useEffect(() => {
    localStorage.setItem("vf_wa_qr_scanned", whatsappQRScanned.toString());
  }, [whatsappQRScanned]);

  useEffect(() => {
    localStorage.setItem("vf_wa_settings", JSON.stringify(whatsappAutomationSettings));
  }, [whatsappAutomationSettings]);

  useEffect(() => {
    localStorage.setItem("vf_chat_feed", JSON.stringify(chatFeed));
  }, [chatFeed]);

  // Adjust meal quality metric dynamically
  useEffect(() => {
    if (caloriesConsumed < 1200) {
      setMealQuality("Medium");
    } else if (caloriesConsumed > 2400) {
      setMealQuality("Medium");
    } else {
      setMealQuality("High");
    }
  }, [caloriesConsumed]);

  // Core Actions
  const toggleIntention = (id: string) => {
    try {
      setIntentions((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            const nextCompleted = !item.completed;
            if (nextCompleted) {
              // Add gems, trigger toast
              setGemsBalance((prevGems) => prevGems + item.xp);
              setSuccessFeedback(`Task Completed! Received +${item.xp} Gems`);

              // Add item completion notification in Chat Feed
              const now = new Date();
              const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
              setChatFeed((prevFeed) => [
                ...prevFeed,
                {
                  id: `chat_intent_${Date.now()}`,
                  sender: "you",
                  time: timeString,
                  type: "text",
                  message: `I completed "${item.text}"`
                }
              ]);
            }
            return { ...item, completed: nextCompleted };
          }
          return item;
        })
      );
    } catch (e) {
      console.error("Error toggling daily task", e);
    }
  };

  const incrementWater = () => {
    try {
      setWaterConsumed((prev) => {
        const next = Math.min(prev + 1, 12);
        if (next === 8) {
          setGemsBalance((prevGems) => prevGems + 100);
          setSuccessFeedback("Perfect Hydration Goal Achieved! Unlocked +100 Gems");
        } else {
          setSuccessFeedback("Hydration logged! 💧");
        }
        return next;
      });
    } catch (e) {
      console.error(e);
    }
  };

  const syncSteps = () => {
    try {
      setStepsCount((prev) => {
        if (prev >= 10000) {
          setSuccessFeedback("Steps already synchronized with sensor.");
          return prev;
        }
        // Sync up to 10000
        setGemsBalance((prevGems) => prevGems + 50);
        setSuccessFeedback("Steps Synchronized successfully! Unlocked +50 Gems 🚶");
        return 10000;
      });
    } catch (e) {
      console.error(e);
    }
  };

  const logMeal = (mealType: MealLog["mealType"], name: string, calories: number) => {
    try {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const newLog: MealLog = {
        id: `meal_${Date.now()}`,
        mealType,
        name,
        calories: Number(calories),
        timestamp: `Today, ${timeString}`,
      };
      setMealLogs((prev) => [newLog, ...prev]);
      setSuccessFeedback(`Logged meal successfully: ${name} (${calories} kcal)`);

      // Add to chat notifications
      setChatFeed((prevFeed) => [
        ...prevFeed,
        {
          id: `chat_meal_${Date.now()}`,
          sender: "you",
          time: timeString,
          type: "text",
          message: `Logged ${mealType}: ${name} (${calories} kcal)`
        }
      ]);
    } catch (e) {
      console.error(e);
    }
  };

  const logSleep = (hours: number, quality: SleepLog["quality"]) => {
    try {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const newLog: SleepLog = {
        id: `sleep_${Date.now()}`,
        durationHours: Number(hours),
        quality,
        timestamp: `Today, ${timeString}`,
      };
      setSleepLogs((prev) => [newLog, ...prev]);
      setSleepHours(hours);

      // Adjust recovery score dynamically
      let multiplier = 80;
      if (hours >= 7 && hours <= 9) multiplier = 90;
      if (quality === "very_satisfied") multiplier += 8;
      if (quality === "satisfied") multiplier += 4;
      if (quality === "neutral") multiplier += 1;
      const calculatedScore = Math.min(100, multiplier);
      setRecoveryScore(calculatedScore);

      setSuccessFeedback(`Night's rest saved! Sleep duration: ${hours} hours. Recovery Score: ${calculatedScore}%`);

      // Add to chat notifications
      setChatFeed((prevFeed) => [
        ...prevFeed,
        {
          id: `chat_sleep_${Date.now()}`,
          sender: "you",
          time: timeString,
          type: "text",
          message: `Logged sleep: ${hours} hours (${quality})`
        }
      ]);
    } catch (e) {
      console.error(e);
    }
  };

  const redeemItem = (id: string): boolean => {
    try {
      let success = false;
      setMarketplaceItems((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            if (item.redeemed) {
              setSuccessFeedback("This item has already been claimed.");
              return item;
            }
            if (gemsBalance < item.cost) {
              setSuccessFeedback("Insufficient balance. Complete more habits to earn Gems!");
              return item;
            }
            // Deduct points
            setGemsBalance((prevGems) => prevGems - item.cost);
            setSuccessFeedback(`Successfully redeemed ${item.name}! 🚀`);
            success = true;

            // If it is a Badge, add to milestones
            if (item.tag === "Badge") {
              const bgClass = item.name.includes("Pacer") ? "bg-tertiary-container text-on-tertiary-container" : "bg-primary-fixed text-primary";
              setMilestones((prevMilestones) => [
                {
                  id: `mile_unlocked_${Date.now()}`,
                  name: item.name,
                  desc: item.desc,
                  unlockedText: "Unlocked just now",
                  icon: "military_tech",
                  bgClass,
                },
                ...prevMilestones,
              ]);
            }

            return { ...item, redeemed: true };
          }
          return item;
        })
      );
      return success;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const connectWhatsApp = () => {
    try {
      if (whatsappConnected) return;
      setWhatsappSyncLoading(true);
      // Simulate Step 1 QR Sync delay (3s)
      setTimeout(() => {
        setWhatsappQRScanned(true);
        setTimeout(() => {
          setWhatsappConnected(true);
          setWhatsappSyncLoading(false);
          setSuccessFeedback("WhatsApp account connected successfully! 📱");
        }, 1500);
      }, 2000);
    } catch (e) {
      setWhatsappSyncLoading(false);
      console.error(e);
    }
  };

  const toggleAutomationSetting = (key: "automatedReminders" | "weeklyDigest" | "smartSleepAlerts") => {
    try {
      setWhatsappAutomationSettings((prev) => ({
        ...prev,
        [key]: !prev[key],
      }));
    } catch (e) {
      console.error(e);
    }
  };

  const setReportFrequency = (frequency: "daily" | "weekly") => {
    try {
      setWhatsappAutomationSettings((prev) => ({
        ...prev,
        frequency,
      }));
    } catch (e) {
      console.error(e);
    }
  };

  const claimStreakReward = () => {
    try {
      if (streakClaimed) return;
      setGemsBalance((prev) => prev + 50);
      setStreakClaimed(true);
      setSuccessFeedback("Daily streak claimed! Received +50 Gems 🏆");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <VitalityContext.Provider
      value={{
        activeTab,
        setActiveTab,
        caloriesConsumed,
        waterConsumed,
        stepsCount,
        sleepHours,
        streakDays,
        gemsBalance,
        mealQuality,
        recoveryScore,
        intentions,
        mealLogs,
        sleepLogs,
        marketplaceItems,
        milestones,
        chatFeed,
        whatsappConnected,
        whatsappSyncLoading,
        whatsappQRScanned,
        whatsappAutomationSettings,
        toggleIntention,
        incrementWater,
        syncSteps,
        logMeal,
        logSleep,
        redeemItem,
        connectWhatsApp,
        toggleAutomationSetting,
        setReportFrequency,
        claimStreakReward,
        streakClaimed,
        successFeedback,
        setSuccessFeedback,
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
        fullName,
        setFullName,
        theme,
        setTheme,
      }}
    >
      {children}
    </VitalityContext.Provider>
  );
};

export const useVitality = () => {
  const context = useContext(VitalityContext);
  if (!context) {
    throw new Error("useVitality must be used within a VitalityProvider");
  }
  return context;
};
