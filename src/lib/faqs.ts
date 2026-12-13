import { BRAND } from "./brand";

/** FAQ shown on the home page, also published as FAQPage structured data for search engines. */
export const FAQS = [
  {
    q: "Where does the data come from?",
    a: "We collect publicly available App Store data, including app metadata, chart rankings, rating counts and prices, and snapshot it daily. Over time this builds a historical dataset you can't get from a single look at the store.",
  },
  {
    q: "Do you show revenue and download estimates?",
    a: "Not yet, on purpose. Apple doesn't publish competitor revenue or downloads, and estimates are often far off. We focus on observable signals like rating velocity and rank movement. Estimates may come later, once we can make them reliable.",
  },
  {
    q: `How is ${BRAND.name} different from the big intelligence platforms?`,
    a: "They're built for enterprise teams with enterprise budgets. We're built for indie developers and small studios: a focused discovery workflow, simple pricing, and the questions you actually ask before building an app.",
  },
  {
    q: "Which stores and countries do you cover?",
    a: "We're starting with the iOS App Store, focused on the US storefront. More countries, and potentially Google Play, will follow based on what our users need most.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Plans are month-to-month or yearly, and you can cancel from your account at any time. The Free plan stays free.",
  },
  {
    q: "Will there be an API?",
    a: "Yes, it's on the roadmap for the Studio plan, so you can pipe app intelligence into your own tools, spreadsheets or AI agents.",
  },
];
