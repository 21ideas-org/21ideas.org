---
title: "Using Bitcoin"
h1: "Using Bitcoin"
cover: /img/125.svg
tags: ["bitcoin", "storing", "buying", "keys", "security"]
description: "A practical guide to buying, storing, and spending bitcoin, with tips for keeping your wallet and transactions secure."
url: start/guide
aliases: ['/basics-bitcoin-guide-practical']
date: 2022-12-06
bookFlatSection: false
bookToc: true
weight: 2
---

Learn how to buy your first sats, store bitcoin securely, and spend it.

{{< hint btc >}}
This guide was written by [Tony](https://snort.social/p/npub10awzknjg5r5lajnr53438ndcyjylgqsrnrtq5grs495v42qc6awsj45ys7).

[Support the project](/en/contribute/).
{{< /hint >}}

If you’re new to Bitcoin, we strongly recommend starting with [Bitcoin Basics](/en/start/start/). Understanding what Bitcoin was designed for and how it works can help you avoid mistakes that cost you money.

## How to buy your first sats

You can buy a fraction of a bitcoin. One bitcoin is made up of 100 million satoshis, or sats. Here are some common ways to get your first sats.

---

### Method 1 — Peer-to-peer platforms

We strongly recommend buying, selling, and exchanging bitcoin peer to peer (P2P), in the spirit of Satoshi’s original design. You trade directly with other people. That can seem complicated at first, and the exchange rate in your local currency may be less favorable than on a centralized exchange. There are two reasons to give it a try.

1. You can see how a trade works before you sign up. This [step-by-step guide to your first trade on Hodl Hodl](/en/hodl-hodl/) walks you through the process.
2. P2P platforms offer advantages, particularly when it comes to privacy. Our [article on buying bitcoin without KYC](/en/privacy/no-kyc/) explains them in detail.

{{% image "/img/126.webp" "Hodl Hodl" /%}}

Examples of P2P platforms include [Hodl Hodl](https://hodlhodl.com/), [Bisq](https://bisq.network), and [RoboSats](https://learn.robosats.org/).

---

### Method 2 — Bitcoin ATMs

{{% image "/img/127.webp" "Bitcoin ATM" /%}}

A Bitcoin ATM is another way to buy bitcoin with cash. Some machines also let you sell it. The process is usually straightforward. If privacy matters to you, check the operator’s requirements first. The machine may ask for your phone number or ID, depending on the operator, location, and transaction amount.

1. Find a Bitcoin ATM using [Coin ATM Radar](https://coinatmradar.com/).
2. Enter your wallet’s receiving address. Usually the ATM scans the QR code for that address from your phone screen.
3. Insert cash to buy your bitcoin.

---

### Method 3 — Centralized exchanges

We’re wary of centralized exchanges for two reasons. They collect personal information, and they control the bitcoin you leave on the exchange. Holding your own bitcoin is a cornerstone of financial sovereignty.

If you buy bitcoin on an exchange, withdraw it to a wallet you control. Our [guide to holding your own private keys](/en/how-to-hold-private-keys/) explains why this matters. For an example, see [how to set up and use Electrum](/en/electrum/).

---

## How to store bitcoin

Most beginners choose between a software wallet on a phone or computer and a dedicated hardware wallet.

### Option 1 — Software wallets

Many software wallets are free and easy to use. They typically run on an internet-connected computer or phone, which exposes their keys to more risks than a hardware wallet does.

**Pros**

- Free
- Convenient
- Easy to use
- Easy to back up

**Cons**

- Keys are typically stored on an internet-connected device
- More exposed to malware and other attacks than a hardware wallet

{{% image "/img/128.webp" "BlueWallet" /%}}

---

Here are a few software wallets to consider.

- [Electrum](https://electrum.org/#home). See [Arman the Parman’s Electrum guide](/en/electrum/) for a detailed walkthrough.
- [Sparrow](https://www.sparrowwallet.com).
- [BlueWallet](https://bluewallet.io/), with a [setup guide](/en/blue/). Its hosted Lightning service shut down in 2023. You can still [connect your own LndHub instance](https://bluewallet.io/sunsetting-lndhub/).
- [Nunchuk](https://nunchuk.io).

---

### Option 2 — Hardware wallets

Hardware wallets are designed to keep private keys offline and can be straightforward to use. You’ll need to pay for the device.

**Pros**

- Easy to use
- Strong protection for private keys when set up correctly
- Easy to back up
- Keeps your private keys offline

**Cons**

- Good models typically cost $50 or more

{{% image "/img/hwws/trezor-t.webp" "Trezor Model T hardware wallet" /%}}

Here are two options to consider.

- [Trezor](https://trezor.io/) makes hardware wallets that let you review and confirm transactions on the device. You can use <a href="https://affil.trezor.io/SH19H" rel="sponsored">my referral link</a> to see if you qualify for a discount at checkout. I may earn a commission if you make a purchase.
- [SeedSigner](https://seedsigner.com) is an offline signing device you can use to secure your bitcoin. See our [SeedSigner guide](/en/seedsigner/) for setup instructions.

{{< hint info >}}
**Stay informed about vulnerabilities.** I run [Bitcoin Security Watcher](https://sec.21ideas.org/en/), a free service that tracks newly disclosed vulnerabilities in Bitcoin wallets and other software. Subscribe to get alerts and find out whether a fix is available.
{{< /hint >}}

---

## How to use bitcoin

New ways to spend and use bitcoin appear regularly. Here are some common ones.

---

### Shopping with bitcoin

{{% image "/img/130.webp" "Bitcoin accepted here" /%}}

Thousands of businesses accept bitcoin for goods and services. Use [BTC Map](https://btcmap.org) to find places near you.

---

### Bitcoin debit cards

A bitcoin debit card can help you spend your bitcoin at merchants that accept the card’s payment network, such as Visa or Mastercard. With Fold, for example, you can convert bitcoin into a cash balance for card purchases. Availability depends on where you live.

---

### Buying gift cards with bitcoin

{{% image "/img/131.webp" "Gift card catalog on Bitrefill" /%}}

You can use bitcoin to buy gift cards for brands such as Sportmaster, Ozon, and IKEA, depending on the provider and your region. [Bitrefill](https://www.bitrefill.com/) is one service that sells gift cards and mobile top-ups for bitcoin.

---

### Supporting nonprofits with bitcoin

{{% image "/img/132.webp" "Donation box" /%}}

Want to support a cause you care about? You can donate bitcoin to [21ideas](/en/contribute/), [OpenSats](https://opensats.org/donate), the [Electronic Frontier Foundation](https://www.eff.org/), the [Human Rights Foundation](https://hrf.org/btc/), and the [Internet Archive](https://archive.org/donate/cryptocurrency/).

Always verify the current donation address on the organization’s official site before sending funds.

---

## How to keep your bitcoin safe

Self-custody gives you full control over your bitcoin. It also makes you responsible for keeping it safe.

---

### Avoid hacks and scams

Start with a trusted device and network. Avoid shared computers, such as those in hotel lobbies, and public Wi-Fi in places like cafés. If you have to use public Wi-Fi, a VPN can help protect your connection. It won’t protect you from a fake website. At home, use your own device and internet connection, and keep your software up to date.

{{% image "/img/133.webp" "An attacker using a laptop" /%}}

Check the URL in your browser before using a bitcoin exchange or service. Avoid following links you don’t trust. Bookmark the official sites you use regularly and open them from those bookmarks. For mobile apps, follow the download links on the project’s official website. Fake apps in app stores can steal your funds.

Search results can also lead to scam sites.

__Never__ paste your wallet’s seed phrase or recovery keys into a browser or unrelated software. Keep them offline on paper or a metal backup plate. Enter them by hand into a trusted wallet or signing device only when you need to restore access. Malware or browser extensions can read sensitive information you enter or copy.

Be skeptical of offers to earn bitcoin online. If an offer sounds too good to be true, it probably is. Watch for questionable cloud mining schemes, group investments, and promises to “double your investment instantly.” Take care with the links you follow and check offers before you act.

Be especially careful with emails and social media messages that appear to come from your exchange or another bitcoin service you use. A request for your password or personal details could be phishing. To contact an exchange, go directly to its official website.

---

### Protect your wallet

A hardware wallet is an optional layer of protection. It keeps your signing keys offline and, with self-custody, reduces your exposure to exchange failures. Always check transaction details on the signing device when it has a trusted display. You can still lose funds to phishing, a compromised seed phrase, or a transaction you approve by mistake.

Enable two-factor authentication wherever it’s available on exchanges and other services you use. An authenticator app such as [Raivo OTP](https://github.com/raivo-otp/ios-application#readme) on iOS or [Aegis](https://getaegis.app/) on Android is generally preferable to codes sent by SMS.

Losing both your wallet and its recovery information can mean losing access to your bitcoin permanently. Back up your seed phrase and store it securely, separate from the wallet. Keep any other information your setup requires for recovery, such as a passphrase or multisig configuration. It can be worth keeping backups for old, empty wallets in case you ever need to recover funds sent to them.

Update your software regularly. This includes software wallets, hardware wallet firmware, and the software on the rest of your devices. Updates often contain important security fixes.

If you hold a substantial amount of bitcoin, consider keeping most of it in one wallet and a smaller everyday spending balance in another. That reduces the risk of losing everything in a single incident.

---

### Protect your transactions

Once a bitcoin transaction is confirmed in a block, you generally can’t cancel it or reverse the payment. Double-check the address and amount before you hit Send, even when paying someone you’ve paid before. Bitcoin is decentralized, so there’s no central customer support team that can undo a mistaken payment.

Miners group transactions into blocks, which are added to the blockchain about every ten minutes on average. A transaction gets its first confirmation when it appears in a block. Each block added after that counts as another confirmation. More confirmations make a reversal less likely. Six is a common threshold for high-value payments.

When receiving an on-chain payment, decide how long to wait based on the amount and your tolerance for risk. A seller may choose to accept an unconfirmed payment for coffee or groceries, with the risk that it never confirms. For a computer or home appliance, two or three confirmations may make sense. For a car or expensive electronics, consider waiting for at least six.

---

### More security tips

Bitcoin is pseudonymous. Your privacy depends on how you use it. On-chain transactions are recorded in a public ledger, and addresses do not contain your personal details. If you verify your identity through an exchange’s know-your-customer (KYC) process, the exchange may be able to connect your identity to addresses you use. That information may also be obtained by authorities or stolen in a data breach. Treat on-chain payments as transactions that could be linked back to you.

Bitcoin is young compared with traditional currencies, and its price can swing sharply. The price has recovered from past declines, but there’s no guarantee that it will recover after you buy. Only use money you can afford to lose and won’t need in the near future.

Local laws and taxes are also part of using bitcoin safely. Check with your local tax authority or a qualified adviser about the rules for buying and selling bitcoin. In some places, spending bitcoin on goods or services can trigger capital gains or other taxes. You may owe income tax on bitcoin you earn or tax on gains when you sell or spend it. Some jurisdictions restrict the use or possession of bitcoin. Keep up with the rules where you live.
