# SQL Formatter — Chrome Extension (v1 prototype)

## Load it locally to test

1. Open Chrome → `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked** → select this folder
4. Pin the extension icon → click it to open the popup

## What works right now

- **Popup formatter**: paste SQL, pick a dialect (Transact-SQL by default,
  since that's your world), format, copy. Preferences and last input
  persist between opens (`chrome.storage.local`).
- **Right-click → "Format SQL"**: select any SQL text on any webpage,
  right-click, format it. If the selection is inside an editable
  `<textarea>`/text `<input>`, it replaces the text in place. Otherwise
  (e.g. selected text in a `<pre>` block on a forum, or inside a
  Monaco/CodeMirror-based editor we can't safely touch) it copies the
  formatted result to your clipboard and shows a toast.
- 100% local — the formatting library (`sql-formatter`, MIT licensed) is
  bundled in `lib/`, nothing is sent over the network. That's a genuine
  selling point for the listing (DBAs are often touchy about pasting
  queries into random web tools).

## Known v1 limitations (be upfront about these, don't oversell)

- **No in-place formatting inside Monaco/CodeMirror-based editors**
  (Azure Data Studio web, most modern DB web consoles). Right-click still
  works there, it just falls back to clipboard-copy instead of direct
  replace, since injecting into those editors' internal state safely is
  a much bigger job than a prototype warrants. If reviews ask for it,
  that's the natural v2 feature.
- Only one query is formatted at a time via right-click (whatever text
  is selected). Multi-statement scripts work fine in the popup.

## Before publishing to the Chrome Web Store

1. **Icons**: `icons/*.png` are placeholder-quality (generated
   programmatically). Swap in a real logo before submitting — a rough
   logo hurts install conversion more than almost anything else on the
   store listing.
2. **Privacy**: since this only touches page content the user explicitly
   selects, and does everything locally, the privacy justification in
   the Chrome Web Store developer dashboard is straightforward — say so
   explicitly ("no data collected, no network requests").
3. **Developer account**: one-time $5 Chrome Web Store registration fee
   if you haven't paid it before.
4. **Test the context menu on a few real sites** you actually use
   (SSMS-adjacent web tools, phpMyAdmin, a GitHub gist, a Stack Overflow
   answer) before submitting — the in-place-replace vs clipboard-fallback
   branch is the one part of this that's genuinely hard to unit test.

## Monetization plan (lean, matches zero-budget approach)

Chrome Web Store no longer supports paid extensions or in-store payments
directly — you'd need your own licensing backend for a hard paywall, which
is extra infra for a prototype. Recommended path:

1. **Ship v1 free.** Priority right now is installs + reviews (social
   proof), not revenue — an extension with 0 reviews doesn't sell anyone
   on a locked premium tier.
2. Add a small "☕ Support this" link in the popup footer pointing to a
   Buy Me a Coffee or Gumroad pay-what-you-want page. Zero infra, testable
   in a day.
3. Once you have organic installs, add a real premium tier gated by a
   simple license key (checked against a Gumroad license-verification
   API call — free to implement, no backend of your own needed) for
   things like: saved snippet history, batch-format multiple queries,
   minify mode, more dialects pinned to the top. That's the actual
   $300/mo mechanism — free tier is the funnel, not the product.
