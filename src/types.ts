/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Tab = "daily" | "nourish" | "tasks" | "history" | "connect" | "store" | "profile";

export interface MealLog {
  id: string;
  mealType: "Breakfast" | "Lunch" | "Dinner" | "Snacks";
  name: string;
  calories: number;
  timestamp: string; // ISO string or human relative
}

export interface SleepLog {
  id: string;
  durationHours: number;
  quality: "dissatisfied" | "neutral" | "satisfied" | "very_satisfied";
  timestamp: string;
}

export interface Intention {
  id: string;
  text: string;
  subtext: string;
  xp: number;
  completed: boolean;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  desc: string;
  cost: number;
  tag: "Premium" | "Discount" | "Badge";
  imageUrl: string;
  redeemed: boolean;
}

export interface Milestone {
  id: string;
  name: string;
  desc: string;
  unlockedText: string;
  icon: string;
  bgClass: string;
}

export interface ChatNotification {
  id: string;
  sender: "vitality" | "you" | "summary";
  time: string;
  type: "task" | "text" | "summary";
  message: string;
  subtext?: string;
  completed?: boolean;
  actionText?: string;
}
