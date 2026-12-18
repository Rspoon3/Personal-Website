---
title: SFSymbols 3.3 is out
description: A new SFSymbols release with the iOS 27 symbols, Unicode code points, a fixed Draw category and more, because I'm bad at updating it.
date: 2026-12-18
tags: [swift, ios, open-source, sfsymbols]
---

[SFSymbols 3.3](https://github.com/Rspoon3/SFSymbols/releases/tag/3.3) is out. I'm bad at updating this package, so it covers more than just SF Symbols 27.3. The last release, 3.2.1, was back on June 2.

## What's in it

- **506 new iOS 27 symbols.** That's 313 for iOS 27.0, 122 for 27.2 and 71 for 27.3, with the matching versions on the other platforms.
- **Unicode code points.** Each `SFSymbol` now has `unicodes` and `unicodeScalars`, so you can get the character a symbol maps to. 295 symbols have them.
- **A fixed Draw category.** It now matches the app: 1,654 symbols.
- **Better use-restrictions.** They come from the SF Symbols app's own font now, so symbols from an unreleased OS get the right ones.
- **British English category names.** Thanks to [Adam Foot](https://github.com/adamfootdev) for adding those.

The full list is in the [changelog](https://github.com/Rspoon3/SFSymbols/blob/main/CHANGELOG.md).

## Why 3.3 when the app says 27.3?

If you look at the SF Symbols app and then at this release, the numbers don't line up. The app is on 27.3 and the package is on 3.3. That's on purpose, but there are three different numbers in play, so it's easy to mix them up.

- **The SF Symbols app.** The beta I used for the last update called itself 8.0 (123). The release calls itself 27.3 (157).
- **The OS.** Symbols are tagged with the OS they arrived in, which is where the iOS 27.0, 27.2 and 27.3 groups above come from.
- **The package.** It has its own numbers that don't follow either of the others. A new OS gets a minor bump (3.2.1 to 3.3), and fixes get a patch.

I'd briefly named this release "8.0" after the beta, then changed my mind. The app's number can jump around, so the package doesn't track it. The changelog records which SF Symbols build each release was generated from instead.

## How I update it now

Every SF Symbols release means regenerating the whole package. There are about 8,000 symbols, so nobody is typing those by hand.

It used to be a pile of Swift scripts sitting at the root of the repo: `UpdateScript.swift`, `GenerateSymbolsJSON.swift`, and one each for the SwiftUI and UIKit initializers. They worked, but they had a blind spot. The list of symbols came from the system's own data, which is tied to whatever macOS I'm running. A symbol that only exists in a newer SF Symbols app just wouldn't show up. I also had to copy the Draw category out of the app by hand.

Now it's one command line tool, `sfsym-gen`, in a `Tools/` folder. It's its own Swift package, so nobody who depends on SFSymbols ever sees it. The whole update looks like this:

```sh
swift run --package-path Tools sfsym-gen update --app "/Applications/SF Symbols.app"
```

A few things are new under that one line:

- **It reads the app itself.** Symbol names and availability come from the SF Symbols app as well as the system, so symbols from an OS I haven't installed still make it in.
- **It cracks open the font.** The app's font has the use-restrictions and Unicode code points in an encrypted table, and the tool asks the app's own code to decrypt it. That's where the new `unicodes` property came from.
- **It checks itself.** Run it twice and you get identical output. It also refuses a Draw list that's suspiciously short, which would have saved me from a stale clipboard.

Draw is the awkward one. For a while I got it by running the app under a debugger and asking about every symbol. Then 27.3 broke that. So it's back to opening Draw, pressing ⌘A and ⌘⇧C, and letting the tool add the variants. It's the one manual step left.

There's also `sfsym-gen wrappers`, which turns Apple's exported documentation into the `symbol:` initializers for SwiftUI and UIKit. I only need that when Apple changes those APIs.

The goal is that updates get easier from here, and more regular. Hopefully the next one lands a lot sooner than this one did.
