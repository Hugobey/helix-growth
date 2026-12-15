---
title: "Hard paywall vs freemium: it's not a conversion question"
seoTitle: "Hard Paywall vs Freemium: How to Choose for Your App"
description: "Hard paywalls convert 5x better than freemium on paper. The real choice is whether free users bring retention, referrals or a growth loop."
slug: "hard-paywall-vs-freemium"
category: "Monetization"
tags: ["hard paywall vs freemium", "hard paywall", "freemium", "app monetization", "subscription apps", "revenue per install"]
author: "Hugo Blanchart"
datePublished: "2026-12-15"
dateModified: "2026-12-19"
readingTime: "7 min read"
coverAlt: "The Spotify, Duolingo and Strava app icons, each tagged Freemium, beside the headline: They went free. Should you?"
cover: "/blog/hard-paywall-vs-freemium/cover.webp"
ogImage: "/blog/hard-paywall-vs-freemium/og.jpg"
excerpt: "Hard paywalls win download-to-paid by a wide margin. That's the least interesting part of the decision."
---

<!-- block: takeaways -->
**Key takeaways**

- In RevenueCat's 2026 data, hard-paywall apps convert a median 10.7% of downloads to paid by day 35, against 2.1% for freemium.
- Revenue per install tells the same story: $2.32 against $0.27 at day 14.
- Year-one retention is nearly identical, but that measures people who already pay. It ignores free users.
- Freemium earns its place only if free users retain, bring other people, or feed a loop that makes the product or the brand bigger.
- If you can't point to one of those three, start with the hard paywall.
<!-- /block -->

Ask a subscription founder whether the paywall should come first and you'll hear two answers.

**"Hard paywall. Free users don't pay, and they cost you money."**

**"Freemium. Duolingo, Spotify, Strava. You need the top of the funnel."**

Both camps have a chart.

This time, one camp's chart is a lot taller.

Hard-paywall apps convert about five times better.

I still think that chart answers the wrong question.

**The model isn't the decision. What your free users do for you is.**

## What the data says: hard paywalls win on paper

Let's give the hard paywall its due. The numbers are not close.

[RevenueCat's State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps) reports that hard-paywall apps convert a median 10.7% of downloads to paid by day 35. For freemium apps, it's 2.1%.

The floor matters too. In [RevenueCat's write-up](https://www.revenuecat.com/blog/growth/hard-paywall-vs-freemium), the floor for hard paywalls (4.2%) is double the freemium median.

Revenue per install, at fixed days after install, says the same:

<!-- figure: rpi-by-model -->

If you asked me to bet on one model without knowing anything about your app, I'd bet on the hard paywall.

It's faster, more predictable and easier to measure.

So why isn't this a short article?

## Why the conversion gap doesn't settle it

Three reasons.

### 1. These numbers measure the people you let in.

A hard paywall shrinks the top of the funnel by design. A free version widens it. As growth advisor Phil Carter puts it in RevenueCat's piece: "You're just going to attract a much larger user base at the top of the funnel if you have a free version of your product." He names Spotify, Duolingo and Strava as apps that got big through freemium.

A per-install number can't see the installs, referrals and word of mouth you never got.

### 2. The retention number is about payers.

RevenueCat finds that year-one retention is nearly identical for both models. That sounds like a tie.

But it defines retention as a subscription-level metric, not a user-level one. It tells you how long paying subscribers stay.

It says nothing about the free users who never subscribed, and what they were worth.

### 3. Apps choose their model. Nobody assigned it.

This isn't a controlled test. Apps that solve an acute, immediate problem tend to pick hard paywalls. Apps with network effects tend to pick freemium.

RevenueCat itself says freemium "remains the right call when free users drive word of mouth, network effects, or long-term brand scale."

The data doesn't say hard paywalls are better. It says they win when the product doesn't need free users.

## Freemium isn't a pricing model. It's a bet on your free users

A free user is not free.

They cost you servers, support and, in AI apps, real inference costs. RevenueCat notes that many AI apps are offering less generous free tiers and shorter trials for exactly that reason.

So freemium is a bet that free users are worth more than they cost.

You win the bet in three ways.

## Three questions to ask about your free users

### 1. Do they come back?

A free user who returns is a future payer and an audience.

A free user who vanishes after a week is a cost.

Look at day-30 retention for free users, and at how many convert months later. This matters because day 35, the window used in most benchmarks, is short for a model whose whole premise is slow conversion.

If free users disappear before they'd ever have paid, you don't have freemium. You have a leak with a free tier.

### 2. Do they bring other people?

Referrals are the clearest case.

In [the product-led growth post](/blog/product-led-growth-mobile-apps), I wrote about Dropbox: a referral program that rewarded both sides with extra storage permanently increased signups by 60%, and 35% of daily signups came from referrals. That only works if non-paying users are allowed to refer.

Check what share of your installs come from invites or shares, and whether free users do the inviting.

If your free users share nothing, they won't bring anyone.

### 3. Do they feed a loop?

Some products get better, or cheaper to grow, because free users are there. A dating app needs people on the other side. A feed needs content. A marketplace needs both sides.

Ask a simple question: does my product work as well with 1,000 free users as with 1,000,000?

If the answer is yes, there's no loop.

A free user with none of the three is a cost. A free user with one of them can be your best acquisition channel.

## Two apps, the same move, opposite results

The strongest argument against copying anyone is Phil Carter's account in [that same RevenueCat piece](https://www.revenuecat.com/blog/growth/hard-paywall-vs-freemium) (published April 2026).

He helped two apps move from a hard paywall to freemium.

One saw a 75% increase in LTV per user. That came from a multistep paywall, plus some pricing and packaging changes.

The other saw a drop of more than 50% in subscriber conversion. They pulled the change after a couple of weeks.

Same strategy. Opposite outcome.

Remember the caveat: it's one advisor describing two apps, not a study.

But the lesson is clear. When you remove the hard gate, you rely entirely on the product to show ongoing value. If the free tier is too generous, nobody upgrades. If it's too tight, they leave before forming a habit.

Carter's own phrase for it: moving from a hard paywall to freemium is "like moving from playing checkers to playing chess."

## The middle path: free to try, not free forever

The choice isn't binary.

The winning app in Carter's story used a multistep paywall. The message changed from "you have to pay for this now" to "try the best version for seven days, then keep it if you want."

At Perifit, we didn't remove anything either. The app already had a large base of free users who had never paid. We left existing free users alone and exposed newly acquired users at a usage threshold, as I described in [the paywall exposure post](/blog/paywall-exposure-vs-conversion-rate).

Both are the same idea: decide who sees the ask and when, instead of choosing between "everyone, now" and "nobody, ever." Ideally, right after users reach their first result. I looked at how five apps build up to that moment in [how to build up tension and an aha moment in the onboarding](/blog/onboarding-aha-moment-examples).

It's also why per-view conversion is the wrong scoreboard for this decision. I explained that in [what a good paywall conversion rate really tells you](/blog/good-paywall-conversion-rate).

And remember that the apps that let you in first tend to arrive with demand. That was the finding in [the onboarding post](/blog/how-long-should-app-onboarding-be): TikTok can let you in first because everyone already wants in.

## How to decide: hard paywall or freemium?

Go with the hard paywall when:

- Your product solves an acute, immediate problem.
- You need cash flow to fund growth, or you're capital-constrained.
- Free users would cost you real money to serve.
- You can't yet show that free users retain, refer or feed a loop.

Consider freemium when:

- You have strong retention among your core users.
- At least one of the three loops above is real, and measured.
- You have the runway to absorb a dip in conversion while you tune the free tier.
- You can test it properly, with cohorts, not a full switch.

If you test it, judge it on more than one number:

- Revenue per install at day 14 and day 60.
- Cohort conversion at 90 days and beyond, not just day 35.
- Installs, referrals and organic share.
- Guardrails: reviews, retention, MRR.

Don't switch your whole app because a chart told you to. In either direction.

<!-- block: faq -->
## FAQ: hard paywall vs freemium

### Is a hard paywall better than freemium?

On RevenueCat's 2026 medians, hard paywalls convert more downloads to paid (10.7% vs 2.1%) and earn more per install. But apps choose their model, so the gap partly reflects the products. Freemium makes sense when free users drive word of mouth, network effects or brand scale.

### Does freemium hurt retention?

RevenueCat finds that year-one retention is nearly identical for both models. That metric measures paying subscriptions, though, so it doesn't capture what free users contribute or cost.

### When should I move from a hard paywall to freemium?

When you have strong product-market fit, high retention, runway to absorb a conversion dip, and a product that benefits from network effects or shared content. Test it on a cohort first.

### Can I combine both?

Yes. A multistep paywall, or a free tier combined with a usage threshold for exposing new users, sits between the two. At Perifit, exposing only new users at the right moment grew revenue without changing the experience for existing free users.
<!-- /block -->

---

**Not sure which model fits your app?**

That's a decision worth making with your own retention and referral data. A [Growth Sprint](/growth-sprint) ends with a clear direction for the next 90 days. You can read how we work in our [methodology](/methodology), and see the options on the [pricing page](/pricing).

[Let's grow your app](https://cal.com/hugo-blanchart-j9iuha/20)
