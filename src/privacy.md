---
title: Privacy policy
description: What Minus does with your mail and your Google sign-in, where each is kept, and who else takes part.
---

<p class="date">In force from 30 December 2026</p>

Minus is a mail app for Gmail on iPhone, iPad and Mac. It is published by Reza Muhammad, who makes the apps at [hjkl.io](https://hjkl.io). "We" in this policy means the publisher.

What happens to your mail depends on where you chose to keep it. You choose for each account when you sign in, and the app shows the choice in Settings.

## In short

- We do not sell your data, show ads, or use your mail to train AI models.
- With an account kept **on your device**, your mail and your Google sign-in never reach us.
- With an account on **Minus Sync**, our server holds a copy of your mail and your Google sign-in, encrypted, so that it can work while your devices are off.
- With an account on **your own server**, the copy is on a machine you run, and we hold nothing.
- New-mail alerts pass through a relay we run. It never has your mail.

## What Minus asks Google for

When you sign in, Google asks you to allow Minus to:

- read, write, send and organise your Gmail messages and labels
- read and change the events in your Google Calendar
- see your name, your email address and your account picture

Minus uses this to show and send your mail, to show and change your calendar, and to show whose account is whose. It uses it for nothing else.

## An account kept on your device

The app talks to Google itself. Your mail is stored in the app's own storage on that device, and your Google sign-in in the device's keychain. Neither is sent to us.

For alerts, the app registers with our relay. See "The notification relay" below.

## An account on Minus Sync

Minus Sync is a server we run. When you sign in through it:

- **It keeps your Google sign-in**, encrypted, and uses it to fetch your mail, send what you write, and carry out what you schedule or snooze.
- **It keeps a copy of your mail.** The text of each message is encrypted. Subjects, names, addresses, the preview line, label names and attachment names are encrypted too, with a key that belongs to your account.
- **Some things are kept readable**, because the database sorts and counts by them: Gmail's ids for messages, threads and labels; dates; whether a message is unread or starred; sizes and counts; the state of a message waiting to be sent; and, when a send fails, Gmail's error, which can name an address it refused.
- **Attachments you receive stay in Gmail** and are fetched when you open them. A file you attach to a message is kept encrypted until the message is sent.
- **Your calendar is not stored.** The server asks Google when the app asks it.
- **It keeps the tokens of your devices**, so that it can ask the relay to alert them.

We hold the key that protects this data. The encryption protects it if the database or a backup leaks; it does not hide your mail from the server itself, which needs to read it to do its work. Nobody reads your mail by hand. We look at stored data only when you ask us to in order to fix a problem you reported, when it is needed to stop abuse or a security incident, or when the law requires it.

The server writes logs of requests and errors. They do not hold the text of mail. An error from Gmail can hold an address.

## An account on your own server

You run the same server software on your own machine, with your own Google Cloud project and your own key. We receive none of your mail and none of your sign-in. Only the relay below takes part.

## The notification relay

Apple accepts alerts for an app only from its publisher, so every setup uses one small service that we run.

- **For an account on your device**, the relay stores your device's Apple push token beside a keyed hash of your email address. It does not store the address. Your app proves the address with a Google ID token, which gives no access to mail. When Gmail announces a change, the relay tells your device "there is news", and the app fetches the mail itself.
- **For an account on a server**, the relay stores your device's push token and a hash of a key your device asked for. The server sends each alert sealed with a key only your device holds. The relay and Apple pass it on and cannot read it.

The app renews its registration each time it starts. One that is not renewed for thirty days is no longer used.

## What stays on your device

Your settings, the signatures you write in Minus, the measurements under Settings > Latency and the sample inbox are kept on the device and are not sent to us. Drafts are saved in Gmail as well as on the device. With an account on Minus Sync they pass through our server on the way to Gmail, and the server does not store them.

## When you read your mail

Pictures in a message load from the sender's servers when you open it. The sender can see that it was opened, and your IP address.

Pictures of people in your mail come from Gravatar: those who wrote to you, those you write to, and those suggested while you type an address. The app sends it a hashed form of the person's address, and Gravatar sees your IP address. You can turn this off under Settings > Sender photos.

The photo in an empty inbox comes from picsum.photos, which sees your IP address. You can turn this off in Settings too.

## The beta

During the beta you write to us with the email address of your Apple Account and the Gmail address you will use. We use them to invite you on TestFlight and to let that Gmail address sign in, and for nothing else. TestFlight is Apple's; if you agreed to share crash reports and feedback with developers, Apple passes them to us.

## Who else takes part

| Who | What for | What they handle |
| --- | --- | --- |
| Google | Your mail and calendar are theirs to begin with | Everything the app reads and writes |
| Apple | Delivering alerts; TestFlight | Push tokens; sealed alerts; crash reports you agreed to share |
| Fly.io | Hosts Minus Sync and its database, in Frankfurt | The encrypted data described above |
| Cloudflare | Hosts the relay; counts visits to this website | Push tokens and hashes; page views, without cookies |
| Gravatar | Pictures of people in your mail | A hashed form of the person's address; your IP address |
| picsum.photos | The photo in an empty inbox | Your IP address |

We give your data to no one else, unless the law requires it.

## Google's rules for this data

Minus's use and transfer of information received from Google APIs to any other app will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. In particular, we do not use Gmail data for advertising, do not sell it, and do not let people read it except as described above.

## Keeping and deleting

- **On your device:** signing out of an account removes its mail and sign-in from that device. Deleting the app removes everything.
- **On Minus Sync:** we keep your data for as long as you use the account. You can delete it yourself: in Settings, open the account and choose "Delete this account from Minus". The server erases the stored mail, the sign-in and the device tokens at once, and gives its permission back to Google. Backups age out within 30 days. If you cannot use the app, write to us from the account's address and we do the same within 30 days. Signing out in the app does not stop the server. To stop it, delete the account or withdraw Minus's access in your Google Account.
- **Deleting an account in the app** works for every setup. For an account kept on your device it erases the mail on that device, removes the device from the relay, and gives Minus's permission back to Google.
- **At any time** you can withdraw Minus's access in your Google Account, under [Third-party apps and services](https://myaccount.google.com/connections). The server can then fetch nothing more.

Deleting data from Minus never deletes mail from Gmail.

## Your rights

You can ask us what we hold about you, ask for a copy, ask us to correct it or delete it, and object to how we use it. Write to the address below. If you live in the EU or the UK you can also complain to your data protection authority.

## Children

Minus is not meant for children under 16, and we do not knowingly hold data about them.

## This website

minus.email sets no cookies. Cloudflare Web Analytics counts page views without identifying visitors.

## Changes

If this policy changes in a way that matters, we will say so in the app or on this site before the change takes effect. The date at the top shows the current version.

## Contact

Write to [beta@minus.email](mailto:beta@minus.email).
