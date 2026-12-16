# Majkey25 app directory

[majkey25.github.io](https://majkey25.github.io/) links to the project sites for SeliaScan, SeliaSheets, Intoniva and SeliaLists. Edit [index.html](index.html) to change a listing. Each project publishes its own pages.

## What happens to old links?

```mermaid
flowchart TD
    Request["Missing path"] --> F["Pages serves 404.html"]
    F --> M{"First segment is My-website-for-fun?"}
    M -->|Yes| Init["Replace that segment with init"]
    M -->|No| Stay["Show the missing page and directory link"]
```

The [fallback](404.html) preserves the remaining path, query and fragment. For example, `/My-website-for-fun/?lang=cs#contact` becomes `/init/?lang=cs#contact`. A lookalike such as `/My-website-for-fun-copy/` stays on the error page. Run `node --test _tests/redirect.test.mjs` to check both cases.

## Root files

- [app-ads.txt](app-ads.txt) contains the authorized seller record for SeliaScan’s Google Play and AdMob setup. Keep it at the domain root.
- [privacy.html](privacy.html) covers the directory website and contact details.
