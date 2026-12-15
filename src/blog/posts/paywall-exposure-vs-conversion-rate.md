---
title: "You don't always need to fix your paywall"
seoTitle: "Paywall Exposure vs Conversion Rate: Perifit Case Study"
description: "Your paywall conversion rate may already be good. How more exposure at the right moment grew revenue for Perifit, no redesign needed."
slug: "paywall-exposure-vs-conversion-rate"
category: "Paywall optimization"
tags: ["paywall conversion rate", "paywall exposure", "paywall optimization", "app monetization", "Perifit", "subscription apps"]
author: "Hugo Blanchart"
datePublished: "2026-12-03"
dateModified: "2026-12-19"
readingTime: "6 min read"
coverAlt: "Same paywall, different audience. New users meet it at the right moment. Existing free users are left alone."
cover: "/blog/paywall-exposure-vs-conversion-rate/cover.webp"
ogImage: "/blog/paywall-exposure-vs-conversion-rate/og.jpg"
excerpt: "The goal was a higher paywall conversion rate. But if 10% of eligible users ever see your paywall, optimizing its conversion rate might have a much smaller impact than increasing exposure."
---

<!-- block: takeaways -->
**Key takeaways**

- Paywall exposure is the share of your users who actually see the paywall.
- A paywall conversion rate only measures the people who see it, so it can hide a weak exposure.
- When your rate is already at industry standards, more exposure is often a faster lever than a redesign.
- Don't expose everyone: separate new from existing users, and link usage to payment to find the right moment.
- If users are convinced of the value, they barely read what's on the paywall.
<!-- /block -->

At [Perifit](/case-studies/perifit), a connected fitness app, the product team had a clear goal: increase the paywall conversion rate.

There was one problem. It was already good.

The rate was in line with [industry standards](/blog/good-paywall-conversion-rate) for Health & Fitness apps. Most teams would have redesigned the paywall anyway. New copy, a new layout, another pricing test.

I took a different route.

**I stopped looking at the rate and started looking at who was actually seeing the paywall.**

## What is paywall exposure?

Paywall exposure is the share of your users who actually see the paywall.

It answers a different question from your paywall conversion rate. Conversion asks: "Of the people who saw the paywall, how many continued?" Exposure asks: "How many of my users ever got to see it?"

Imagine two apps with the same paywall and the same conversion rate. In the first, most users see the paywall in their first days. In the second, only the few who stay long enough ever do. The rate is identical. The revenue is not.

<!-- figure: exposure -->

Exposure is also something you can design: who sees the paywall, when, and where in the product.

## A good paywall conversion rate can hide a weak exposure rate

A conversion rate is a ratio. It only tells you what happens to the people who see the screen.

It says nothing about the people who never get there.

At Perifit, users could spend several sessions inside the product before they ever met the subscription. A subscription that arrives that late is one many people never get to judge.

So the question changed. It was no longer "How do we make the paywall convert better?"

It became: **"How many of the right people actually see it?"**

Paywall revenue comes down to two things: how many people see it, and how many of them pay. Once you're already at the benchmark, improving the second is slow and uncertain. Improving the first can be much faster.

## The objection: don't ruin the experience for free users

Showing the paywall to more people means showing it to everyone, right?

That was exactly the team's fear. Perifit had a large base of free users who had never paid. Pushing a paywall in front of them meant risking a worse experience, and negative feedback or reviews. (Whether free users are an asset or a cost is its own question: see [hard paywall vs freemium](/blog/hard-paywall-vs-freemium).)

It's a fair concern. Putting the paywall in the onboarding wasn't a real option either.

So the real question wasn't whether to increase exposure. It was **who to expose, and when.**

## Step 1: separate new users from existing ones

Perifit had already split new and existing users into separate cohorts, to avoid mixing their intents. That setup made the whole approach possible.

We exposed newly acquired users only. Existing free users kept the experience they had.

Mixing a paid and a free audience is tricky. Trying to convert all of them at once is how you end up with unhappy users and a noisy test.

## Step 2: link usage to payment

Once the audience was clear, the next question was timing. When is a user ready to be asked?

Using Mixpanel, I looked at purchases against the number of sessions each user had completed. It was one of the biggest findings of the project.

Conversion wasn't flat. There was a window where it peaked, and it dropped sharply for the heaviest users.

That revealed two very different groups hiding behind the same "free user" label:

- **Users who hadn't tried the product enough yet.** They weren't saying no. Without enough experience, they didn't feel comfortable paying upfront.
- **Heavy users who would probably never pay.** They love the product, and they're happy with the free version.

I can't share the exact numbers, they belong to Perifit. But the pattern is what matters, and you can find yours in your own data.

The line between those two groups is thin. Show the paywall too early and people don't have enough experience to judge the value. Show it too late and you're asking people who have already decided to stay free.

<!-- figure: usage-curve -->

## Step 3: show the paywall outside the core experience, at the right moment

With the minimum usage threshold defined, we showed the paywall once users reached it. We placed it at different touchpoints in the app, not in the middle of the core experience.

The idea was simple: a user who has used the product enough to trust it should meet the paywall when they feel what they're missing. A bit of frustration, at the right moment, is a feature.

Exposure experiments carry real risk, so I tracked guardrails: downloads, review count and average rating, MRR, retention and premium penetration rate.

## The result: MRR doubled, mostly thanks to exposure

Revenue grew significantly: the paywall optimizations led to 2x MRR, as the [Perifit case study](/case-studies/perifit) shows.

We also added social proof to the paywall. But most of the increase was correlated with the number of paywall views, not with a higher conversion per view.

Nobody had to out-design a paywall that already converted well. More of the right people simply needed to see it.

## When more exposure is a bad idea

Exposure is not a free lunch.

When you mix a paid and a free audience, trying to convert all of them is tricky. At Perifit, exposure was both a good and a bad idea at the same time:

- **Good** for new users who hadn't tried the product enough.
- **Bad** for committed free users who would never pay.

That's why the cohort and the usage threshold matter. Without them, exposure is just a bigger version of the same problem.

## Where to start if you run a subscription app

If your paywall conversion rate is already at industry standards, start with exposure. It's probably the easiest lever, and the one with the most effect, rather than chasing a perfect conversion rate. Not sure where you stand? [Here are the 2026 benchmarks by region](/blog/good-paywall-conversion-rate).

Here's the sequence I'd follow:

- Check how many of your users actually see the paywall.
- Look at purchases by number of sessions to find where conversion peaks and where heavy free users begin.
- Test on new users first.
- Watch your guardrails: downloads, reviews, retention, MRR and premium penetration.

And if the problem is wider than the paywall, start with [downloads but no paying users](/blog/downloads-but-no-paying-users). Exposure is one of three hypotheses worth testing.

## What's written on your paywall matters less than you think

Paywall copy, pricing and layout matter. I've spent plenty of time on all three.

But here's what the Perifit project taught me:

**If users are convinced of the value, they won't pay much attention to what's written on the paywall.**

The job is to get users to that conviction, and to make sure they meet the paywall right then. Five apps that build up to that moment well are in [how to build up tension and an aha moment in the onboarding](/blog/onboarding-aha-moment-examples). It's the same logic as [product-led growth](/blog/product-led-growth-mobile-apps): the product makes the case before the paywall asks.

Finding that moment in your own data is the core of a [Growth Sprint](/growth-sprint).

<!-- block: faq -->
## FAQ: paywall exposure and conversion rate

### What is paywall exposure?

It is the share of your users who actually see the paywall. A paywall conversion rate only measures what happens after they see it, so two apps with the same rate can earn very different revenue.

### Should I increase my paywall exposure or my paywall conversion rate?

If your conversion rate is already at industry standards, more exposure is probably the easiest lever with the most effect. At Perifit, the revenue increase was mostly correlated with more paywall views.

### Will showing the paywall more hurt my reviews and retention?

It can if you expose existing free users or show it too early. At Perifit, we exposed newly acquired users only and tracked downloads, reviews, retention, MRR and premium penetration.

### When should I show the paywall?

When users have had enough experience to judge the product. Look at purchases by number of sessions to find where conversion peaks and where heavy free users, who won't pay, begin.
<!-- /block -->

---

**Is your paywall already good, but revenue isn't moving?**

[Let's grow your app](https://cal.com/hugo-blanchart-j9iuha/20)
