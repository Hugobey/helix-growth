---
title: "A good paywall conversion rate is the wrong goal"
seoTitle: "What Is a Good Paywall Conversion Rate? 2026 Benchmarks"
description: "The median paywall converts 2.75% of viewers in the US and 1.38% in Europe. Here is what a good rate means, and why exposure often matters more."
slug: "good-paywall-conversion-rate"
category: "Paywall optimization"
tags: ["paywall conversion rate", "paywall benchmark", "paywall exposure", "revenue per install", "app monetization", "subscription apps"]
author: "Hugo Blanchart"
datePublished: "2026-12-14"
dateModified: "2026-12-19"
readingTime: "8 min read"
coverAlt: "The number 2.75% in huge type beside a grid of 400 dots with 11 highlighted in orange, next to the Adapty logo. Caption: Good rate? Wrong question. 11 of every 400 viewers pay."
cover: "/blog/good-paywall-conversion-rate/cover.webp"
ogImage: "/blog/good-paywall-conversion-rate/og.jpg"
excerpt: "Here is the benchmark, so you know where you stand. Then here is why hitting it may not move your revenue."
---

<!-- block: takeaways -->
**Key takeaways**

- In Adapty's 2026 data, the median US app converts 2.75% of paywall viewers to paid within 30 days. In Europe, the median is 1.38%.
- View-to-paid, trial-to-paid and download-to-paid are three different numbers. Never compare across them.
- A paywall conversion rate only measures the people who see the paywall. It says nothing about the ones who never do.
- Revenue comes from exposure, conversion and what each payer is worth. Most teams work on only one of the three.
- If you're already near the benchmark, look at who sees your paywall, and when, before you redesign it.
<!-- /block -->

The first question I get about a paywall is almost always the same.

**"Is our conversion rate good?"**

It's a fair question. Nobody wants to guess.

So the first half of this article answers it. You'll get the benchmark, and a way to check you're comparing the right numbers.

The second half is the part most benchmark pages skip.

At Perifit, the paywall conversion rate was already in line with industry standards for its category.

Redesigning the paywall would have been the obvious move.

It would also have been the wrong one.

**Knowing where you stand is useful. Obsessing over it is how teams spend a quarter polishing the wrong number.**

## The benchmark: what a good paywall conversion rate looks like

Start with the reference. Without it, you're guessing.

[Adapty's State of Paywalls 2026](https://adapty.io/state-of-paywalls/) covers more than 78,000 paywalls from over 30,000 App Store apps, with data from October 2025 to September 2026.

Its headline metric is view-to-paid: the share of people who see the paywall and pay within 30 days.

- **US median: 2.75%.**
- **Europe median: 1.38%.**
- **Top 10% of apps:** the entry point runs from 3.30% in MEA to 5.71% in Europe. Even the lowest of those is above the typical US app.

One step later in the funnel, Adapty reports a US median trial-to-paid rate of 26.2%. Health & Fitness converts the most trials in every region, from 19.8% in MEA to 33.3% in the US.

Here is how I'd read it.

If you're below the median for your region, it's worth a look.

If you're between the median and the top 10%, you're fine.

At 1.4% in Europe, you're in the middle of the pack. At 2.8% in Europe, you're doing very well. At 2.8% in the US, you're average.

Two caveats.

The data comes from apps that use Adapty. It's a very large sample, but it's not the whole market.

And a median tells you where the middle is. It doesn't tell you where your app should be. Price, plan mix, trial length and paywall type all move the number.

Use it as a reference. Not as a target.

## Check you're comparing the same number

Three different numbers get called "paywall conversion":

- **View-to-paid:** of the people who saw the paywall, how many paid. This is the Adapty benchmark above.
- **Trial-to-paid:** of the people who started a trial, how many ended up paying.
- **Download-to-paid:** of everyone who installed, how many paid. [RevenueCat's State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps) reports a median of 10.7% for hard-paywall apps and 2.1% for freemium, measured by day 35.

Put 2.75% next to 10.7% and you'll conclude something is badly broken.

It isn't. The denominators are different.

The time window matters too: 30 days, 35 days, 7 days. Write down yours before you compare anything.

And note that the download-to-paid gap is not the whole story either. I wrote about why in [hard paywall vs freemium: it's not a conversion question](/blog/hard-paywall-vs-freemium).

## A good rate can hide a weak exposure

Here's the problem with the benchmark.

A conversion rate is a ratio. The denominator is the people who saw the paywall.

It says nothing about the people who never got there.

I covered this in [the Perifit paywall exposure post](/blog/paywall-exposure-vs-conversion-rate). Paywall exposure is the share of your users who actually see the paywall.

And exposure is mostly decided before the paywall.

In Adapty's [State of Onboarding 2026](https://adapty.io/state-of-onboarding/), 94.7% of the users who complete onboarding see a paywall within a day. Among those who leave early, it's 1.2%.

So exposure is often an onboarding completion question, or a placement question. It is rarely a paywall design question.

Now look at two apps.

<!-- figure: exposure-math -->

Show me only the conversion rates and App B wins.

Show me the payers and App A wins by almost two to one.

App B's rate is close to the top-10% line for Europe. It would still be the weaker business.

## What happened at Perifit

Perifit is a connected fitness app. The product team had one goal: increase the paywall conversion rate.

The rate was already in line with industry standards for Health & Fitness apps.

Users could spend several sessions in the product before they ever met the subscription. Many never got to judge it.

So I stopped looking at the rate and looked at who saw the paywall.

We exposed newly acquired users only. Using Mixpanel, I linked purchases to the number of sessions, to find the window where conversion peaked. Then we showed the paywall at several touchpoints once users reached that threshold, outside the core experience.

We tracked guardrails: downloads, reviews, retention, MRR and premium penetration.

The paywall optimizations described in [the Perifit case study](/case-studies/perifit) led to 2x MRR. We also added social proof to the paywall.

But most of that increase was correlated with the number of paywall views, not with a higher conversion per view. Exposure did most of the work.

Nobody had to out-design a paywall that already converted well. More of the right people simply needed to see it.

## Revenue per install: the number to watch instead

If conversion rate is the wrong scoreboard, what's the right one?

Mine is revenue per install: the revenue generated by a cohort of installs, divided by the number of installs, at a fixed day such as day 14 or day 30.

Roughly, it's three things multiplied:

**Share who see the paywall × view-to-paid conversion × revenue per payer.**

That's why I like it. It combines the three levers in one number, so you can't "win" by moving one at the expense of the others.

A cheaper plan can lift your conversion rate and lower your revenue per install.

Showing the paywall earlier can lower your per-view conversion and raise your revenue.

Per-view conversion alone would have called both of those wrong.

Add retention next to it. A paywall that converts on day 0 and cancels on day 3 is not a win. And check why people cancel: on Google Play, [a third of cancellations are failed payments](/blog/involuntary-churn-app-subscriptions), not decisions. RevenueCat reports its revenue benchmarks the same way, per install at fixed days.

## When the conversion rate does deserve your attention

I'm not saying ignore the rate. It matters in three cases.

**You're well below the median for your region and category.** Then the paywall itself may be the problem: price, plans, trial, proof, or the value users saw before it.

**Nearly everyone who should see the paywall already does.** If exposure is close to its ceiling, conversion is the lever that's left.

**You changed price or plans.** Then check the rate, but judge the result on revenue per install and renewals.

And if you're going to raise exposure, do it carefully. Existing free users and early sessions can both hurt you. I covered where it goes wrong in [When more exposure is a bad idea](/blog/paywall-exposure-vs-conversion-rate).

## How to decide what to work on

Here's the sequence I'd follow.

- **1. Measure exposure.** Of the users you'd want to convert, what share sees the paywall in their first seven days?
- **2. Compare your view-to-paid rate** with the benchmark for your region.
- **3. Rate near or above the median, exposure low?** Start with exposure.
- **4. Rate far below the median, exposure high?** Work on the paywall, and on what users experienced before it. If you're not sure where the leak is, start with [downloads but no paying users](/blog/downloads-but-no-paying-users).
- **5. Judge every change on revenue per install and retention,** not on the rate.

Your access model also changes what "normal" looks like. A hard paywall and a freemium app should not be compared on the same line. That's the subject of [hard paywall vs freemium](/blog/hard-paywall-vs-freemium).

A benchmark tells you if you're in the truth. It doesn't tell you where the money is.

<!-- block: faq -->
## FAQ: paywall conversion rate

### What is a good paywall conversion rate?

In Adapty's State of Paywalls 2026, the median view-to-paid rate within 30 days is 2.75% for US apps and 1.38% for European apps. The top 10% of apps start between 3.30% and 5.71%, depending on the region. Compare yourself with your own region and category.

### Is paywall conversion the same as trial-to-paid conversion?

No. Paywall (view-to-paid) conversion counts people who saw the paywall and paid. Trial-to-paid counts people who started a trial and kept paying. Adapty's US median for trial-to-paid is 26.2%, a very different number.

### Should I increase exposure or conversion?

If your conversion rate is already near the benchmark, exposure is often the faster lever. Test it on new users first and track guardrails like reviews, retention and MRR. If your rate is far below the median, work on the paywall too.

### What is revenue per install?

It's the revenue from a cohort of installs divided by the number of installs, measured at a fixed day such as day 14 or day 30. It combines exposure, conversion and revenue per payer in a single number.
<!-- /block -->

---

**Where is your revenue leaking?**

If your paywall rate looks fine and revenue still doesn't move, that's the kind of question a [Growth Sprint](/growth-sprint) answers: about seven days, ending with a clear direction for the next 90 days. You can see how we work in our [methodology](/methodology), and what each engagement costs on the [pricing page](/pricing).

[Let's grow your app](https://cal.com/hugo-blanchart-j9iuha/20)
