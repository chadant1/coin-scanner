# Coin Scanner

A free phone app for U.S. coins. No sign-in, no ads, no tracking.

**Point your phone's camera at a coin** and the app reads the date and lettering and checks the metal color. It then shows:

- **What the coin is**: series, years made, composition, weight, designer and how to judge wear
- **What it's worth** in each grade from G-4 (well worn) to MS-67 (superb uncirculated), with a quick **Circulated vs. High grade** summary
- **Key dates and rarities** for the year you scanned (e.g. 1909-S VDB, 1916-D Mercury dime, 1893-S Morgan)
- **Errors & varieties**: famous errors for that coin and year, plus a guide to minor errors (doubled dies, die chips, die cracks, cuds, repunched mint marks and dates, clashed dies, clips and more) with where to look on each coin, and one-tap links to the full year-by-year listings in free variety databases (Wexler's Die Varieties, CONECA Master Listing, NGC VarietyPlus, PCGS CoinFacts, Variety Vista)
- **Silver melt value** for silver coins, using the live silver price
- **Live price links** to eBay sold listings, PCGS and auction records
- **Mintages**: how many were made for each year and mint mark
- **My Coins**: save coins and see an estimated total (stored only on your phone)

It covers 37 U.S. coin series from 1859 to 2026: Indian and Lincoln cents, V/Buffalo/Jefferson nickels, Barber/Mercury/Roosevelt dimes, every quarter series through the 2026 Semiquincentennial designs, Barber through Kennedy halves, and Morgan, Peace, Ike, SBA, Sacagawea, Presidential and Silver Eagle dollars.

## Use it

Open the GitHub Pages link on your phone, then add it to your home screen:

- **iPhone:** Safari → Share → *Add to Home Screen*
- **Android:** Chrome menu ⋮ → *Install app*

After the first scan it works offline.

## How scanning works

Everything runs on the phone:

1. The camera photo is cropped to the coin.
2. The average color tells copper, silver-colored and golden coins apart.
3. Lighting is evened out so raised (embossed) lettering stands out.
4. The rim is "unrolled" into straight strips, so dates that curve along the edge become straight lines.
5. [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) text detection and recognition models (via [ONNX Runtime Web](https://onnxruntime.ai/)) find and read the text.
6. The date is decoded with a rule that it must be a real year (1793–2026). That fixes misreads like an old-style "1919" coming out as "1212".
7. The app ranks matching coin series. You can fix the year, color or coin type with one tap.

If the date isn't found automatically, **tap the date on your photo** and the app reads just that spot from several angles. Mint marks are tiny, so you pick them yourself.

The reader (about 15 MB) downloads once from the jsDelivr CDN on your first scan and is cached for offline use.

## About the values

Prices are built-in estimates of typical retail value for problem-free coins (late 2026 market). Dealers usually pay less. Cleaned or damaged coins are worth much less. Silver coins never show less than melt value. Always check live sold prices and use a professional grading service (PCGS, NGC, ANACS) for anything valuable.

To update prices or add coins, edit `js/data.js`. Each series has a `common` value row, `keys` (key dates) and `errors`.

## Data sources

- Values, key dates and error lists: compiled for this app (see `js/data.js`)
- Full minor-variety listings: linked out to [Wexler's Die Varieties](https://doubleddie.com), the [CONECA Master Listing](https://conecaonline.org), [NGC VarietyPlus](https://www.ngccoin.com/variety-plus/), [PCGS CoinFacts](https://www.pcgs.com/coinfacts) and [Variety Vista](https://varietyvista.com). The *Cherrypickers' Guide to Rare Die Varieties* is a paid book and isn't included.
- Mintage figures: the [OpenNumismat](https://opennumismat.github.io/) "Circulation coins of USA" catalogue (2024)

## Files

```
index.html             app page
css/styles.css         styles
js/data.js             coin database (series, values, key dates, errors)
js/mintages.js         mintage figures (from OpenNumismat)
js/varieties.js        minor-error guide, where-to-look notes, extra varieties, database links
js/scanner.js          camera, cropping, color detection
js/coinocr.js          on-device coin text reader (PaddleOCR + ONNX Runtime Web)
js/app.js              screens, matching, valuation, saved coins
sw.js                  offline support
manifest.webmanifest   install-to-home-screen settings
icons/                 app icons
```

No build step. It's plain HTML, CSS and JavaScript, hosted free on GitHub Pages.

## License

MIT. Use it, share it, improve it.
