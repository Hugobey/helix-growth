---
title: "A third of your Android 'churn' isn't churn"
seoTitle: "Involuntary Churn in App Subscriptions: Fix Billing First"
description: "32.3% of Google Play cancellations are billing failures, not decisions. How to separate involuntary churn and recover it before you touch retention."
slug: "involuntary-churn-app-subscriptions"
category: "Monetization"
tags: ["involuntary churn app subscriptions", "google play billing errors", "subscription churn", "grace period", "account hold", "dunning", "subscription apps"]
author: "Hugo Blanchart"
datePublished: "2026-12-17"
dateModified: "2026-12-17"
readingTime: "7 min read"
coverAlt: "A dark payment card stamped Declined beside the headline: They didn't cancel. Their card did. A RevenueCat chip reads: 32.3% of Google Play cancellations are billing errors."
cover: "/blog/involuntary-churn-app-subscriptions/cover.webp"
ogImage: "/blog/involuntary-churn-app-subscriptions/og.jpg"
excerpt: "Your churn number mixes people who decided to leave with people whose card failed. They need opposite fixes, and one of them takes an afternoon."
---

<!-- block: takeaways -->
**Key takeaways**

- In RevenueCat's 2026 data, 32.3% of Google Play cancellations are billing errors, not decisions. On the App Store it's 15.2%.
- One churn number mixes two problems with opposite fixes. A retention experiment can't fix an expired card.
- Most of the recovery is configuration, not product work: grace periods, account hold and Google's in-app billing message.
- Recovering a payment beats winning a user back. Only about 20% of churned monthly subscribers return within a year.
- Split churn into voluntary and involuntary before you plan any retention work.
<!-- /block -->

**"Our churn is too high. We need better retention."**

Then come the usual fixes. A cancellation survey. A win-back discount. A new feature to give people a reason to stay.

Sometimes that's right.

But look at who actually left.

On Google Play, almost a third of them didn't decide anything.

**They didn't cancel. Their card did.**

## What the data says: a third of Google Play cancellations are billing errors

RevenueCat's State of Subscription Apps 2026 covers more than 115,000 apps and over $16 billion in tracked revenue. In [its write-up on Google Play billing](https://www.revenuecat.com/blog/growth/google-play-billing-error-churn-how-to-fix), published in April 2026, one number stands out: **32.3% of all Google Play cancellations are involuntary billing errors**.

An expired card. A prepaid balance that ran out. A bank that flagged a routine charge.

These people wanted to keep paying. They just couldn't.

On the App Store, the same share is 15.2%. Still large, and less than half the Google Play rate.

<!-- figure: billing-failures -->

The report's own conclusion is blunt: the primary platform difference is not unsubscribe behavior, it's billing reliability.

The gap is structural, not a quality problem. Apple users tend to keep one card up to date across Apple Pay, iCloud and everything else. Google Play users, especially in developing markets, often don't have that web of services, and Google accepts prepaid cards and carrier billing in markets where balances run dry.

The users are there. The payment just didn't go through.

## Why one churn number hides two problems

Churn usually lives in one line on the dashboard. That line mixes two very different people.

- **Voluntary churn.** Someone decided your app isn't worth it anymore. That's a product, value or price question.
- **Involuntary churn.** Someone's payment failed. They may still use the app every day.

They need opposite fixes.

You can't fix an expired card with a better onboarding. And a win-back discount sent to someone whose card failed gives away margin to a person who never wanted to leave.

**Retention work aimed at people who never decided to leave is wasted work.**

It also corrupts your learning. If a third of your "churners" are billing failures, your cancellation survey, your churn-by-feature analysis and your retention experiments are all diluted. You're reading noise as user behavior.

That's the same mistake I described in [a good paywall conversion rate is the wrong goal](/blog/good-paywall-conversion-rate): a single rate looks like an answer, and it's hiding the question.

## Step 1: split your churn before you plan anything

Before any retention project, answer three questions.

- **1.** What share of cancellations are billing errors, by platform?
- **2.** How many subscribers are in a grace period or on account hold right now?
- **3.** Of the payments that fail, what share do you recover?

If you use RevenueCat, its Subscription Status chart has a Billing Issue status that shows what share of active MRR is at risk from failed payments, and a billing issue event fires the moment a payment fails. If you don't, Google's Real-Time Developer Notifications and Apple's server notifications carry the same states.

If the billing share is near the benchmark, you've found your easiest revenue of the quarter.

## Step 2: the one-hour fix on Google Play

This is the part that makes involuntary churn unusual: the highest-impact changes are settings, not code.

Google gives you a 60-day recovery window, split in two.

- **Grace period.** The user keeps full access while Google retries the payment. Since Google I/O 2025 it can be set up to 30 days, and it's on by default for auto-renewing base plans. Google's published data: grace periods deliver a 57% higher recovery rate from renewal declines.
- **Account hold.** When the grace period ends, access stops but Google keeps retrying for the rest of the 60 days. Google reports that adding account hold on top produces 35% higher decline recovery and 8% lower involuntary churn. In early cohort data, combining the two tripled recovery, from roughly 10% to 33%.
- **The In-App Messaging API.** One call shows a Google-rendered message to users in grace period or account hold, with a link to fix their payment. Google's data shows a 2x increase in user recovery.

One caution on account hold: your app has to check for the on-hold state, or users lose access with no explanation.

## Step 3: then build the messages

Platform tools are a floor. The next layer is your own messages, what the industry calls dunning.

- **Push and in-app.** RevenueCat's suggested cadence: day 0 when the decline is detected, then days 1 to 3, day 7 and day 14. Keep it helpful, not alarming. The user didn't do anything wrong.
- **Email.** Three to five messages over 14 to 28 days, from a friendly heads-up to a last warning, with one button that goes straight to the payment screen.
- **Deep links.** Every extra tap between the message and the payment screen costs you subscribers.

<!-- figure: recovery-ladder -->

One counterintuitive detail from the same source: emails that warn people their card is about to expire, sent before anything fails, can backfire. They remind people the subscription exists, and some of them reconsider it.

Don't remind people they can leave. Make it easy to stay.

## What about the App Store?

The problem is smaller, and Apple does more for you. Billing retry is always on, and since iOS 16.4 Apple shows its own billing problem message without any work on your side.

The one thing to turn on is the Billing Grace Period in App Store Connect. RevenueCat recommends 28 days, and cites Apple's data that 90% of billing issues resolve within that window.

If most of your revenue is on iOS, this is a ten-minute check, not a project.

## Recovering a payment beats winning a user back

Here's why this should come before your win-back campaign.

In RevenueCat's reactivation data, only about 20% of monthly subscribers who churn come back within a year. For annual subscribers, it's about 5%.

Recovered payments are different. The user never left. In Google's published Truecaller case study, messaging triggered by billing notifications, alongside grace periods and account hold, recovered 40% of at-risk subscribers, up from 15% before.

And a recovered subscriber keeps compounding. RevenueCat's data shows a subscriber who survives the first monthly renewal has a 73% to 82% chance of reaching the third.

**Preventing the loss is worth far more than buying the user back.**

## When churn really is a product problem

Splitting churn doesn't make voluntary churn disappear. It makes it visible.

Once billing is handled, what's left is the real question: people who decided to leave. Then look at what happened in their first week, whether they ever reached value, and whether the plan you sold them matches how they use the app.

That's where activation and the first session matter. I wrote about how the best apps build towards a first moment of value in [how to build up tension and an aha moment in the onboarding](/blog/onboarding-aha-moment-examples).

And if you were about to fix churn by buying more users, don't. As I argued in [Marketing is dead. Long live the product.](/blog/product-led-growth-mobile-apps), more traffic into a leaky product makes the leak more expensive.

## Where to start

- **1. Split churn by reason and by platform.** Voluntary on one line, billing on another.
- **2. On Google Play, check grace period, account hold and the in-app billing message.** About an hour of configuration.
- **3. On the App Store, turn on the Billing Grace Period.** Ten minutes.
- **4. Add a short dunning sequence with deep links.** Push and in-app first, email for the people who don't open the app.
- **5. Measure recovered payments, not only churn.** You should see movement within one billing cycle.

This is the kind of leak a [growth audit](/blog/app-growth-audit) should catch in the first hours. It's boring, it's invisible on a feature roadmap, and it's often the cheapest revenue in the app.

<!-- block: faq -->
## FAQ: involuntary churn in app subscriptions

### What is involuntary churn?

Involuntary churn is when a subscription ends because a payment fails, not because the user chose to cancel. Typical causes are expired cards, insufficient funds, prepaid balances that run out and charges declined by the bank.

### How much churn is involuntary on Google Play?

In RevenueCat's State of Subscription Apps 2026, 32.3% of Google Play cancellations are involuntary billing errors. On the App Store, the share is 15.2%.

### How do I reduce involuntary churn on Google Play?

Start with configuration: a grace period of up to 30 days, account hold for the rest of the 60-day window, and Google's In-App Messaging API. Then add push, in-app and email messages that link straight to the payment screen.

### Should I send a discount to users whose payment failed?

Usually not. They didn't decide to leave, so a discount gives away margin without solving the problem. Make the payment fix easy instead, and keep discounts for people who chose to cancel.
<!-- /block -->

---

**Not sure how much of your churn is a failed card?**

If you want an outside read first, the [pricing page](/pricing) lists the one-day App Growth Review. If you want the whole journey looked at, from first screen to renewal, that's what a [Growth Sprint](/growth-sprint) is for.

[Let's grow your app](https://cal.com/hugo-blanchart-j9iuha/20)
