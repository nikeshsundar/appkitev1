import { A, Callout, KeyTakeaways } from "@/components/blog/prose";
import type { PostMeta } from "./types";

export const meta: PostMeta = {
  slug: "rating-velocity-explained",
  title: "Rating velocity: the most honest growth signal on the App Store",
  seoTitle: "Rating velocity: the best public app growth signal",
  description:
    "Downloads and revenue are private, but rating counts are public. Here is how to turn daily rating counts into a reliable growth signal, and where it breaks down.",
  date: "2026-11-30",
  readingMinutes: 6,
  category: "Signals",
  keywords: ["App Store ratings", "rating velocity", "estimate app downloads", "App Store growth signal", "app market research"],
  cover: "bars",
};

export default function Content() {
  return (
    <>
      <p>
        If you want to know how fast a competitor&rsquo;s app is growing, the honest answer is that you can&rsquo;t
        know exactly. Apple doesn&rsquo;t publish downloads or revenue for apps you don&rsquo;t own, and third-party
        estimates can be far off for small apps. What you <em>can</em> see is the number of ratings on every listing.
        Measured over time, that number becomes one of the most useful signals available.
      </p>

      <KeyTakeaways
        items={[
          "Rating velocity is the number of new ratings an app gains per day.",
          "It is a relative signal: compare an app with its own past and with similar apps, not with raw download numbers.",
          "Smooth it over seven days to remove day-to-day noise.",
          "Watch for review prompts, featuring and resets, which distort it.",
        ]}
      />

      <h2 id="definition">What rating velocity is</h2>
      <p>
        Rating velocity is simply the change in an app&rsquo;s total rating count over a period, divided by the length
        of that period. If an app had 1,200 ratings last Monday and 1,900 this Monday, it gained 700 ratings in seven
        days, a velocity of 100 per day.
      </p>
      <p>
        The total count on its own is a lagging, cumulative number. It tells you how much an app has grown over its
        whole life. The velocity tells you how much it is growing <strong>right now</strong>, which is what matters when
        you are looking for opportunities.
      </p>

      <h2 id="why-it-works">Why it works as a proxy</h2>
      <p>
        Only a small share of people who download an app ever rate it, and that share varies between apps. So rating
        counts don&rsquo;t convert neatly into downloads. But for a given app, the share tends to stay fairly stable
        from week to week. That means when velocity doubles, it is a reasonable bet that new users roughly doubled too.
      </p>
      <p>
        This is why rating velocity is best used as a <strong>relative</strong> signal:
      </p>
      <ul>
        <li>An app compared with its own history: is it accelerating or slowing down?</li>
        <li>An app compared with peers in the same category and price model.</li>
        <li>A whole category compared with last quarter: is demand growing?</li>
      </ul>

      <h2 id="measure">How to measure it well</h2>
      <ol>
        <li>
          <strong>Sample daily, at the same time.</strong> Irregular sampling creates fake spikes.
        </li>
        <li>
          <strong>Use a 7-day rolling window.</strong> Weekdays and weekends behave differently for most apps; a weekly
          window cancels that out.
        </li>
        <li>
          <strong>Compute acceleration.</strong> Divide this week&rsquo;s velocity by last week&rsquo;s. Above 1 means
          the app is speeding up. This ratio is often more useful than the velocity itself.
        </li>
        <li>
          <strong>Stay in one storefront.</strong> Rating counts are per country. Mixing storefronts mixes very
          different audiences.
        </li>
      </ol>

      <Callout title="A worked example (illustrative numbers)">
        App A gains 40 ratings a day, steady for a month. App B gains 15 a day, but was at 5 a day three weeks ago. App A
        is bigger; App B is the one breaking out. A velocity chart makes this obvious in a second, while a top chart would
        rank App A higher every day.
      </Callout>

      <h2 id="distortions">What distorts it</h2>
      <ul>
        <li>
          <strong>Rating prompts.</strong> When a developer adds or changes an in-app rating prompt, velocity can jump
          without any change in users. Look for a sudden step that coincides with an update.
        </li>
        <li>
          <strong>Featuring and press.</strong> Being featured by Apple or covered by a big outlet creates a spike that
          usually fades. Wait to see whether a new, higher baseline holds afterwards.
        </li>
        <li>
          <strong>Rating resets.</strong> Developers can reset their summary rating with a new version. Treat a sudden
          drop to a small count as a reset, not a collapse.
        </li>
        <li>
          <strong>Very small numbers.</strong> Going from 2 to 6 ratings a day is a 3&times; jump but tells you little.
          Set a minimum, such as 100 new ratings in 30 days, before trusting the trend.
        </li>
      </ul>

      <h2 id="combine">Combine it with other signals</h2>
      <p>
        Rating velocity is strongest when it agrees with something else: a climbing category rank, a faster release
        cadence, or listing changes that suggest the developer is investing. We cover how to read those together in{" "}
        <A href="/blog/how-to-spot-breakout-ios-apps">How to spot a breakout iOS app before it peaks</A>.
      </p>
    </>
  );
}
