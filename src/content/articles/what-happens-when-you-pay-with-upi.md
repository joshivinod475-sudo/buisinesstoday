---
title: "What Actually Happens When You Tap 'Pay' on UPI, and What to Do if a Payment Fails"
description: "UPI handled 24.7 billion payments in November 2026. Here is the journey of your money step by step, the limits and charges, what to do if a payment fails and how to avoid fraud."
date: 2026-11-07
updated: 2026-12-07T23:34:00+05:30
category: tech
image: /images/hand-typing-on-laptop.jpg
imageAlt: "Hands using a mobile payment app on a smartphone"
---

Scanning a QR code at a tea stall and paying in two seconds feels effortless. Behind that tap, several organisations work together in real time. Understanding how it works also helps you avoid the most common UPI frauds.

## The players

- **NPCI (National Payments Corporation of India):** the umbrella body, promoted by the [RBI](https://www.rbi.org.in/) and the Indian Banks' Association, that built and runs UPI. It acts as the central switch connecting everyone.
- **Your UPI app:** PhonePe, Google Pay, Paytm, BHIM or your bank's own app. These are front-ends; most third-party apps work through partner banks.
- **Your bank and the receiver's bank:** where the money actually sits and moves.

## The journey of a payment

1. **You scan or enter a UPI ID** (like `name@bank`). The UPI ID, or *virtual payment address*, means you never have to share your account number.
2. **You enter your UPI PIN.** The PIN is encrypted on your phone and verified by **your bank**. Your app never sees it in readable form.
3. **The request travels through NPCI's switch**, which routes it to your bank to debit your account.
4. **Your bank debits you**, and NPCI routes the credit to the receiver's bank.
5. **Both of you get confirmation**, usually within seconds.

Behind the scenes, banks settle the net amounts they owe each other in batches, but for you and the receiver, the money moves almost instantly.

## UPI in numbers

UPI processed **24.72 billion transactions worth ₹31.13 lakh crore in November 2026**, according to data from the National Payments Corporation of India reported by [Zee Business](https://www.zeebiz.com/india/news-upi-transactions-november-2026-24-72-billion-transactions-406248). NPCI publishes monthly figures on its [UPI product statistics page](https://www.npci.org.in/what-we-do/upi/product-statistics).

### Key numbers (November 2026)

| Measure | Figure |
|---|---|
| Transactions in the month | 24.72 billion |
| Value in the month | ₹31.13 lakh crore |
| Growth in volume from a year earlier | About 21% |
| Growth in value from a year earlier | About 18% |
| Average transactions a day | About 824 million |
| Average value a day | About ₹1.04 lakh crore |

UPI accounted for about 86.7% of the number of digital payments in India in the first half of 2026, but only about 9.6% of their value, according to RBI figures cited in the same reports. In other words, UPI dominates everyday small payments, while large transfers between businesses still move mostly through systems such as RTGS and NEFT.

## The one rule that stops most fraud

> **You never need to enter your UPI PIN to *receive* money.**

A UPI PIN only ever *sends* money out of your account. Fraudsters send "collect requests" or QR codes saying "enter PIN to receive ₹5,000". If a screen asks for your PIN, money is leaving your account.

## More safety habits

- Check the **name shown** before confirming a payment. It's the registered name of the account holder.
- Never share your PIN or an OTP with anyone, including people claiming to be from your bank or the app.
- Set **transaction limits** in your app if you rarely make large payments.
- Report fraud immediately to your bank and on the national cybercrime helpline **1930** or cybercrime.gov.in.

## Limits and charges

- **Transaction limit.** For most payments the limit is ₹1 lakh per transaction. Higher limits, up to ₹5 lakh, apply to some categories such as tax payments, hospitals and educational institutions. Your bank may set a lower limit, and new users often face a lower limit for the first day.
- **Is UPI free?** For people paying from a bank account, yes. There is no charge for sending money to another person or for paying a merchant from your bank account. A fee of up to 1.1% applies to some merchant payments above ₹2,000 made from prepaid wallets, but it is paid by the merchant, not the customer.

## What to do if a payment fails but money is debited

Sometimes your account is debited but the receiver does not get the money, usually because of a time-out at one of the banks. Under the RBI's rules on failed digital transactions, the amount should be **reversed automatically by the next working day (T+1)**. If it is not, the bank must pay you **₹100 a day** in compensation for the delay.

1. **Wait a few hours** and check your balance and the app's transaction history. Most failures reverse on their own.
2. **Do not pay again** until you know whether the first payment went through.
3. **Raise a complaint in the app** using the transaction ID (UTR number). Every UPI app has a help or dispute option.
4. **Escalate to your bank** if the money is not back after a day, and then to the RBI's complaints portal, cms.rbi.org.in, if the bank does not resolve it within 30 days.

## Why UPI matters

UPI made instant, free, account-to-account payments available to anyone with a smartphone and a bank account, and it's now the main way India pays. For merchants, it means accepting digital payments with nothing more than a printed QR code.

## What this means for you

- **Your PIN is the only thing standing between a fraudster and your account.** Treat any request to enter it to "receive" money as fraud, every time.
- **Keep transaction IDs** for large payments. They make disputes and refunds much faster.
- **Use limits as a safety net.** A lower daily limit in your app costs nothing and caps the damage if your phone or PIN is compromised.
- **Small businesses benefit most.** Zero fees on bank-account payments and instant settlement help shops manage cash flow, but they should still reconcile UPI receipts daily with their bank statement.
- **Fraud tactics keep changing.** Criminals now use fake video calls and cloned voices to pressure people into paying, as our report on [fake video-call scams](/tech/facestealer-fake-video-call-scam-fbi-warning/) explains, and the security of digital payments depends on strong encryption, covered in our report on [the push for post-quantum cryptography](/tech/ai-encryption-warning-post-quantum-cryptography-nsa/).
- **Interest rates affect your money too.** While UPI moves money, the RBI's rate decisions change what you pay on loans, as our explainer on [the repo rate and your EMI](/markets/repo-rate-and-your-emi/) shows.

*This article is general information, not financial or legal advice. Limits and rules can change; check your bank, NPCI and the RBI for the latest.*
