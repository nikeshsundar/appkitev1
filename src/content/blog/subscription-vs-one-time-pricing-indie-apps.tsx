import { A, Callout, KeyTakeaways } from "@/components/blog/prose";
import type { PostMeta } from "./types";

export const meta: PostMeta = {
  slug: "subscription-vs-one-time-pricing-indie-apps",
  title: "Subscription or one-time purchase? How to price your indie iOS app",
  seoTitle: "How to price an iOS app: subscription vs one-time",
  description:
    "Subscriptions, one-time purchases, freemium or lifetime deals: how to choose a pricing model for an indie iOS app by looking at what your niche already pays for.",
  date: "2026-11-12",
  readingMinutes: 7,
  category: "Pricing",
  keywords: ["iOS app pricing", "subscription vs one-time purchase", "indie app monetization", "freemium app", "lifetime purchase app"],
  cover: "steps",
};

export default function Content() {
  return (
    <>
      <p>
        Pricing is one of the few decisions that can double an app&rsquo;s revenue without writing a line of code, and
        one of the easiest to get wrong. Most indie developers pick a model based on what feels fair or what they read
        on social media. A better starting point is what your specific niche already accepts.
      </p>

      <KeyTakeaways
        items={[
          "Your niche has pricing norms. Learn them before you break them.",
          "Subscriptions fit apps with ongoing value: content, sync, data or services that cost you money.",
          "One-time purchases fit tools that are 'done' and used occasionally.",
          "Many successful indie apps offer both: a subscription plus a lifetime option.",
        ]}
      />

      <h2 id="models">The four common models</h2>
      <h3>Subscription</h3>
      <p>
        Users pay weekly, monthly or yearly. It gives predictable revenue and funds ongoing development. It works best
        when the app delivers value continuously: new content, cloud sync, AI features with running costs, or data that
        keeps changing.
      </p>
      <h3>One-time purchase</h3>
      <p>
        Either a paid download or a single in-app unlock. Users like it because it is simple, and it suits utilities
        that do one job well. The downside is that revenue depends on a constant stream of new users.
      </p>
      <h3>Freemium</h3>
      <p>
        A useful free version, with advanced features behind a paywall that is usually a subscription. Freemium widens
        the top of the funnel and lets the App Store&rsquo;s free charts work for you, but only a small share of users
        will ever convert.
      </p>
      <h3>Lifetime option</h3>
      <p>
        A one-time price alongside a subscription. It wins over subscription-averse users and brings in cash up front.
        Price it high enough, often several times the yearly price, that it doesn&rsquo;t cannibalize subscriptions.
      </p>

      <h2 id="research">Research what your niche pays for</h2>
      <p>Before deciding, look at the top apps in your niche and write down:</p>
      <ol>
        <li>Which model each one uses</li>
        <li>Their in-app purchase price points, which are listed on every App Store page</li>
        <li>Whether they offer a free trial, and how long</li>
        <li>What reviewers say about the price: &ldquo;worth every penny&rdquo; or &ldquo;another subscription?&rdquo;</li>
      </ol>
      <p>
        If every successful app in your category is a subscription and reviews don&rsquo;t complain, users there have
        accepted it. If reviews are full of subscription fatigue, a fair one-time price can be your competitive edge.
      </p>

      <Callout title="Price is part of your positioning">
        In a niche where every competitor is subscription-only, &ldquo;pay once, own it forever&rdquo; is a feature you
        can put in your screenshots. Find this kind of gap with the{" "}
        <A href="/blog/find-underserved-app-store-niches">niche framework</A>.
      </Callout>

      <h2 id="decide">A simple way to decide</h2>
      <ul>
        <li>
          <strong>Do you have ongoing costs per user</strong> (servers, AI calls, content)? Lean towards subscription.
        </li>
        <li>
          <strong>Will people use it daily for months?</strong> Subscription or freemium.
        </li>
        <li>
          <strong>Is it a tool used now and then</strong> (a converter, a scanner, a one-off planner)? One-time purchase.
        </li>
        <li>
          <strong>Is your audience vocal about subscriptions?</strong> Offer a lifetime option.
        </li>
      </ul>

      <h2 id="test">Test, then adjust</h2>
      <p>
        Your first price is a guess. Ship it, measure trial starts and conversion, and change one thing at a time. Raising
        prices is usually easier than it feels: if conversion barely drops, the old price was too low.
      </p>
      <p>
        Watching how competitors change their prices over time is another source of evidence. A competitor that raises
        prices and keeps growing has just run a free experiment for you, which is why we track{" "}
        <A href="/blog/how-to-spot-breakout-ios-apps">listing and price changes</A> alongside growth.
      </p>
    </>
  );
}
