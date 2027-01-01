---
title: Minus is open source
description: The code for the Minus apps and the sync server is public, under the MIT licence. How to read it, run your own server, or help.
---

The code for Minus is public. The app for iPhone, iPad and Mac and the sync server are both at [github.com/hjkl-io/minus](https://github.com/hjkl-io/minus), under the MIT licence.

When I wrote about [why I’m making Minus](why-minus), I said that too many good mail apps have been discontinued. I can’t promise that I’ll work on Minus forever. But if I ever stop, the code will still be there, and someone else can carry on with it.

It also means you don’t have to take my word for what Minus does with your mail. You can read the code, or ask someone you trust to read it.

## What you can do with it

- **Run your own server.** Your mail is then stored on your own machine, encrypted with a key that only you have. You need Docker, a domain and a Google Cloud project. The [setup guide](https://github.com/hjkl-io/minus/blob/main/docs/self-hosting.md) takes about an hour, most of it in Google’s console.
- **Build the app yourself.** You need a Mac with Xcode. The sample inbox works without an account. To sign in to Google from your own build, you need to make your own Google client, because mine isn’t in the code.
- **See how it works.** I wrote down [where your mail is kept](https://github.com/hjkl-io/minus/blob/main/docs/architecture.md) and [what the server encrypts, and what it doesn’t](https://github.com/hjkl-io/minus/blob/main/docs/at-rest-encryption.md).

The small service that passes alerts on to Apple has its own repository, [minus-push-relay](https://github.com/hjkl-io/minus-push-relay).

## If you’d like to help

Bug reports and code are both welcome. If you want to change something bigger than a fix, please [open an issue](https://github.com/hjkl-io/minus/issues) first, so we can agree on it before you do the work. If you find a security problem, please [report it privately](https://github.com/hjkl-io/minus/blob/main/SECURITY.md) instead.

## If you just want to use it

You don’t need any of this. Minus is still in beta, and the way to join is the same: [write to beta@minus.email](minus-beta).
