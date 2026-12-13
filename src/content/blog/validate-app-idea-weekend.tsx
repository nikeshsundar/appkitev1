import { A, Callout, KeyTakeaways } from "@/components/blog/prose";
import type { PostMeta } from "./types";

export const meta: PostMeta = {
  slug: "validate-app-idea-weekend",
  title: "Validate an app idea in a weekend, before you write any code",
  seoTitle: "How to validate an app idea in a weekend",
  description:
    "A two-day plan to test whether an iOS app idea has real demand: market research on Saturday, a landing page and real conversations on Sunday.",
  date: "2026-11-03",
  readingMinutes: 6,
  category: "Playbook",
  keywords: ["validate app idea", "app idea validation", "test app idea", "landing page validation", "indie hacker"],
  cover: "dots",
};

export default function Content() {
  return (
    <>
      <p>
        Building an app takes months. Finding out whether anyone wants it can take a weekend. The goal of validation
        isn&rsquo;t to prove your idea is good; it is to find out quickly and cheaply if it is <em>not</em>, so you can
        move on before you have invested too much to let go.
      </p>

      <KeyTakeaways
        items={[
          "Saturday: check the market. Are people already using and paying for apps like this?",
          "Sunday: check the message. Will strangers give you their email for it?",
          "Decide in advance what result counts as a pass, so you can't talk yourself into it.",
        ]}
      />

      <h2 id="saturday">Saturday: research the market</h2>
      <h3>Morning: find the competition</h3>
      <p>
        Search the App Store the way your users would. Use different phrasings, and note what autocomplete suggests,
        because those suggestions reflect what people actually search for. List the top apps that come up.
      </p>
      <p>
        No competition at all is usually a warning, not good news. It often means there is no demand. A few existing
        apps with real users is a much better sign.
      </p>

      <h3>Afternoon: measure demand and gaps</h3>
      <p>For the main competitors, check:</p>
      <ul>
        <li>
          Are they growing? Rating counts that rise week to week are a good sign; see{" "}
          <A href="/blog/rating-velocity-explained">rating velocity</A>.
        </li>
        <li>Do they charge money, and do reviews suggest people happily pay?</li>
        <li>What do low-star reviews complain about again and again?</li>
      </ul>
      <p>
        By the end of Saturday you should be able to write one sentence: &ldquo;People who ___ use apps like ___, but
        they are frustrated by ___.&rdquo; If you can&rsquo;t fill in the blanks, the idea needs more work. Our{" "}
        <A href="/blog/find-underserved-app-store-niches">niche framework</A> goes deeper on this step.
      </p>

      <h2 id="sunday">Sunday: test the message</h2>
      <h3>Morning: build a one-page site</h3>
      <p>Keep it simple. It needs four things:</p>
      <ol>
        <li>A headline that names the frustration you found on Saturday</li>
        <li>Three short points on how your app solves it</li>
        <li>A mockup or a few sketches; it doesn&rsquo;t need to be real</li>
        <li>An email signup: &ldquo;Get early access&rdquo;</li>
      </ol>

      <h3>Afternoon: put it in front of people</h3>
      <p>
        Share it where your users already gather: a subreddit, a forum, a Discord or a Facebook group. Don&rsquo;t
        spam; explain that you are exploring an idea and ask for honest feedback. Reply to every comment. The
        conversations are often more valuable than the signups.
      </p>

      <Callout title="Set your pass mark before you start">
        For example: &ldquo;If 100 people visit and at least 10 sign up, I&rsquo;ll keep going.&rdquo; Writing the
        number down first stops you from explaining away a weak result.
      </Callout>

      <h2 id="read-results">Reading the results</h2>
      <ul>
        <li>
          <strong>Strong signups and specific questions</strong> (&ldquo;Will it work with my Apple Watch?&rdquo;): a
          real signal. Start building the smallest version.
        </li>
        <li>
          <strong>Polite interest but few signups:</strong> the problem may be real but your angle isn&rsquo;t landing.
          Rewrite the headline and try again.
        </li>
        <li>
          <strong>Silence:</strong> it is not a failure, it is a weekend saved. Go back to your list of niches.
        </li>
      </ul>
      <p>
        If the idea passes, keep your waitlist warm: send a short update every couple of weeks while you build. These
        people are your first users, your first reviewers and your launch-day audience. And when you are ready to price
        the app, read <A href="/blog/subscription-vs-one-time-pricing-indie-apps">how to price your indie iOS app</A>.
      </p>
    </>
  );
}
