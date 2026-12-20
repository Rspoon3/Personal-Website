---
title: Bringing the fireworks to my watch
description: Sync Stairs already celebrated records on the phone, but I mostly use the watch. Vortex wouldn't build for watchOS, so I fixed it, and it shipped in 1.0.6.
date: 2026-12-01
tags: [swift, watchos, open-source, ai]
cover: ./images/watch-fireworks.webp
coverAlt: Golden fireworks burst from the face of an orange-banded Apple Watch against a midnight blue sky.
---

![Golden fireworks burst from the face of an orange-banded Apple Watch against a midnight blue sky.](./images/watch-fireworks.webp)

I use my watch way more than my phone when I'm on the stair climber. [**Sync Stairs**](https://apps.apple.com/us/app/sync-stairs/id6807886795) already set off fireworks on the phone when you broke a record, but that's not where I was looking. So I wanted them on the watch.

## Where it broke

The fireworks come from [Vortex](https://github.com/twostraws/Vortex), Paul Hudson's particle effects package. I moved the code into a shared target so both devices could use it, hit build for the watch, and got a wall of errors.

The culprit was Vortex's confetti preset. It calls `Color.resolve(in:)`, which needs watchOS 10, but its availability annotation never mentioned watchOS. And because a package builds as one module, one broken preset stopped the *whole* package from building on the watch. I wasn't even using confetti. Just fireworks.

## The fix

It was one line:

```swift
@available(macOS 14.0, iOS 17.0, tvOS 17.0, watchOS 10.0, *)
```

An easy fix, sure. But actually getting it *out* is tedious: find the existing [issue](https://github.com/twostraws/Vortex/issues/42), comment with the real build errors, fork the repo, make the change, tag it so my apps aren't blocked,[^fork] and open [a pull request](https://github.com/twostraws/Vortex/pull/46) that explains it all. Claude Code did that whole list from a single prompt.

It got merged and went out in [Vortex 1.0.6](https://github.com/twostraws/Vortex/releases/tag/1.0.6). [Sync Spin](/sync-spin) uses Vortex too, so it gets the fix as well.

I know AI stirs up a lot of feelings, and I get it. But using it to make a library a little better for everyone is one of my favorite things to do with it.

[^fork]: They still point at my fork for now. Switching them back to upstream is next.
