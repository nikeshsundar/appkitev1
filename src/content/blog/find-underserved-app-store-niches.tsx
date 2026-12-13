import { BRAND } from "@/lib/brand";
import { A, Callout, KeyTakeaways } from "@/components/blog/prose";
import type { PostMeta } from "./types";

export const meta: PostMeta = {
  slug: "find-underserved-app-store-niches",
  title: "How to find an underserved App Store niche: a 5-step framework",
  seoTitle: "How to find an underserved App Store niche (5 steps)",
  description:
    "Demand without good supply is where indie apps win. A step-by-step framework for finding App Store niches with real users and weak competition.",
  date: "2026-11-21",
  readingMinutes: 8,
  category: "Playbook",
  keywords: ["App Store niche", "underserved app ideas", "app idea research", "low competition app categories", "indie developer"],
  cover: "grid",
};

export default function Content() {
  return (
    <>
      <p>
        Most indie apps don&rsquo;t fail because they are badly built. They fail because they launch into a market that
        is either empty (no one wants it) or crowded (everyone wants it, and ten good apps already serve them). The sweet
        spot is a niche with <strong>clear demand and weak supply</strong>: people are searching, downloading and
        paying, but the apps they find are old, clumsy or missing something important.
      </p>
      <p>Here is the five-step framework we use to find those niches.</p>

      <KeyTakeaways
        items={[
          "Start from demand you can observe, not from an idea you like.",
          "Weak supply looks like old apps, low ratings, stale updates and repeated complaints.",
          "One-star and three-star reviews are the best source of product requirements.",
          "A good niche can be served by one person in a few months.",
        ]}
      />

      <h2 id="step-1">Step 1: Find demand you can see</h2>
      <p>
        Start with evidence that people want something. Good sources include apps that are{" "}
        <A href="/blog/rating-velocity-explained">gaining ratings quickly</A>, categories whose charts are moving,
        and searches that autocomplete in the App Store search bar. Each of these shows real behavior, not opinions.
      </p>
      <p>
        Write down the <em>job</em> behind each signal, not the app. &ldquo;Track my dog&rsquo;s medication&rdquo; is
        a job; &ldquo;a pet app&rdquo; is not.
      </p>

      <h2 id="step-2">Step 2: Map the supply</h2>
      <p>For each job, list the top ten or so apps that serve it and note, for each one:</p>
      <ul>
        <li>When it was last updated</li>
        <li>Its average rating and total number of ratings</li>
        <li>Its price model: free, paid, subscription or ads</li>
        <li>Whether it looks and feels current on the latest iOS</li>
      </ul>
      <p>
        A spreadsheet is enough. Patterns appear quickly: a niche where the leading apps haven&rsquo;t been updated in a
        year, or where the best-rated app has only a few hundred ratings, is a niche with room.
      </p>

      <h2 id="step-3">Step 3: Mine the complaints</h2>
      <p>
        Read the one-, two- and three-star reviews of the leading apps. Five-star reviews tell you what to keep;
        low-star reviews tell you what to build. Look for complaints that repeat across several apps, such as:
      </p>
      <ul>
        <li>&ldquo;Too many ads&rdquo; or &ldquo;everything is behind a paywall&rdquo;</li>
        <li>&ldquo;No widget&rdquo;, &ldquo;no Apple Watch app&rdquo;, &ldquo;doesn&rsquo;t sync&rdquo;</li>
        <li>&ldquo;Used to be great before the last update&rdquo;</li>
      </ul>

      <Callout title="Three-star reviews are underrated">
        People who leave three stars usually like the idea of the app and explain exactly what stops them from loving
        it. That is a ready-made product spec.
      </Callout>

      <h2 id="step-4">Step 4: Score the opportunity</h2>
      <p>Give each niche a quick 1 to 5 score on four questions:</p>
      <ol>
        <li>
          <strong>Demand:</strong> is usage visibly growing?
        </li>
        <li>
          <strong>Supply gap:</strong> are the existing apps weak, old or badly rated?
        </li>
        <li>
          <strong>Willingness to pay:</strong> do people already pay for apps here? (See{" "}
          <A href="/blog/subscription-vs-one-time-pricing-indie-apps">our guide to pricing</A>.)
        </li>
        <li>
          <strong>Fit:</strong> can you build something clearly better within a few months?
        </li>
      </ol>
      <p>
        Don&rsquo;t overthink the numbers. The scoring exists to make you compare niches side by side instead of falling
        for the first idea that excites you.
      </p>

      <h2 id="step-5">Step 5: Validate before you build</h2>
      <p>
        Take the top one or two niches and test them cheaply: a landing page, a short post in a community where your
        users gather, a waitlist. If no one bites, you have lost a weekend instead of six months. We describe this
        process in <A href="/blog/validate-app-idea-weekend">Validate an app idea in a weekend</A>.
      </p>

      <h2 id="patterns">Niche patterns that often work for indies</h2>
      <ul>
        <li>
          <strong>A general app, focused:</strong> a habit tracker for a specific condition, a budget app for
          freelancers.
        </li>
        <li>
          <strong>An old favorite, modernized:</strong> a well-loved app that hasn&rsquo;t kept up with widgets, Live
          Activities or new devices.
        </li>
        <li>
          <strong>A web tool, made native:</strong> something people do in a browser today that is better on a phone.
        </li>
      </ul>
      <p>
        {BRAND.name} is designed around exactly this workflow: spotting demand, mapping supply and tracking a niche over
        time. <A href="/#cta">Join the waitlist</A> if you want to try it early.
      </p>
    </>
  );
}
