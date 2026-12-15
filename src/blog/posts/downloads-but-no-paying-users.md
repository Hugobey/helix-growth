---
title: "Downloads but no paying users: it's probably not your paywall"
seoTitle: "Downloads but No Paying Users? Why It's Not Your Paywall"
description: "Lots of installs, few subscribers? Before you redesign the paywall, test three hypotheses: value proposition, activation and trigger."
slug: "downloads-but-no-paying-users"
category: "Monetization"
tags: ["downloads but no paying users", "app not converting", "app activation", "value proposition", "paywall trigger", "subscription apps"]
author: "Hugo Blanchart"
datePublished: "2026-12-16"
dateModified: "2026-12-19"
readingTime: "7 min read"
coverAlt: "A dotted funnel in a dark card: many install dots narrow down to two orange paying dots. Headline: 10,000 installs a month... a few dozen subscribers."
cover: "/blog/downloads-but-no-paying-users/cover.webp"
ogImage: "/blog/downloads-but-no-paying-users/og.jpg"
excerpt: "When installs don't turn into revenue, the paywall gets blamed first. Here are three hypotheses to test before you touch it."
---

<!-- block: takeaways -->
**Key takeaways**

- A low install-to-paid rate tells you there's a leak. It doesn't tell you where.
- Three hypotheses explain most of it: the value proposition doesn't land, users never reach value (weak activation), or the ask comes at the wrong moment or never (the trigger).
- The paywall is where the problem shows up. It's rarely where it starts.
- Each hypothesis has a different first check, and none of them starts with redesigning a screen.
- Pick one hypothesis, change one thing, and judge it on revenue per install, not on a single rate.
<!-- /block -->

**"We have 10,000 installs a month and a few dozen subscribers."**

I hear a version of this often.

The diagnosis is usually quick: "The paywall must be bad."

So the paywall gets a new layout, new copy, another pricing test.

Sometimes that's right.

Not often.

**A paywall is where a problem shows up. It's rarely where it starts.**

## Start with the funnel, not the screen

Think of the path as five steps: the first screen, the onboarding steps, first use, the offer, and coming back. That's how we frame it in [our methodology](/methodology).

A weak install-to-paid number can sit in any of them. A funnel gives you a rate. It doesn't tell you whether the screen is unclear, too early, or doing its job.

Before you test any hypothesis, rule out the boring one: make sure purchases actually work. Products load, purchases validate, and the subscription unlocks, on every platform and in every country you sell in.

It's dull. It's also the cheapest thing to rule out. The same goes for renewals: on Google Play, [a third of cancellations are billing failures](/blog/involuntary-churn-app-subscriptions), not decisions.

Then check how your paywall performs against the benchmark. If it's close to the median for your region, the paywall itself is less likely to be the problem. [I put the 2026 numbers in this article](/blog/good-paywall-conversion-rate).

If it's far below, keep reading. It might be the paywall. We'll get there.

For everything else, here are the three hypotheses I'd test.

## Hypothesis 1: the value proposition isn't landing

The first hypothesis: people don't understand or don't want what you promise.

They install, take one look, and leave. No paywall can fix that, because they never got near it.

### What it looks like

- A big drop on the first screens.
- Installs from one source (an ad, a store listing) behave very differently from another.
- What your store page or ad says is not what the first screen says.

In Adapty's onboarding data, about 10% of sessions end on the very first screen. I wrote about it in [the onboarding post](/blog/how-long-should-app-onboarding-be): the first screen costs you more than the twentieth.

Prose is a good example. [Its onboarding](/case-studies/prose) asked for personal information before the value was visible, and email capture was where people stopped. The new version improved onboarding conversion by 34% relative to the previous one, validated through an A/B test.

### First checks

- **1.** Exit rate on the first screen, split by acquisition source.
- **2.** Read your store listing and ad, then your first screen. Do they make the same promise?
- **3.** Ask five to ten recent installers who didn't convert one question: "What did you expect when you installed?"

If their answers don't match your promise, you've found the problem.

One more thing. A weak value proposition can't be rescued by paywall copy. At Perifit, the lesson was the opposite side of the same coin: if users are convinced of the value, they barely read what's on the paywall.

## Hypothesis 2: weak activation

The second hypothesis: people want it, but never reach a result.

They finish the onboarding. They tap around. They leave without ever feeling what your product does.

That's an activation problem. And it's decided early.

RevenueCat's State of Subscription Apps 2026 reports that [55% of all 3-day trial cancellations happen on day 0](https://www.revenuecat.com/state-of-subscription-apps). It also shows most trial starts happen on the day of install, from 78% in Productivity to nearly 90% in Business, with Health & Fitness at 82.1%.

The first session decides a lot. Users who don't try on day 0 rarely try later.

### What it looks like

- Users complete onboarding, then don't use the core feature.
- The first session ends before anyone gets a result. In our methodology: did they reach a result, or only finish a form?
- Retention curves fall steeply in the first days.

### First checks

- **1.** Define activation as one specific action by a deadline, for example "completed the first workout within 24 hours."
- **2.** Compare people who stay and pay with people who leave. Which early action separates them most?
- **3.** Check what share of new users reaches that action in their first session.
- **4.** Validate it. Nudge one group toward the action and compare outcomes for everyone you nudged, not only those who did it.

Be careful with the second check. Users who do more things also tend to be users who were going to stay anyway. That's correlation. The experiment in the fourth step is what tells you if it's causal.

And note: it's not an onboarding-length question. As I wrote in [Short VS long onboarding](/blog/how-long-should-app-onboarding-be), screen count is the wrong question. What matters is whether each step moves the user toward a result. I collected five onboardings that do this well in [how to build up tension and an aha moment in the onboarding](/blog/onboarding-aha-moment-examples).

## Hypothesis 3: the trigger is wrong

The third hypothesis: users got value, but the ask came at the wrong moment, or never came.

This one hides well, because it doesn't show up in your paywall conversion rate. That rate only counts the people who saw the paywall.

### It fails in two ways

- **Never seen.** In Adapty's State of Onboarding data, as quoted in the onboarding post, 94.7% of users who complete onboarding see a paywall within a day. Among those who leave early, it's 1.2%. Most of your exposure is decided before the paywall appears.
- **Seen at the wrong time.** Too early, and people haven't had enough experience to judge. Too late, and you're asking people who already decided to stay free.

At Perifit, the subscription arrived after several sessions, so many users never judged it. Looking at purchases by number of sessions, conversion peaked in a window and dropped for the heaviest free users. [Showing the paywall once users reached that window](/blog/paywall-exposure-vs-conversion-rate), outside the core experience, was what moved revenue.

A trigger isn't only timing. It's also a reason to act now. On [a major dating app](/case-studies/dating-app), the mechanic already in the product wasn't giving the audience that reason. A new monetization concept contributed to a +33% lift.

### First checks

- **1.** What share of new users sees the paywall in their first seven days?
- **2.** Chart purchases by number of sessions. Is there a window where conversion peaks?
- **3.** Is there a moment in the product where users feel what they're missing?

If most of your users never see the offer, you have a trigger problem. You may also have a model problem: whether free users should see an ask at all is the subject of [hard paywall vs freemium](/blog/hard-paywall-vs-freemium).

## How to tell which one you have

<!-- figure: diagnostic-grid -->

## What if it is the paywall?

Sometimes it is.

If a lot of people see it and the rate is far below the median for your region and category, look at the offer: price, plans, trial length, and the proof on the screen.

That's what we did at Perifit, too. We added social proof to the paywall. But the paywall optimizations that led to 2x MRR were mostly correlated with more of the right people seeing it, not with the screen itself.

The paywall is a fair suspect. It just shouldn't be the first one.

## Where to start

Here's the order I'd follow.

- **1. Rule out broken purchases.** Boring, fast, and the worst thing to miss.
- **2. Find where the funnel loses the most people.** First screen, steps, first use or the offer.
- **3. Pick the hypothesis the evidence points to.** Not the one that's easiest to fix.
- **4. Change one thing, and measure revenue per install and retention.** Not just one conversion rate.
- **5. Then look at your model.** If free users do nothing for you, it may be a [hard paywall](/blog/hard-paywall-vs-freemium) problem rather than a paywall problem.

If you'd rather run this as a proper diagnosis, here's [what a useful app growth audit should end with](/blog/app-growth-audit).

And don't solve this by buying more users. As I argued in [Marketing is dead. Long live the product.](/blog/product-led-growth-mobile-apps), more traffic into a leaky product just makes the leak more expensive.

<!-- block: faq -->
## FAQ: downloads but no paying users

### Why do I have downloads but no paying users?

Usually because users leave before reaching value, never reach the ask, or reach it at the wrong time. Test three things: whether your value proposition lands, whether users activate in the first session, and whether the paywall trigger shows up at the right moment.

### How do I know if my paywall is the problem?

Compare your view-to-paid rate with the benchmark for your region. In Adapty's 2026 data, the median is 2.75% in the US and 1.38% in Europe. If you're near it, look upstream before redesigning.

### What is a good download-to-paid conversion rate?

It depends on your model. In RevenueCat's 2026 data, hard-paywall apps convert a median 10.7% of downloads to paid by day 35, against 2.1% for freemium. Don't compare it with paywall view-to-paid rates, which use a different denominator.

### Should I buy more users to get more subscribers?

Not before you know where the funnel leaks. More traffic into the same leak raises your costs without raising your conversion. Fix activation and the trigger first, then scale acquisition.
<!-- /block -->

---

**Want a second pair of eyes on your funnel?**

That's what a [Growth Sprint](/growth-sprint) is for: about seven days to find where your app is losing growth potential, with a clear direction for the next 90 days. If you only want an outside read first, the [pricing page](/pricing) lists the one-day App Growth Review.

[Let's grow your app](https://cal.com/hugo-blanchart-j9iuha/20)
