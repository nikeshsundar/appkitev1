import {
  Brain,
  Camera,
  Dumbbell,
  Languages,
  Leaf,
  Moon,
  Music,
  PawPrint,
  Timer,
  Utensils,
  Wallet,
  BookOpen,
  Plane,
  Palette,
  type LucideIcon,
} from "lucide-react";

/**
 * ILLUSTRATIVE SAMPLE DATA for the landing-page mockups only.
 * App names and numbers are invented. Replace with real data from the
 * data pipeline once it exists.
 */

export type Category =
  | "Health"
  | "Productivity"
  | "Finance"
  | "Education"
  | "Lifestyle"
  | "Photo";

export type SampleApp = {
  id: string;
  name: string;
  category: Category;
  icon: LucideIcon;
  /** Two CSS colors for the icon gradient */
  tint: [string, string];
  launchedDaysAgo: number;
  /** Ratings gained over the last 14 days */
  ratingsGained: number;
  rank: number;
  rankChange: number;
  model: "Subscription" | "Freemium" | "Paid";
  price: string;
  /** 14 daily points of cumulative rating count, used for sparklines */
  spark: number[];
};

export const SAMPLE_APPS: SampleApp[] = [
  {
    id: "driftsleep",
    name: "Driftsleep",
    category: "Health",
    icon: Moon,
    tint: ["#6d5dfc", "#2b1f8f"],
    launchedDaysAgo: 34,
    ratingsGained: 2840,
    rank: 12,
    rankChange: 131,
    model: "Subscription",
    price: "$7.99/mo",
    spark: [2, 3, 3, 5, 7, 8, 12, 15, 19, 26, 33, 41, 52, 64],
  },
  {
    id: "tallyo",
    name: "Tallyo Budget",
    category: "Finance",
    icon: Wallet,
    tint: ["#3ee6a8", "#0f7a5a"],
    launchedDaysAgo: 61,
    ratingsGained: 1920,
    rank: 27,
    rankChange: 88,
    model: "Freemium",
    price: "$4.99",
    spark: [4, 5, 6, 6, 8, 10, 11, 14, 16, 21, 25, 30, 34, 41],
  },
  {
    id: "liftlog",
    name: "Liftlog",
    category: "Health",
    icon: Dumbbell,
    tint: ["#ff7a59", "#a3301a"],
    launchedDaysAgo: 18,
    ratingsGained: 1310,
    rank: 44,
    rankChange: 203,
    model: "Subscription",
    price: "$9.99/mo",
    spark: [1, 1, 2, 2, 3, 5, 6, 9, 12, 15, 19, 24, 28, 33],
  },
  {
    id: "lingoloop",
    name: "Lingo Loop",
    category: "Education",
    icon: Languages,
    tint: ["#ffc857", "#b3611a"],
    launchedDaysAgo: 75,
    ratingsGained: 980,
    rank: 63,
    rankChange: 41,
    model: "Subscription",
    price: "$12.99/mo",
    spark: [8, 9, 9, 10, 12, 13, 13, 15, 17, 18, 20, 22, 23, 25],
  },
  {
    id: "focusfox",
    name: "Focusfox",
    category: "Productivity",
    icon: Timer,
    tint: ["#ff9f6b", "#c2410c"],
    launchedDaysAgo: 22,
    ratingsGained: 760,
    rank: 38,
    rankChange: 96,
    model: "Paid",
    price: "$2.99",
    spark: [1, 2, 2, 3, 4, 4, 6, 7, 9, 11, 12, 14, 17, 19],
  },
  {
    id: "fernly",
    name: "Fernly",
    category: "Lifestyle",
    icon: Leaf,
    tint: ["#7ee08a", "#1f6b3a"],
    launchedDaysAgo: 49,
    ratingsGained: 640,
    rank: 71,
    rankChange: 57,
    model: "Freemium",
    price: "$3.99",
    spark: [3, 3, 4, 5, 5, 6, 7, 8, 9, 10, 12, 13, 15, 16],
  },
  {
    id: "mindmint",
    name: "Mindmint",
    category: "Health",
    icon: Brain,
    tint: ["#c084fc", "#6b21a8"],
    launchedDaysAgo: 120,
    ratingsGained: 1480,
    rank: 19,
    rankChange: 12,
    model: "Subscription",
    price: "$6.99/mo",
    spark: [20, 21, 23, 24, 26, 27, 29, 31, 32, 34, 35, 37, 39, 41],
  },
  {
    id: "snapcal",
    name: "Snapcal",
    category: "Health",
    icon: Utensils,
    tint: ["#fb7185", "#9f1239"],
    launchedDaysAgo: 9,
    ratingsGained: 540,
    rank: 88,
    rankChange: 311,
    model: "Subscription",
    price: "$5.99/mo",
    spark: [0, 0, 1, 1, 2, 3, 4, 5, 7, 8, 10, 11, 13, 14],
  },
  {
    id: "pawsome",
    name: "Pawsome Diary",
    category: "Lifestyle",
    icon: PawPrint,
    tint: ["#fdba74", "#9a3412"],
    launchedDaysAgo: 140,
    ratingsGained: 310,
    rank: 102,
    rankChange: 8,
    model: "Freemium",
    price: "$2.99",
    spark: [10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16],
  },
  {
    id: "inkwell",
    name: "Inkwell Notes",
    category: "Productivity",
    icon: BookOpen,
    tint: ["#5b8cff", "#1e3a8a"],
    launchedDaysAgo: 82,
    ratingsGained: 1150,
    rank: 31,
    rankChange: 64,
    model: "Subscription",
    price: "$3.99/mo",
    spark: [6, 7, 8, 9, 11, 12, 14, 16, 18, 20, 23, 25, 27, 30],
  },
  {
    id: "lumacam",
    name: "Lumacam",
    category: "Photo",
    icon: Camera,
    tint: ["#22d3ee", "#0e7490"],
    launchedDaysAgo: 27,
    ratingsGained: 870,
    rank: 52,
    rankChange: 119,
    model: "Freemium",
    price: "$1.99",
    spark: [1, 2, 3, 4, 5, 6, 8, 10, 11, 13, 15, 18, 20, 22],
  },
  {
    id: "tripwise",
    name: "Tripwise",
    category: "Lifestyle",
    icon: Plane,
    tint: ["#60a5fa", "#1d4ed8"],
    launchedDaysAgo: 160,
    ratingsGained: 220,
    rank: 140,
    rankChange: -14,
    model: "Paid",
    price: "$4.99",
    spark: [18, 18, 19, 19, 19, 20, 20, 20, 21, 21, 21, 22, 22, 22],
  },
  {
    id: "hummix",
    name: "Hummix",
    category: "Education",
    icon: Music,
    tint: ["#f472b6", "#9d174d"],
    launchedDaysAgo: 44,
    ratingsGained: 590,
    rank: 77,
    rankChange: 72,
    model: "Subscription",
    price: "$8.99/mo",
    spark: [2, 3, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 15, 16],
  },
  {
    id: "sketchly",
    name: "Sketchpad Pro",
    category: "Photo",
    icon: Palette,
    tint: ["#a78bfa", "#4c1d95"],
    launchedDaysAgo: 66,
    ratingsGained: 430,
    rank: 95,
    rankChange: 23,
    model: "Paid",
    price: "$6.99",
    spark: [5, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 12, 12, 13],
  },
];

export const CATEGORIES_MARQUEE = [
  "Health & Fitness",
  "Productivity",
  "Finance",
  "Education",
  "Photo & Video",
  "Lifestyle",
  "Utilities",
  "Graphics & Design",
  "Music",
  "Travel",
  "Food & Drink",
  "Social Networking",
  "Medical",
  "Business",
  "Entertainment",
  "Weather",
];

export function formatNumber(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : `${n}`;
}
