---
title: I finally redesigned my website
description: I’d usually rather spend my time building iOS apps, so I asked Codex and Claude to come up with 10 homepage designs each.
date: 2026-12-20
tags: [side-projects, web, ai]
cover: ./images/twenty-designs-grid.png
coverAlt: All 20 homepage designs in a grid, from an illustrated motorcycle ride to a Mac desktop
---

![All 20 homepage designs in a grid, from an illustrated motorcycle ride to a Mac desktop](./images/twenty-designs-grid.png)

I’ve spent a lot of time over the years *wanting* to have a really nice website.

Every so often I’d decide I was going to learn enough web development to make that happen. I’d get into it a bit and then start thinking about all the things I could be doing in one of my iOS apps with that same amount of time.

The iOS app usually won.

Meanwhile, every time I’d finish one of those apps, I’d tack it onto the website. Click on one and you’d get a page on this site. Click on the one right next to it and you’d end up on a completely different website I’d made years ago.

Then I won the [FULU Foundation](https://fulu.org) bounty for getting Echelon exercise equipment working with third-party apps again, so I added a whole section about that. And then I put a [blog](/blog/) on top of it all.

It was getting to be a bit of a mess. By the time I was done, you had to scroll past two introductions to me and three YouTube videos to get to the apps. Apparently I thought you should get to know me pretty well before I’d let you download [a stopwatch](/time-cast/).

## A whole bunch of prototypes

I asked [Codex](https://openai.com/codex/) with Astra 6.3 to make me 10 different versions of the homepage. Then I asked [Claude](https://claude.ai/) Sonnet 5.5 for another 10.

The fun part was how easy it was to try them all out. We put them in a little gallery where I could flip between designs, switch between desktop and mobile, and actually click around using my own apps and blog posts.

We ended up with [20 designs](https://github.com/Rspoon3/Personal-Website/tree/98f79c5bb075549d837bbc362b0919994a69267c/public/designs). They went a little crazy with some of them. One had a terminal where you could type `apps`. Another was a classic Mac desktop with windows you could drag around. At some point during my attempt to make the site easier to navigate, we’d implemented double-clicking.

Then I had to sit down, look through all 20 of them and rank them.[^rank]

## The two I kept coming back to

**Streaming** made my [SFSymbols release notes](/blog/sfsymbols-3-3/) look like the next big thing coming to Netflix. And look at that. I had a whole row of apps that were “Popular right now.”

![Streaming with SFSymbols 3.3 as the featured story and a row of apps under Popular right now](./images/twenty-designs-streaming.webp)

**The Journal** put the same post on the front page of a newspaper with my name across the top. I could see the other things I’d written recently, and the apps were right underneath.

![The Journal with a large lead story on the left and three recent posts on the right](./images/twenty-designs-journal.webp)

While the streaming was neat, it still felt a bit out of place so I went with The Journal.

## While I was in there

My favorite part is how coherent the whole thing feels now. You can go from the [homepage](/) to [a post about my watch](/blog/vortex-watchos-fireworks/) and then over to [Sync Stairs](/sync-stairs/) and it still feels like you’re on the same website. I can give [Photo Ranker](https://photoranker.net) its own colors and screenshots without having to design another website for it.

![The new Photo Ranker page with the same masthead and a pink backdrop behind the app screenshot](./images/twenty-designs-photo-ranker.png)

Working on the old site was never much fun, and I always felt like my time was better spent elsewhere. So I’d ship an update to an app, figure I’d get around to updating the landing page later, and then go work on the next update. You can probably guess how up to date those pages were.

Photo Ranker had a whole tab for cleaning up your photo library by then. Good luck figuring that out from the screenshots or the feature list on my website.

And then there was [Cinematic](/cinematic/). I’d sold the whole app. We moved its landing page over here, added a little **Sold** badge and took down the broken App Store link.

We updated the screenshots, brought [Math Flash](/math-flash/) and [Body Insights](/body-insights/) onto this site, reviewed the privacy policies and fixed broken links. [Astro](https://docs.astro.build/en/guides/integrations-guide/sitemap/) now generates a sitemap every time we build the site. We even made a custom 404 page, which hopefully you’ll never see.

I used to feel like I had to choose between working on the website and shipping the next update to an app. Now when I’m working on an app and want to show you something, it’s easy to put it here.

I’m really happy to be taking this design into the new year.

[^rank]: If only I’d built [an app](https://photoranker.net) for those times when I have a bunch of pictures of the same thing and can’t decide which one I like best.
