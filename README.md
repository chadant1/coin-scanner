# Coin Scanner

A free phone app for U.S. coins. No sign-in, no ads, no tracking.

**Point your phone's camera at a coin** and the app reads the date and lettering and checks the metal color. It then shows:

- **What the coin is**: series, years made, composition, weight, designer and how to judge wear
- **What it's worth** in each grade from G-4 (well worn) to MS-67 (superb uncirculated), with a quick **Circulated vs. High grade** summary
- **Key dates and rarities** for the year you scanned (e.g. 1909-S VDB, 1916-D Mercury dime, 1893-S Morgan)
- **Known errors & varieties**: tap the button to see famous errors for that coin and year, what to look for and what they sell for
- **Silver melt value** for silver coins, using the live silver price
- **Live price links** to eBay sold listings, PCGS and auction records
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
3. [Tesseract.js](https://github.com/naptha/tesseract.js) reads the date and words (e.g. ONE CENT, QUARTER DOLLAR, a state name, PEACE), trying four rotations.
4. The app ranks matching coin series. You can fix the year, color or coin type with one tap.

Worn or shiny coins can be hard to read. If the date isn't found, type it in. Mint marks are tiny, so you pick them yourself.

## About the values

Prices are built-in estimates of typical retail value for problem-free coins (late 2026 market). Dealers usually pay less. Cleaned or damaged coins are worth much less. Silver coins never show less than melt value. Always check live sold prices and use a professional grading service (PCGS, NGC, ANACS) for anything valuable.

To update prices or add coins, edit `js/data.js`. Each series has a `common` value row, `keys` (key dates) and `errors`.

## Files

```
index.html             app page
css/styles.css         styles
js/data.js             coin database (series, values, key dates, errors)
js/scanner.js          camera, color detection, OCR
js/app.js              screens, matching, valuation, saved coins
sw.js                  offline support
manifest.webmanifest   install-to-home-screen settings
icons/                 app icons
```

No build step. It's plain HTML, CSS and JavaScript, hosted free on GitHub Pages.

## License

MIT. Use it, share it, improve it.
