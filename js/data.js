/* Coin Scanner — U.S. coin reference data
 * Values are approximate typical retail prices in U.S. dollars (late 2026 market),
 * for problem-free coins. Copper coins are priced as brown / red-brown; full red
 * and "full bands / full steps / full head" coins can bring much more.
 * Silver coins are never worth less than melt — the app shows melt when it's higher.
 * Always confirm big-money coins with live sold prices and a professional grader.
 */
(function () {
  const n = null;
  const GRADES = ["G-4", "F-12", "VF-20", "XF-40", "AU-50", "MS-60", "MS-63", "MS-65", "MS-67"];

  const GRADE_INFO = {
    "G-4": "Good — heavily worn. Outline, date and lettering readable, little inner detail.",
    "F-12": "Fine — moderate, even wear. Major design elements clear.",
    "VF-20": "Very Fine — light to moderate wear. Most details sharp.",
    "XF-40": "Extremely Fine — light wear only on the highest points.",
    "AU-50": "About Uncirculated — traces of wear, most mint luster left.",
    "MS-60": "Mint State — no wear, but many marks / dull luster.",
    "MS-63": "Choice Uncirculated — no wear, a few noticeable marks.",
    "MS-65": "Gem Uncirculated — no wear, strong luster, only minor marks.",
    "MS-67": "Superb Gem — nearly flawless. Rare for most dates.",
    "BU": "Brilliant Uncirculated — typical raw (ungraded) coin.",
    "MS-69": "Graded MS-69 by PCGS/NGC.",
    "MS-70": "Graded MS-70 (perfect) by PCGS/NGC."
  };

  const MINT_NAMES = {
    P: "Philadelphia", D: "Denver", S: "San Francisco", O: "New Orleans", CC: "Carson City", W: "West Point"
  };

  const SERIES = [
    /* ============================ CENTS ============================ */
    {
      id: "indian-cent", name: "Indian Head Cent", nick: "Indian penny", denom: "cent",
      years: [1859, 1909], metal: "copper",
      composition: "1859–1864: 88% copper, 12% nickel (4.67 g). 1864–1909: bronze, 95% copper (3.11 g).",
      weight: "3.11 g (bronze)", diameter: "19 mm", designer: "James B. Longacre",
      mints: ["P", "S"], mintNote: "Philadelphia has no mint mark. An 'S' (1908–1909 only) is on the back, below the wreath.",
      about: "Liberty wearing a Native American feather headdress. A classic 19th-century collectible and the predecessor to the Lincoln cent.",
      wear: "Check the word LIBERTY on the headband — all letters readable means Fine or better. Look at the feather tips and hair ribbon for wear.",
      keywords: ["ONE CENT", "UNITED STATES OF AMERICA", "LIBERTY"],
      common: [3, 6, 9, 16, 30, 45, 80, 250, n],
      commonNote: "Typical 1880–1907 date.",
      keys: [
        { label: "1877", year: 1877, mint: "P", v: [1100, 2000, 2600, 3500, 4500, 5500, 9000, 25000, n], note: "The key date of the series. Many fakes — altered 1875/1879 dates." },
        { label: "1909-S", year: 1909, mint: "S", v: [600, 750, 850, 1000, 1200, 1500, 2000, 4000, n], note: "Only 309,000 minted." },
        { label: "1908-S", year: 1908, mint: "S", v: [100, 150, 200, 250, 350, 450, 650, 1500, n] },
        { label: "1872", year: 1872, mint: "P", v: [120, 350, 450, 600, 800, 1100, 2000, 6000, n] },
        { label: "1871", year: 1871, mint: "P", v: [70, 200, 300, 400, 500, 650, 1000, 4500, n] },
        { label: "1869", year: 1869, mint: "P", v: [100, 300, 400, 550, 650, 800, 1200, 4000, n] },
        { label: "1864 'L' on ribbon", year: 1864, mint: "P", v: [70, 175, 250, 300, 350, 425, 600, 2500, n], note: "Look for a tiny 'L' (Longacre) on the ribbon behind the neck." },
        { label: "1859 (first year)", year: 1859, mint: "P", v: [20, 30, 60, 150, 225, 300, 500, 3000, n], note: "One-year type with a laurel wreath reverse." }
      ],
      errors: [
        { name: "1873 Doubled LIBERTY", years: [1873], value: "$300 (G) – $15,000+ (MS)", look: "Strong doubling on the letters of LIBERTY on the headband." },
        { name: "1888/7 Overdate", years: [1888], value: "$1,000 – $25,000+", look: "Traces of a 7 under the last 8 of the date." },
        { name: "1894/1894 Repunched Date", years: [1894], value: "$40 – $1,500", look: "The whole date punched twice; clear doubling in the digits." },
        { name: "1869/69 Repunched Date", years: [1869], value: "$300 – $3,000", look: "Doubling visible on the 1 and 8." },
        { name: "Off-center strikes, clips & laminations", years: [], value: "$20 – $500+", look: "Design not centered, a curved bite missing from the edge, or peeling metal." }
      ]
    },
    {
      id: "wheat-cent", name: "Lincoln Wheat Cent", nick: "Wheat penny", denom: "cent",
      years: [1909, 1958], metal: "copper",
      composition: "Bronze 95% copper (3.11 g). 1943: zinc-coated steel (2.70 g, silver colored). 1944–1946: brass from recycled shell casings.",
      weight: "3.11 g (1943 steel: 2.70 g)", diameter: "19.05 mm", designer: "Victor David Brenner",
      mints: ["P", "D", "S"], mintNote: "Mint mark is under the date. Philadelphia has none.",
      about: "The first U.S. coin to feature a real person. The back shows two wheat stalks. Billions were made, but several dates and errors are valuable.",
      wear: "Check Lincoln's cheekbone and jaw, and the lines on the wheat stalks — sharp separated lines mean little wear.",
      keywords: ["ONE CENT", "LIBERTY", "IN GOD WE TRUST", "E PLURIBUS UNUM", "UNITED STATES OF AMERICA"],
      common: [0.05, 0.1, 0.15, 0.25, 0.5, 1, 3, 10, 150],
      commonNote: "Typical 1940s–1950s date. Earlier 1910s–1920s dates are worth a bit more in every grade.",
      keys: [
        { label: "1909-S VDB", year: 1909, mint: "S", v: [750, 1000, 1150, 1400, 1650, 1850, 2400, 4500, n], note: "THE key Lincoln cent. VDB initials at the bottom of the back. Watch for added 'S' fakes." },
        { label: "1909-S", year: 1909, mint: "S", v: [90, 125, 150, 200, 275, 325, 450, 1200, n] },
        { label: "1909 VDB", year: 1909, mint: "P", v: [12, 15, 17, 20, 25, 30, 40, 90, 400], note: "Initials 'VDB' at the bottom of the reverse. Very collectible first-year coin." },
        { label: "1914-D", year: 1914, mint: "D", v: [200, 350, 500, 1000, 1800, 3000, 5000, 15000, n], note: "Beware altered 1944-D coins (the 4 is spaced differently)." },
        { label: "1922 No D (Plain)", year: 1922, mint: "P", v: [500, 900, 1200, 2000, 4000, 9000, 20000, n, n], note: "All 1922 cents were struck in Denver; a worn die left no D. Only 'strong reverse' coins bring full value." },
        { label: "1924-D", year: 1924, mint: "D", v: [40, 70, 100, 200, 300, 400, 800, 3000, n] },
        { label: "1931-S", year: 1931, mint: "S", v: [100, 120, 130, 150, 175, 200, 250, 500, n], note: "Only 866,000 minted." },
        { label: "1955 Doubled Die Obverse", year: 1955, mint: "P", v: [n, 1200, 1400, 1700, 2200, 3000, 5000, 15000, n], note: "Bold doubling on the date and LIBERTY — visible without a magnifier." },
        { label: "1943 Steel (P, D or S)", year: 1943, mint: "P", mintsAny: true, v: [0.25, 0.4, 0.5, 0.75, 1, 2, 5, 15, 75], note: "Wartime steel cent — common. A magnet sticks to it. If it does NOT stick and it's copper colored, see errors!" }
      ],
      errors: [
        { name: "1943 Copper (bronze) cent", years: [1943], value: "$100,000 – $1,000,000+", look: "A 1943 cent that is copper colored and does NOT stick to a magnet. Most are plated steel or altered 1948s — get it authenticated." },
        { name: "1944 Steel cent", years: [1944], value: "$75,000 – $400,000+", look: "A 1944 cent that is silver colored and sticks to a magnet." },
        { name: "1955 Doubled Die Obverse", years: [1955], value: "$1,200 – $15,000+", look: "Dramatic doubling on the date, LIBERTY and IN GOD WE TRUST." },
        { name: "1958 Doubled Die Obverse", years: [1958], value: "$300,000+ (3 known)", look: "Strong doubling on IN GOD WE TRUST and LIBERTY." },
        { name: "1922 No D", years: [1922], value: "$500 – $20,000", look: "No mint mark under the date on a 1922 cent." },
        { name: "1917 Doubled Die Obverse", years: [1917], value: "$150 – $5,000+", look: "Doubling on IN GOD WE TRUST and the date." },
        { name: "1936 Doubled Die Obverse", years: [1936], value: "$100 – $2,000+", look: "Doubling on IN GOD WE TRUST and LIBERTY." },
        { name: "1941 Doubled Die Obverse", years: [1941], value: "$50 – $1,500+", look: "Doubling on IN GOD WE TRUST and LIBERTY." },
        { name: "1951-D D over S / 1946-S over D / 1956-D D over D", years: [1946, 1951, 1956], value: "$10 – $300", look: "A second mint mark letter visible under or beside the main one (use a magnifier)." },
        { name: "Off-center, clipped, struck-through, die breaks", years: [], value: "$5 – $500+", look: "Misaligned design, curved missing piece of edge, extra raised blobs (cuds) or grease-filled letters." }
      ]
    },
    {
      id: "memorial-cent", name: "Lincoln Memorial Cent", nick: "Memorial penny", denom: "cent",
      years: [1959, 2008], metal: "copper",
      composition: "1959–mid 1982: 95% copper (3.11 g). Mid 1982–2008: copper-plated zinc (2.5 g).",
      weight: "3.11 g (copper) / 2.5 g (zinc)", diameter: "19.05 mm", designer: "Victor D. Brenner (front), Frank Gasparro (back)",
      mints: ["P", "D", "S"], mintNote: "Mint mark is under the date. Philadelphia has none. 'S' coins are mostly proofs (and some 1968–1974 circulation coins).",
      about: "Lincoln Memorial building on the back. Pre-1982 coins are solid copper — worth a little more than face for their metal. Tip: weigh a 1982 cent (3.1 g = copper, 2.5 g = zinc).",
      wear: "Look at Lincoln's cheek and jaw, and the steps and columns of the Memorial.",
      keywords: ["ONE CENT", "LIBERTY", "IN GOD WE TRUST", "E PLURIBUS UNUM", "UNITED STATES OF AMERICA"],
      common: [0.01, 0.01, 0.02, 0.02, 0.03, 0.1, 0.25, 1, 15],
      commonNote: "Most dates. Pre-1982 copper cents contain about 2–3¢ of copper.",
      keys: [
        { label: "1969-S Doubled Die Obverse", year: 1969, mint: "S", v: [n, n, n, 25000, 35000, 45000, 60000, 100000, n], note: "Very rare. Strong doubling on the date and LIBERTY." },
        { label: "1972 Doubled Die Obverse", year: 1972, mint: "P", v: [n, n, n, 300, 400, 500, 700, 1000, n], note: "Bold doubling on LIBERTY, IN GOD WE TRUST and the date." },
        { label: "1983 Doubled Die Reverse", year: 1983, mint: "P", v: [n, n, n, n, 150, 200, 300, 500, n], note: "Doubling on ONE CENT and E PLURIBUS UNUM on the back." },
        { label: "1984 Doubled Ear", year: 1984, mint: "P", v: [n, n, n, n, 100, 150, 200, 300, n], note: "Lincoln appears to have an extra earlobe." },
        { label: "1995 Doubled Die Obverse", year: 1995, mint: "P", v: [n, n, n, n, 20, 25, 30, 50, 150], note: "Doubling clearest on LIBERTY. Found in circulation!" },
        { label: "1992 Close AM", year: 1992, mint: "P", v: [n, n, n, 2000, 3000, 5000, 10000, 20000, n], note: "The A and M in AMERICA nearly touch on the back (should be spaced on 1992)." },
        { label: "1999 Wide AM", year: 1999, mint: "P", v: [n, n, n, 100, 200, 300, 500, 1000, n], note: "Wide gap between A and M in AMERICA." },
        { label: "1970-S Small Date", year: 1970, mint: "S", v: [n, n, n, 15, 25, 35, 50, 100, n], note: "The 7 in the date sits level with the other digits ('high 7')." }
      ],
      errors: [
        { name: "1969-S Doubled Die Obverse", years: [1969], value: "$25,000 – $100,000+", look: "Bold doubling on the date, LIBERTY and IN GOD WE TRUST." },
        { name: "1972 Doubled Die Obverse", years: [1972], value: "$300 – $1,500", look: "Obvious doubling on all lettering on the front." },
        { name: "1983 Doubled Die Reverse", years: [1983], value: "$150 – $500", look: "Doubled ONE CENT and E PLURIBUS UNUM." },
        { name: "1984 Doubled Ear", years: [1984], value: "$100 – $300", look: "A second earlobe below Lincoln's ear." },
        { name: "1995 Doubled Die Obverse", years: [1995], value: "$20 – $150 (more in top grades)", look: "Doubling on LIBERTY and IN GOD WE TRUST." },
        { name: "1992 Close AM / 1998–2000 Wide AM", years: [1992, 1998, 1999, 2000], value: "$5 – $20,000 depending on year", look: "Compare the gap between A and M in AMERICA on the back." },
        { name: "1982 Small Date / Large Date, copper vs zinc", years: [1982], value: "Face – $5 for normal; 1982-D Small Date on copper = unique ($10,000+)", look: "1982 has 7 varieties. Weigh it: 3.1 g copper, 2.5 g zinc." },
        { name: "1983 struck on copper planchet", years: [1983], value: "$5,000 – $15,000+", look: "A 1983 cent weighing 3.1 g instead of 2.5 g." },
        { name: "1990 No S proof", years: [1990], value: "$3,000 – $10,000+", look: "A mirror-like proof 1990 cent with no S mint mark." },
        { name: "1974 Aluminum cent", years: [1974], value: "Not legal to own", look: "Experimental pattern; considered U.S. government property." },
        { name: "Zinc 'bubbling', off-center, clipped, struck on dime planchet", years: [], value: "$5 – $1,000+", look: "Silver-colored, very thin cent = possibly struck on a dime blank (rare). Bubbled plating is damage, not valuable." }
      ]
    },
    {
      id: "bicentennial-cent", name: "Lincoln Bicentennial Cent", nick: "2009 penny", denom: "cent",
      years: [2009, 2009], metal: "copper",
      composition: "Circulation: copper-plated zinc (2.5 g). Collector sets: 95% copper (3.11 g).",
      weight: "2.5 g", diameter: "19.05 mm", designer: "Various U.S. Mint artists",
      mints: ["P", "D", "S"], mintNote: "Mint mark under the date. 2009-P cents DO have a 'P'.",
      about: "Four one-year designs for Lincoln's 200th birthday: Birth & Early Childhood (log cabin), Formative Years (reading on a log), Professional Life (Illinois Capitol) and Presidency (unfinished U.S. Capitol dome).",
      wear: "Check Lincoln's cheek and the high points of the reverse scene.",
      keywords: ["ONE CENT", "LIBERTY", "IN GOD WE TRUST", "E PLURIBUS UNUM"],
      common: [0.01, 0.01, 0.02, 0.02, 0.05, 0.25, 0.5, 2, 20],
      commonNote: "Any of the four designs.",
      keys: [],
      errors: [
        { name: "Formative Years 'Skeleton Finger'", years: [2009], value: "$10 – $50", look: "A die crack makes Lincoln's finger look long and bony." },
        { name: "Formative Years doubled die reverse", years: [2009], value: "$10 – $100", look: "Doubling on Lincoln's hand or the log." },
        { name: "Copper (95%) collector cents found in circulation", years: [2009], value: "$1 – $5", look: "Weighs 3.1 g instead of 2.5 g; satin finish." }
      ]
    },
    {
      id: "shield-cent", name: "Lincoln Shield Cent", nick: "Shield penny", denom: "cent",
      years: [2010, 2025], metal: "copper",
      composition: "Copper-plated zinc (97.5% zinc).",
      weight: "2.5 g", diameter: "19.05 mm", designer: "Lyndall Bass (back)",
      mints: ["P", "D", "S"], mintNote: "Mint mark under the date. Philadelphia has none — except 2017, which has a 'P'.",
      about: "Union Shield on the back, symbolizing Lincoln preserving the Union. The U.S. Mint struck its final circulating penny on November 12, 2025, ending 232 years of production. Pennies remain legal tender.",
      wear: "Check Lincoln's cheek and the scroll across the shield.",
      keywords: ["ONE CENT", "LIBERTY", "IN GOD WE TRUST", "E PLURIBUS UNUM"],
      common: [0.01, 0.01, 0.01, 0.01, 0.02, 0.1, 0.25, 1, 15],
      commonNote: "Most dates. Final-year 2025 cents are popular but common.",
      keys: [],
      errors: [
        { name: "2017-P (first P mint mark on a cent)", years: [2017], value: "Face – $1 (more in top grades)", look: "A 'P' under the date — a one-year feature, not an error." },
        { name: "Shield doubled die reverses (various years)", years: [2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019], value: "$5 – $100", look: "Doubling on ONE CENT or E PLURIBUS UNUM." },
        { name: "Missing clad / zinc showing, off-center, die cracks", years: [], value: "$2 – $200", look: "Note: green or bubbled zinc is environmental damage, not an error." }
      ]
    },

    /* ============================ NICKELS ============================ */
    {
      id: "liberty-nickel", name: "Liberty Head \"V\" Nickel", nick: "V nickel", denom: "nickel",
      years: [1883, 1912], metal: "silver",
      composition: "75% copper, 25% nickel.", weight: "5.0 g", diameter: "21.2 mm", designer: "Charles E. Barber",
      mints: ["P", "D", "S"], mintNote: "Only 1912 has a mint mark (D or S), on the back left of CENTS.",
      about: "Liberty's head with a coronet on the front, a big Roman numeral V on the back. The first 1883 coins lacked the word CENTS.",
      wear: "Check the letters of LIBERTY on the coronet and the hair curls above the forehead.",
      keywords: ["LIBERTY", "E PLURIBUS UNUM", "CENTS", "UNITED STATES OF AMERICA"],
      common: [2, 5, 12, 25, 50, 80, 150, 500, n],
      commonNote: "Typical 1890–1912 date.",
      keys: [
        { label: "1885", year: 1885, mint: "P", v: [450, 900, 1100, 1300, 1700, 2000, 3000, 7000, n], note: "The key date." },
        { label: "1886", year: 1886, mint: "P", v: [200, 450, 600, 800, 1100, 1500, 2400, 5500, n] },
        { label: "1912-S", year: 1912, mint: "S", v: [90, 180, 300, 600, 900, 1300, 2000, 4500, n] },
        { label: "1883 No CENTS", year: 1883, mint: "P", v: [6, 8, 10, 12, 15, 25, 40, 200, n], note: "Original design without the word CENTS." },
        { label: "1883 With CENTS", year: 1883, mint: "P", v: [20, 40, 60, 100, 150, 200, 300, 800, n] }
      ],
      errors: [
        { name: "1883 No CENTS 'Racketeer' nickels", years: [1883], value: "$20 – $1,000", look: "Some were gold-plated and passed as $5 gold pieces. Plated ones are worth less than originals." },
        { name: "1913 Liberty nickel", years: [1913], value: "$3,000,000+ (5 known)", look: "Made without authorization. Any you find is almost certainly an altered 1912." },
        { name: "Repunched dates (1899, 1900 and others)", years: [1899, 1900], value: "$30 – $500", look: "Faint second outline on the date digits." }
      ]
    },
    {
      id: "buffalo-nickel", name: "Buffalo Nickel", nick: "Indian Head nickel", denom: "nickel",
      years: [1913, 1938], skipYears: [1922, 1932, 1933], metal: "silver",
      composition: "75% copper, 25% nickel.", weight: "5.0 g", diameter: "21.2 mm", designer: "James Earle Fraser",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the back, below FIVE CENTS.",
      about: "An American bison on the back and a Native American portrait on the front. The date is on a raised area that wore off easily — 'no date' buffalos are common.",
      wear: "Check the date (fully readable?), the bison's horn and hip, and the Native American's hair braid.",
      keywords: ["FIVE CENTS", "LIBERTY", "E PLURIBUS UNUM", "UNITED STATES OF AMERICA"],
      common: [1.5, 3, 4, 8, 15, 30, 50, 100, 400],
      commonNote: "Typical 1930s date with a full date. 'No date' coins: about 25–50¢.",
      keys: [
        { label: "1918/7-D Overdate", year: 1918, mint: "D", v: [1100, 3000, 4500, 8000, 10000, 20000, 35000, 200000, n], note: "A 7 visible under the 8." },
        { label: "1937-D 3-Legged", year: 1937, mint: "D", v: [800, 1000, 1100, 1300, 1700, 2800, 5000, 15000, n], note: "The bison's front right leg is missing (over-polished die)." },
        { label: "1913-S Type 2", year: 1913, mint: "S", v: [300, 550, 650, 800, 1000, 1200, 1700, 3500, n], note: "Flat ground under the bison." },
        { label: "1921-S", year: 1921, mint: "S", v: [100, 300, 700, 1200, 1700, 2000, 3000, 7000, n] },
        { label: "1924-S", year: 1924, mint: "S", v: [40, 150, 550, 1100, 1700, 2500, 4000, 9000, n] },
        { label: "1926-S", year: 1926, mint: "S", v: [25, 100, 350, 1000, 2500, 5000, 10000, 100000, n] },
        { label: "1936-D 3½ Legs", year: 1936, mint: "D", v: [n, 900, 1500, 2500, 4000, 8000, n, n, n] },
        { label: "1938-D/S", year: 1938, mint: "D", v: [8, 12, 15, 20, 30, 40, 60, 100, 600], note: "Traces of an S under the D." },
        { label: "1913 Type 1 (raised mound)", year: 1913, mint: "P", v: [10, 15, 18, 22, 30, 40, 55, 120, 600], note: "Bison stands on a raised mound." }
      ],
      errors: [
        { name: "1937-D Three-Legged Buffalo", years: [1937], value: "$800 – $15,000+", look: "Front right leg missing. Fakes exist — the real one has a 'pitted' area and a stream of 'urine' below the belly." },
        { name: "1936-D Three-and-a-Half Legs", years: [1936], value: "$900 – $8,000+", look: "Front leg partially missing." },
        { name: "1918/7-D Overdate", years: [1918], value: "$1,100 – $200,000", look: "The ghost of a 7 under the last 8." },
        { name: "1916 Doubled Die Obverse", years: [1916], value: "$3,000 – $150,000+", look: "Doubling on the date, especially the 1 and 6." },
        { name: "1914/3 Overdate", years: [1914], value: "$300 – $10,000", look: "Remnants of a 3 under the 4." },
        { name: "1935 Doubled Die Reverse", years: [1935], value: "$75 – $3,000", look: "Doubling on FIVE CENTS and E PLURIBUS UNUM." },
        { name: "1938-D/D and 1938-D/S", years: [1938], value: "$10 – $600", look: "Repunched mint marks under FIVE CENTS." }
      ]
    },
    {
      id: "jefferson-nickel", name: "Jefferson Nickel", nick: "Nickel", denom: "nickel",
      years: [1938, 2025], skipYears: [1943, 1944, 1945], metal: "silver",
      composition: "75% copper, 25% nickel (except 1942–1945 wartime silver nickels — see War Nickel).", weight: "5.0 g", diameter: "21.2 mm", designer: "Felix Schlag (2006+ front: Jamie Franki)",
      mints: ["P", "D", "S"], mintNote: "1938–1964: right of Monticello on the back. 1968+: front, under the date. 1965–1967: none. 'P' since 1980.",
      about: "Thomas Jefferson and his home, Monticello. 2004–2005 'Westward Journey' coins have special designs (peace medal, keelboat, bison, ocean view). Since 2006 Jefferson faces forward.",
      wear: "Look at Jefferson's cheekbone and hair, and the steps of Monticello — 5 or 6 full steps earn a 'Full Steps' premium.",
      keywords: ["MONTICELLO", "FIVE CENTS", "IN GOD WE TRUST", "LIBERTY", "E PLURIBUS UNUM"],
      common: [0.05, 0.05, 0.05, 0.1, 0.15, 0.5, 1, 5, 50],
      commonNote: "Most dates. 1938–1941 dates are worth a little more.",
      keys: [
        { label: "1939-D", year: 1939, mint: "D", v: [5, 12, 20, 35, 60, 85, 120, 200, n] },
        { label: "1939-S", year: 1939, mint: "S", v: [1, 2, 4, 8, 15, 30, 45, 80, n] },
        { label: "1950-D", year: 1950, mint: "D", v: [4, 8, 10, 12, 15, 18, 22, 35, 200], note: "Lowest mintage regular Jefferson nickel (2.6 million); widely hoarded." },
        { label: "1939 Doubled MONTICELLO", year: 1939, mint: "P", v: [n, 60, 90, 150, 250, 350, 600, 1500, n], note: "Doubling on MONTICELLO and FIVE CENTS." }
      ],
      errors: [
        { name: "1939 Doubled MONTICELLO & FIVE CENTS", years: [1939], value: "$60 – $1,500+", look: "Clear doubling of the letters on the back." },
        { name: "1949-D D over S", years: [1949], value: "$50 – $800", look: "An S visible under the D mint mark." },
        { name: "1954-S S over D / 1955-D D over S", years: [1954, 1955], value: "$10 – $300", look: "Repunched mint mark of a different letter." },
        { name: "1971 No S proof", years: [1971], value: "$800 – $2,500", look: "A mirror proof 1971 nickel without an S mint mark." },
        { name: "2005-D 'Speared Bison'", years: [2005], value: "$50 – $300", look: "A die gouge makes a line that looks like a spear through the bison." },
        { name: "2004/2005 Westward Journey designs", years: [2004, 2005], value: "Face – $1", look: "Peace medal, keelboat, bison and 'Ocean in view' designs — not errors, but fun to collect." },
        { name: "Full Steps (not an error)", years: [], value: "2× – 50× the normal price", look: "5 or 6 complete, unbroken steps on Monticello." },
        { name: "Off-center, clipped, struck on cent planchet", years: [], value: "$10 – $1,000+", look: "Copper-colored nickel = struck on a cent blank (rare)." }
      ]
    },
    {
      id: "war-nickel", name: "Jefferson War Nickel (Silver)", nick: "Silver war nickel", denom: "nickel",
      years: [1942, 1945], metal: "silver", silverOz: 0.05626,
      composition: "56% copper, 35% silver, 9% manganese.", weight: "5.0 g", diameter: "21.2 mm", designer: "Felix Schlag",
      mints: ["P", "D", "S"], mintNote: "Large mint mark ABOVE Monticello's dome on the back — the first U.S. coins with a 'P'. (Some 1942 nickels are regular copper-nickel without the large mark.)",
      about: "Nickel was needed for the war, so 1942–1945 nickels were made with 35% silver. Easy to spot by the big P, D or S above Monticello.",
      wear: "Monticello's steps and Jefferson's cheek and hair.",
      keywords: ["MONTICELLO", "FIVE CENTS", "IN GOD WE TRUST", "LIBERTY"],
      common: [n, n, n, n, n, 4, 8, 15, 100],
      commonNote: "Circulated war nickels trade at about silver melt value.",
      keys: [
        { label: "1943/2-P Overdate", year: 1943, mint: "P", v: [n, 200, 250, 300, 400, 500, 700, 1500, n], note: "A 2 visible under the 3." },
        { label: "1943-P Doubled Eye", year: 1943, mint: "P", v: [n, 30, 40, 60, 90, 120, 200, 600, n], note: "Jefferson's eye is doubled." }
      ],
      errors: [
        { name: "1943/2-P Overdate", years: [1943], value: "$200 – $1,500+", look: "Remnant of a 2 under the 3 in the date." },
        { name: "1943-P Doubled Eye", years: [1943], value: "$30 – $600", look: "Doubled outline of Jefferson's eye." },
        { name: "1945-P Doubled Die Reverse", years: [1945], value: "$20 – $500", look: "Doubling on the back lettering." },
        { name: "1944 with no mint mark", years: [1944], value: "Counterfeit warning", look: "Real 1944 nickels all have a large mint mark. Ones without were made by counterfeiter Francis Henning." }
      ]
    },

    /* ============================ DIMES ============================ */
    {
      id: "barber-dime", name: "Barber Dime", nick: "Liberty Head dime", denom: "dime",
      years: [1892, 1916], metal: "silver", silverOz: 0.07234,
      composition: "90% silver, 10% copper.", weight: "2.50 g", diameter: "17.9 mm", designer: "Charles E. Barber",
      mints: ["P", "O", "S", "D"], mintNote: "Mint mark on the back, below the wreath.",
      about: "Liberty wearing a laurel wreath and a headband marked LIBERTY. The back says ONE DIME inside a wreath.",
      wear: "The letters of LIBERTY on the headband — all visible means Fine or better.",
      keywords: ["ONE DIME", "UNITED STATES OF AMERICA", "LIBERTY"],
      common: [4, 15, 28, 50, 90, 150, 250, 650, n],
      commonNote: "Typical date.",
      keys: [
        { label: "1894-S", year: 1894, mint: "S", v: [n, n, n, n, n, n, 1500000, n, n], note: "Only 24 struck, about 9 known." },
        { label: "1895-O", year: 1895, mint: "O", v: [400, 900, 1300, 2200, 3500, 6000, 10000, 20000, n], note: "The key date for collectors." },
        { label: "1901-S", year: 1901, mint: "S", v: [80, 300, 450, 550, 700, 1000, 1500, 3500, n] },
        { label: "1903-S", year: 1903, mint: "S", v: [80, 400, 650, 900, 1100, 1300, 2000, 3500, n] },
        { label: "1896-S", year: 1896, mint: "S", v: [250, 350, 400, 500, 600, 800, 1200, 3000, n] }
      ],
      errors: [
        { name: "1905-O Micro O", years: [1905], value: "$50 – $2,000", look: "A tiny O mint mark." },
        { name: "1893/2 Overdate", years: [1893], value: "$150 – $3,000", look: "Traces of a 2 under the 3." },
        { name: "Off-center strikes & clips", years: [], value: "$50 – $1,000", look: "Rare on this series." }
      ]
    },
    {
      id: "mercury-dime", name: "Mercury Dime", nick: "Winged Liberty dime", denom: "dime",
      years: [1916, 1945], skipYears: [1922, 1932, 1933], metal: "silver", silverOz: 0.07234,
      composition: "90% silver, 10% copper.", weight: "2.50 g", diameter: "17.9 mm", designer: "Adolph A. Weinman",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the back, left of the fasces (bundle of sticks).",
      about: "Liberty wearing a winged cap (people mistook her for Mercury). The back shows a fasces and olive branch. 'Full Bands' — the bands across the fasces fully split — earn a big premium.",
      wear: "Check the hair lines and wing feathers, and the horizontal bands on the fasces.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "ONE DIME", "E PLURIBUS UNUM", "UNITED STATES OF AMERICA"],
      common: [n, n, 4, 5, 6, 8, 12, 25, 150],
      commonNote: "Typical 1934–1945 date. Circulated commons trade near silver melt.",
      keys: [
        { label: "1916-D", year: 1916, mint: "D", v: [1000, 2200, 3500, 5500, 7500, 10000, 15000, 25000, n], note: "Only 264,000 minted. Many fakes — added D mint marks." },
        { label: "1921", year: 1921, mint: "P", v: [75, 200, 400, 700, 1000, 1400, 2000, 3500, n] },
        { label: "1921-D", year: 1921, mint: "D", v: [100, 300, 500, 900, 1300, 1700, 2500, 4500, n] },
        { label: "1942/1", year: 1942, mint: "P", v: [600, 900, 1100, 1500, 2500, 3500, 6000, 15000, n], note: "A 1 visible under the 2." },
        { label: "1942/1-D", year: 1942, mint: "D", v: [700, 1000, 1300, 1700, 2800, 4500, 7000, 20000, n] },
        { label: "1926-S", year: 1926, mint: "S", v: [25, 60, 100, 300, 600, 1300, 2000, 3500, n] },
        { label: "1931-D", year: 1931, mint: "D", v: [12, 20, 25, 40, 60, 90, 120, 300, n] }
      ],
      errors: [
        { name: "1942/1 Overdate (P and D)", years: [1942], value: "$600 – $20,000+", look: "The top of a 1 visible inside the 2." },
        { name: "1945-S Micro S", years: [1945], value: "$5 – $500", look: "A noticeably tiny S mint mark." },
        { name: "Full Bands (not an error)", years: [], value: "2× – 100× more", look: "Both center bands on the fasces fully separated." },
        { name: "1916-D counterfeits", years: [1916], value: "Warning", look: "Many fake D's are glued or added. Have any 1916-D authenticated." }
      ]
    },
    {
      id: "roosevelt-silver", name: "Roosevelt Dime (Silver)", nick: "Silver dime", denom: "dime",
      years: [1946, 1964], metal: "silver", silverOz: 0.07234,
      composition: "90% silver, 10% copper.", weight: "2.50 g", diameter: "17.9 mm", designer: "John R. Sinnock",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the back, left of the torch.",
      about: "Franklin D. Roosevelt on the front, a torch with olive and oak branches on the back. Every 1964-and-earlier dime is 90% silver — check the edge: solid silver, no copper stripe.",
      wear: "Roosevelt's hair above the ear and the horizontal lines on the torch.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "ONE DIME", "E PLURIBUS UNUM", "UNITED STATES OF AMERICA"],
      common: [n, n, n, n, n, 5, 6, 12, 40],
      commonNote: "Circulated dimes trade at silver melt.",
      keys: [
        { label: "1949-S", year: 1949, mint: "S", v: [n, n, 5, 8, 15, 25, 35, 80, n] },
        { label: "1955", year: 1955, mint: "P", v: [n, n, n, n, 5, 6, 8, 15, n], note: "Lowest mintage of the silver Roosevelts." }
      ],
      errors: [
        { name: "1964-D Doubled Die Reverse", years: [1964], value: "$100 – $1,500", look: "Doubling on ONE DIME and the torch." },
        { name: "1950-S S over D", years: [1950], value: "$50 – $400", look: "A D under the S mint mark." },
        { name: "1960 & 1963 Doubled Die proofs", years: [1960, 1963], value: "$50 – $500", look: "Doubling on IN GOD WE TRUST (1960) or the reverse (1963)." },
        { name: "Full Torch / Full Bands (not an error)", years: [], value: "Big premiums in MS-65+", look: "Fully separated horizontal bands on the torch." }
      ]
    },
    {
      id: "roosevelt-clad", name: "Roosevelt Dime (Clad)", nick: "Dime", denom: "dime",
      years: [1965, 2025], metal: "silver",
      composition: "Copper-nickel clad over pure copper (copper stripe on edge).", weight: "2.27 g", diameter: "17.9 mm", designer: "John R. Sinnock",
      mints: ["P", "D", "S", "W"], mintNote: "Since 1968 the mint mark is on the front, above the date. 1965–1967: none. 'P' since 1980.",
      about: "The modern dime. Nearly all are worth face value, but a few errors are very valuable.",
      wear: "Hair above Roosevelt's ear and the torch bands.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "ONE DIME", "E PLURIBUS UNUM"],
      common: [0.1, 0.1, 0.1, 0.1, 0.1, 0.25, 0.5, 2, 15],
      commonNote: "Most dates.",
      keys: [
        { label: "1982 No P", year: 1982, mint: "P", v: [n, n, 50, 75, 100, 125, 175, 350, n], note: "A 1982 dime with no mint mark (should have a P)." },
        { label: "1996-W", year: 1996, mint: "W", v: [n, n, n, n, n, 15, 18, 25, 45], note: "Issued only in 1996 mint sets for the dime's 50th anniversary." }
      ],
      errors: [
        { name: "1982 No P", years: [1982], value: "$50 – $350", look: "No mint mark above the date. Strong strikes are worth more." },
        { name: "1965 struck in silver (transitional)", years: [1965], value: "$5,000 – $10,000+", look: "A 1965 dime with no copper stripe on the edge, weighing 2.50 g." },
        { name: "No S proof dimes (1968, 1970, 1975, 1983)", years: [1968, 1970, 1975, 1983], value: "$1,000 – $450,000+ (1975 is ~2 known)", look: "Mirror-finish proof dime with no S." },
        { name: "Struck on cent planchet / off-center", years: [], value: "$50 – $1,000+", look: "Copper colored dime; misaligned design." }
      ]
    },

    /* ============================ QUARTERS ============================ */
    {
      id: "barber-quarter", name: "Barber Quarter", nick: "Liberty Head quarter", denom: "quarter",
      years: [1892, 1916], metal: "silver", silverOz: 0.18084,
      composition: "90% silver, 10% copper.", weight: "6.25 g", diameter: "24.3 mm", designer: "Charles E. Barber",
      mints: ["P", "O", "S", "D"], mintNote: "Mint mark on the back, below the eagle's tail.",
      about: "Liberty with a laurel wreath and LIBERTY headband; heraldic eagle on the back.",
      wear: "The letters of LIBERTY on the headband and the eagle's wing feathers.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "UNITED STATES OF AMERICA", "E PLURIBUS UNUM"],
      common: [12, 45, 75, 120, 220, 300, 500, 1200, n],
      commonNote: "Typical date.",
      keys: [
        { label: "1901-S", year: 1901, mint: "S", v: [9000, 25000, 30000, 35000, 40000, 50000, 70000, 100000, n], note: "The great rarity of the series." },
        { label: "1896-S", year: 1896, mint: "S", v: [1000, 3500, 5000, 7000, 9000, 12000, 20000, n, n] },
        { label: "1913-S", year: 1913, mint: "S", v: [1200, 4500, 5500, 6000, 6800, 8000, 10000, 20000, n] }
      ],
      errors: [
        { name: "1892 Type 1 vs Type 2 reverse", years: [1892], value: "Small premium", look: "Eagle's wing covers half (Type 1) or nearly all (Type 2) of the E in UNITED." },
        { name: "Overdates & repunched mint marks", years: [], value: "$50 – $2,000", look: "Doubled digits or letters." }
      ]
    },
    {
      id: "standing-liberty", name: "Standing Liberty Quarter", nick: "Standing Liberty", denom: "quarter",
      years: [1916, 1930], skipYears: [1922], metal: "silver", silverOz: 0.18084,
      composition: "90% silver, 10% copper.", weight: "6.25 g", diameter: "24.3 mm", designer: "Hermon A. MacNeil",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the front, left of the date, above the step.",
      about: "Liberty standing in a gateway holding a shield and olive branch. Early dates had raised dates that wore off; from 1925 the date was recessed. 'Full Head' coins bring big premiums.",
      wear: "Liberty's head, knee and shield. Is the date fully readable?",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "UNITED STATES OF AMERICA", "E PLURIBUS UNUM"],
      common: [n, 15, 25, 45, 75, 130, 250, 600, n],
      commonNote: "Typical 1925–1930 date. No-date coins: about melt.",
      keys: [
        { label: "1916", year: 1916, mint: "P", v: [4500, 10000, 13000, 16000, 19000, 22000, 30000, 50000, n], note: "Only 52,000 minted." },
        { label: "1918/7-S Overdate", year: 1918, mint: "S", v: [1500, 3500, 5000, 8000, 12000, 20000, 35000, n, n] },
        { label: "1921", year: 1921, mint: "P", v: [250, 700, 900, 1300, 1700, 2200, 3000, 5000, n] },
        { label: "1923-S", year: 1923, mint: "S", v: [400, 1000, 1300, 1900, 2400, 3000, 4000, 6000, n] },
        { label: "1927-S", year: 1927, mint: "S", v: [35, 250, 1100, 3000, 5000, 7000, 10000, 20000, n] },
        { label: "1917 Type 1", year: 1917, mint: "P", v: [40, 80, 100, 150, 200, 300, 400, 700, n], note: "Type 1 = Liberty's breast uncovered (1916–1917)." }
      ],
      errors: [
        { name: "1918/7-S Overdate", years: [1918], value: "$1,500 – $35,000+", look: "A 7 visible under the 8." },
        { name: "Full Head (not an error)", years: [], value: "2× – 10× more", look: "Liberty's helmet, hair and ear fully detailed." }
      ]
    },
    {
      id: "washington-silver", name: "Washington Quarter (Silver)", nick: "Silver quarter", denom: "quarter",
      years: [1932, 1964], skipYears: [1933], metal: "silver", silverOz: 0.18084,
      composition: "90% silver, 10% copper.", weight: "6.25 g", diameter: "24.3 mm", designer: "John Flanagan",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the back, below the eagle's wreath.",
      about: "George Washington on the front, an eagle on the back. All 1964-and-earlier quarters are 90% silver — no copper stripe on the edge.",
      wear: "Washington's hair around the ear and the eagle's breast feathers.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "UNITED STATES OF AMERICA", "E PLURIBUS UNUM"],
      common: [n, n, n, n, n, 10, 12, 25, 150],
      commonNote: "Circulated quarters trade at silver melt.",
      keys: [
        { label: "1932-D", year: 1932, mint: "D", v: [150, 200, 250, 350, 600, 1000, 1800, 10000, n], note: "Key date — 436,800 minted." },
        { label: "1932-S", year: 1932, mint: "S", v: [140, 180, 200, 250, 350, 500, 800, 3500, n] },
        { label: "1934 Doubled Die Obverse", year: 1934, mint: "P", v: [n, 100, 150, 250, 400, 600, 1200, 3000, n] },
        { label: "1937 Doubled Die Obverse", year: 1937, mint: "P", v: [n, 600, 800, 1000, 1500, 2000, 3000, 8000, n] },
        { label: "1943-S Doubled Die Obverse", year: 1943, mint: "S", v: [n, 60, 80, 150, 250, 400, 600, 1500, n] }
      ],
      errors: [
        { name: "1932-D and 1932-S keys", years: [1932], value: "$140 – $10,000+", look: "Check the mint mark under the wreath on the back." },
        { name: "1934 / 1937 / 1943-S Doubled Die Obverse", years: [1934, 1937, 1943], value: "$60 – $8,000", look: "Doubling on IN GOD WE TRUST and LIBERTY." },
        { name: "1950-D/S and 1950-S/D", years: [1950], value: "$50 – $1,000", look: "One mint mark letter over another." },
        { name: "1942-D Doubled Die Obverse", years: [1942], value: "$100 – $1,500", look: "Doubling on LIBERTY and the date." }
      ]
    },
    {
      id: "washington-clad", name: "Washington Quarter (Clad)", nick: "Quarter", denom: "quarter",
      years: [1965, 1998], skipYears: [1975, 1976], metal: "silver",
      composition: "Copper-nickel clad over pure copper.", weight: "5.67 g", diameter: "24.3 mm", designer: "John Flanagan",
      mints: ["P", "D", "S"], mintNote: "Since 1968 on the front, right of Washington's ponytail. 1965–1967: none. 'P' since 1980.",
      about: "The standard eagle-back quarter. 1975–1976 quarters carry the 1776-1976 Bicentennial design instead.",
      wear: "Washington's hair and the eagle's breast feathers.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "UNITED STATES OF AMERICA"],
      common: [0.25, 0.25, 0.25, 0.25, 0.25, 0.5, 1, 3, 40],
      commonNote: "Most dates.",
      keys: [
        { label: "1983-P", year: 1983, mint: "P", v: [n, n, n, n, 1, 5, 15, 60, 1500], note: "No mint sets were sold in 1983 — nice uncirculated coins are scarce." },
        { label: "1983-D", year: 1983, mint: "D", v: [n, n, n, n, 1, 4, 10, 40, 1000] },
        { label: "1982-P", year: 1982, mint: "P", v: [n, n, n, n, 1, 4, 10, 30, 1000] }
      ],
      errors: [
        { name: "1965 struck in silver (transitional)", years: [1965], value: "$7,000 – $15,000+", look: "No copper stripe on the edge; weighs 6.25 g instead of 5.67 g." },
        { name: "1970-D Doubled Die Obverse", years: [1970], value: "$100 – $500", look: "Doubling on IN GOD WE TRUST and LIBERTY." },
        { name: "Struck on a nickel or dime planchet", years: [], value: "$100 – $1,000+", look: "Too small/thin quarter with the design cut off." },
        { name: "Off-center, broadstrike, clipped", years: [], value: "$20 – $500", look: "Misaligned or missing part of the edge." }
      ]
    },
    {
      id: "bicentennial-quarter", name: "Bicentennial Quarter (1776-1976)", nick: "Drummer boy quarter", denom: "quarter",
      years: [1976, 1976], altYears: [1776], metal: "silver", silverOz: 0.0739,
      composition: "Copper-nickel clad (circulation). 'S' collector coins also made in 40% silver.", weight: "5.67 g (silver: 5.75 g)", diameter: "24.3 mm", designer: "Jack L. Ahr (reverse)",
      mints: ["P", "D", "S"], mintNote: "Mint mark right of Washington's ponytail. Philadelphia has none.",
      about: "Struck in 1975–1976, all dated 1776-1976, with a Colonial drummer on the back. Over 1.6 billion made — circulated ones are worth face value. Melt value applies to 40% silver 'S' coins only.",
      wear: "Washington's hair and the drummer's arm and drum.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "1776", "1976", "E PLURIBUS UNUM"],
      common: [0.25, 0.25, 0.25, 0.25, 0.25, 0.5, 1, 4, 100],
      commonNote: "Clad P or D quarter. A 40% silver 1976-S (uncirculated) is worth about melt + $1–3.",
      noMeltDefault: true,
      keys: [
        { label: "1976-S 40% silver", year: 1976, mint: "S", v: [n, n, n, n, n, n, n, n, n], note: "Collector issue; worth about silver melt. Silver ones have no copper stripe on the edge." }
      ],
      errors: [
        { name: "Doubled die obverses", years: [1976], value: "$20 – $300", look: "Doubling on LIBERTY or IN GOD WE TRUST." },
        { name: "Struck on 40% silver planchet (P or D)", years: [1976], value: "$500 – $2,500", look: "A 1976 P or D quarter with no copper stripe." },
        { name: "Off-center / clipped", years: [1976], value: "$20 – $300", look: "Misaligned or missing part of the edge." }
      ]
    },
    {
      id: "state-quarters", name: "50 State Quarters", nick: "State quarter", denom: "quarter",
      years: [1999, 2008], metal: "silver",
      composition: "Copper-nickel clad. Silver proofs (90%) were sold to collectors.", weight: "5.67 g", diameter: "24.3 mm", designer: "Restyled obverse by William Cousins; various reverses",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the front, right of Washington's ponytail.",
      about: "Five states per year in the order they joined the Union, 1999–2008. Circulated coins are worth face value; look for the famous error varieties.",
      wear: "Washington's hair and the high points of the state design.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "UNITED STATES OF AMERICA", "E PLURIBUS UNUM"],
      stateWords: true,
      common: [0.25, 0.25, 0.25, 0.25, 0.25, 0.5, 1, 3, 25],
      commonNote: "Any state, P or D.",
      keys: [
        { label: "2004-D Wisconsin Extra Leaf High", year: 2004, mint: "D", v: [n, n, 50, 75, 100, 125, 150, 250, n], note: "An extra leaf curving up from the corn stalk's left side." },
        { label: "2004-D Wisconsin Extra Leaf Low", year: 2004, mint: "D", v: [n, n, 40, 60, 80, 100, 125, 200, n] }
      ],
      errors: [
        { name: "2004-D Wisconsin Extra Leaf (High & Low)", years: [2004], value: "$40 – $250+", look: "An extra leaf on the left of the corn stalk." },
        { name: "2005-P Minnesota Doubled Die (extra trees)", years: [2005], value: "$10 – $150", look: "Doubled tree tops on the back." },
        { name: "2005-P Kansas 'In God We Rust'", years: [2005], value: "$10 – $100", look: "The T in TRUST filled in by grease." },
        { name: "1999-P Delaware 'Spitting Horse'", years: [1999], value: "$5 – $25", look: "A die crack from the horse's mouth." },
        { name: "1999 Delaware / Georgia / Connecticut on 90% silver", years: [1999], value: "$1,000+", look: "Circulation-finish coin with no copper stripe." },
        { name: "Struck on nickel/dime planchet, double strikes, off-center", years: [], value: "$50 – $1,000+", look: "Wrong size or doubled design." }
      ]
    },
    {
      id: "dc-territories", name: "D.C. & U.S. Territories Quarters", nick: "Territory quarter", denom: "quarter",
      years: [2009, 2009], metal: "silver",
      composition: "Copper-nickel clad.", weight: "5.67 g", diameter: "24.3 mm", designer: "Various",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the front, right of the ponytail.",
      about: "Six 2009 designs: District of Columbia (Duke Ellington), Puerto Rico, Guam, American Samoa, U.S. Virgin Islands and Northern Mariana Islands. Lower mintages than the state quarters.",
      wear: "Washington's hair and high points of the design.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "DISTRICT OF COLUMBIA", "PUERTO RICO", "GUAM", "SAMOA", "VIRGIN ISLANDS", "MARIANA"],
      common: [0.25, 0.25, 0.25, 0.25, 0.3, 0.75, 1.5, 4, 30],
      commonNote: "Any design.",
      keys: [],
      errors: [
        { name: "Doubled die and die-crack varieties", years: [2009], value: "$5 – $100", look: "Minor doubling or crack lines." },
        { name: "Off-center, clipped, struck-through", years: [], value: "$20 – $300", look: "Misaligned or missing part of the edge." }
      ]
    },
    {
      id: "atb-quarters", name: "America the Beautiful Quarters", nick: "National Park quarter", denom: "quarter",
      years: [2010, 2021], metal: "silver",
      composition: "Copper-nickel clad.", weight: "5.67 g", diameter: "24.3 mm", designer: "Various",
      mints: ["P", "D", "S", "W"], mintNote: "Mint mark on the front, right of the ponytail. 2019–2020 'W' (West Point) quarters were released into circulation as a treasure hunt.",
      about: "56 designs honoring national parks and sites, 2010–2021.",
      wear: "Washington's hair and the high points of the park scene.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "NATIONAL", "PARK"],
      common: [0.25, 0.25, 0.25, 0.25, 0.25, 0.5, 1, 3, 25],
      commonNote: "Any P or D design.",
      keys: [
        { label: "2019-W (any design)", year: 2019, mint: "W", v: [5, 6, 7, 8, 10, 12, 15, 25, 60], note: "Only 2 million of each released into circulation." },
        { label: "2020-W (any design)", year: 2020, mint: "W", v: [5, 6, 7, 8, 10, 12, 15, 25, 60] },
        { label: "2020-W V75 privy mark", year: 2020, mint: "W", v: [10, 12, 15, 20, 25, 30, 40, 60, 150], note: "Small 'V75' mark (75th anniversary of WWII's end) by the date — some W quarters have it." }
      ],
      errors: [
        { name: "2019-W and 2020-W quarters", years: [2019, 2020], value: "$5 – $150", look: "A 'W' mint mark — not an error, but worth more than face." },
        { name: "2020-W V75 privy", years: [2020], value: "$10 – $150", look: "Tiny 'V75' to the right of the date." },
        { name: "Doubled dies and die cracks", years: [], value: "$5 – $100", look: "Minor doubling of letters or design." }
      ]
    },
    {
      id: "modern-quarters", name: "Washington Crossing & American Women Quarters", nick: "Modern quarter", denom: "quarter",
      years: [2021, 2025], metal: "silver",
      composition: "Copper-nickel clad.", weight: "5.67 g", diameter: "24.3 mm", designer: "Laura Gardin Fraser (front, 2022+); various reverses",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the front below the date / right of the portrait.",
      about: "2021: General Washington Crossing the Delaware. 2022–2025: American Women Quarters honoring 20 women (Maya Angelou, Sally Ride, Wilma Mankiller and more).",
      wear: "High points of the portrait and the reverse design.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "QUARTER DOLLAR", "E PLURIBUS UNUM"],
      common: [0.25, 0.25, 0.25, 0.25, 0.25, 0.5, 1, 3, 20],
      commonNote: "Any design.",
      keys: [],
      errors: [
        { name: "Doubled die and die cracks", years: [], value: "$5 – $100", look: "Minor doubling of letters." },
        { name: "Off-center, clipped, struck-through", years: [], value: "$20 – $300", look: "Misaligned or missing part of the edge." }
      ]
    },
    {
      id: "semiq-2026", name: "2026 Semiquincentennial Coins (1776~2026)", nick: "America 250 coins", denom: "quarter",
      years: [2026, 2026], altYears: [1776], metal: "silver",
      composition: "Copper-nickel clad (dime, quarter, half); copper-nickel (nickel).", weight: "Same as regular coins", diameter: "Same as regular coins", designer: "U.S. Mint Medallic Artists & Artistic Infusion Program",
      mints: ["P", "D", "S"], mintNote: "Mint mark varies by coin.",
      about: "One-year-only designs for America's 250th birthday, dual-dated 1776 ~ 2026: the Emerging Liberty dime, a new half dollar, a dual-dated nickel, and five quarters — Mayflower Compact, Revolutionary War, Declaration of Independence, U.S. Constitution and Gettysburg Address. The U.S. Constitution quarter had a very low circulation mintage (about 3 million), so it's in demand.",
      wear: "High points of the portrait and reverse scene.",
      keywords: ["LIBERTY", "1776", "2026", "QUARTER DOLLAR", "ONE DIME", "HALF DOLLAR", "IN GOD WE TRUST"],
      common: [n, n, n, n, n, n, n, n, n],
      commonNote: "Circulated: face value. Uncirculated rolls and low-mintage designs sell for a premium — check live sold prices.",
      keys: [
        { label: "2026 U.S. Constitution quarter", year: 2026, mint: "P", v: [n, n, n, n, n, n, n, n, n], note: "About 3 million made for circulation vs. 150–300 million for the earlier 2026 quarters. Check sold listings." }
      ],
      errors: [
        { name: "New-design errors", years: [2026], value: "Varies — check sold listings", look: "First-year designs often turn up doubled dies, die cracks and off-center strikes. Compare with photos on error-coin forums." }
      ]
    },

    /* ============================ HALF DOLLARS ============================ */
    {
      id: "barber-half", name: "Barber Half Dollar", nick: "Liberty Head half", denom: "half",
      years: [1892, 1915], metal: "silver", silverOz: 0.36169,
      composition: "90% silver, 10% copper.", weight: "12.5 g", diameter: "30.6 mm", designer: "Charles E. Barber",
      mints: ["P", "O", "S", "D"], mintNote: "Mint mark on the back, below the eagle's tail.",
      about: "Matches the Barber dime and quarter: Liberty with a laurel wreath, heraldic eagle on the back.",
      wear: "LIBERTY headband letters and the eagle's wings.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "HALF DOLLAR", "UNITED STATES OF AMERICA", "E PLURIBUS UNUM"],
      common: [22, 90, 175, 300, 450, 650, 1000, 2500, n],
      commonNote: "Typical date.",
      keys: [
        { label: "1897-S", year: 1897, mint: "S", v: [150, 450, 650, 900, 1200, 1700, 2500, 6000, n] },
        { label: "1904-S", year: 1904, mint: "S", v: [60, 250, 600, 1100, 2000, 4000, 9000, 20000, n] },
        { label: "1914", year: 1914, mint: "P", v: [70, 250, 400, 550, 750, 900, 1300, 3000, n] },
        { label: "1915", year: 1915, mint: "P", v: [60, 220, 350, 500, 700, 900, 1300, 3000, n] }
      ],
      errors: [
        { name: "1892-O Micro O", years: [1892], value: "$3,000 – $30,000+", look: "A tiny O mint mark." },
        { name: "Repunched mint marks", years: [], value: "$50 – $1,000", look: "Doubled mint mark letter." }
      ]
    },
    {
      id: "walking-liberty", name: "Walking Liberty Half Dollar", nick: "Walker", denom: "half",
      years: [1916, 1947], skipYears: [1922, 1924, 1925, 1926, 1930, 1931, 1932], metal: "silver", silverOz: 0.36169,
      composition: "90% silver, 10% copper.", weight: "12.5 g", diameter: "30.6 mm", designer: "Adolph A. Weinman",
      mints: ["P", "D", "S"], mintNote: "1916–early 1917: front, below IN GOD WE TRUST. 1917–1947: back, lower left near the rim.",
      about: "Liberty striding toward the sun draped in the flag — considered one of the most beautiful U.S. coins. Its design is used on today's Silver Eagle.",
      wear: "Liberty's left hand, the skirt lines and the eagle's breast.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "HALF DOLLAR", "UNITED STATES OF AMERICA", "E PLURIBUS UNUM"],
      common: [n, n, n, 20, 22, 30, 45, 90, 600],
      commonNote: "Typical 1940s date. Circulated commons trade near silver melt.",
      keys: [
        { label: "1921-D", year: 1921, mint: "D", v: [350, 850, 1300, 2200, 3500, 4800, 7500, 20000, n], note: "Lowest mintage (208,000)." },
        { label: "1921", year: 1921, mint: "P", v: [250, 600, 1000, 1800, 2800, 3800, 6000, 15000, n] },
        { label: "1921-S", year: 1921, mint: "S", v: [80, 300, 700, 2500, 5000, 9000, 15000, 45000, n] },
        { label: "1916-S (obverse mint mark)", year: 1916, mint: "S", v: [120, 450, 650, 900, 1200, 1600, 2500, 7000, n] },
        { label: "1938-D", year: 1938, mint: "D", v: [70, 110, 160, 220, 350, 450, 650, 1200, n] },
        { label: "1919-D", year: 1919, mint: "D", v: [40, 120, 300, 700, 1300, 2500, 5000, 30000, n] }
      ],
      errors: [
        { name: "1946 Doubled Die Reverse", years: [1946], value: "$40 – $3,000", look: "Doubling on E PLURIBUS UNUM and the eagle's feathers." },
        { name: "1917 obverse vs reverse mint marks", years: [1917], value: "Obverse D/S are scarcer", look: "Check if the mint mark is on the front (scarcer) or back." },
        { name: "Off-center, clipped, laminations", years: [], value: "$100 – $1,000+", look: "Misaligned, missing a piece of edge, or peeling metal." }
      ]
    },
    {
      id: "franklin-half", name: "Franklin Half Dollar", nick: "Franklin half", denom: "half",
      years: [1948, 1963], metal: "silver", silverOz: 0.36169,
      composition: "90% silver, 10% copper.", weight: "12.5 g", diameter: "30.6 mm", designer: "John R. Sinnock",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the back, above the Liberty Bell's beam.",
      about: "Benjamin Franklin with the Liberty Bell. 'Full Bell Lines' — complete lines across the bottom of the bell — bring premiums.",
      wear: "Franklin's cheek and hair, and the lines across the Liberty Bell.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "HALF DOLLAR", "UNITED STATES OF AMERICA", "E PLURIBUS UNUM"],
      common: [n, n, n, n, n, 20, 25, 50, 1000],
      commonNote: "Circulated Franklins trade at silver melt. MS-67 is very rare for most dates.",
      keys: [
        { label: "1949-S", year: 1949, mint: "S", v: [n, n, n, 20, 25, 45, 70, 150, n] },
        { label: "1953", year: 1953, mint: "P", v: [n, n, n, n, 20, 30, 45, 100, n] },
        { label: "1955 'Bugs Bunny'", year: 1955, mint: "P", v: [n, n, n, n, 25, 35, 60, 150, n], note: "Die clash makes Franklin look like he has buck teeth." }
      ],
      errors: [
        { name: "1955 'Bugs Bunny'", years: [1955], value: "$25 – $300", look: "Two small lines from Franklin's lip like buck teeth." },
        { name: "1961 Doubled Die Reverse (proof)", years: [1961], value: "$2,000 – $8,000", look: "Strong doubling on E PLURIBUS UNUM and UNITED." },
        { name: "1959 Doubled Die Reverse", years: [1959], value: "$100 – $1,000", look: "Doubling on the eagle and lettering." },
        { name: "Full Bell Lines (not an error)", years: [], value: "2× – 10× more", look: "Complete horizontal lines on the lower bell." }
      ]
    },
    {
      id: "kennedy-1964", name: "Kennedy Half Dollar 1964 (90% Silver)", nick: "1964 Kennedy", denom: "half",
      years: [1964, 1964], metal: "silver", silverOz: 0.36169,
      composition: "90% silver, 10% copper.", weight: "12.5 g", diameter: "30.6 mm", designer: "Gilroy Roberts (front), Frank Gasparro (back)",
      mints: ["P", "D"], mintNote: "Mint mark on the back, left of the eagle's claw with the olive branch.",
      about: "Released months after President Kennedy's assassination. Only the 1964 Kennedy is 90% silver.",
      wear: "Kennedy's cheek and hair, and the eagle's breast.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "HALF DOLLAR", "UNITED STATES OF AMERICA"],
      common: [n, n, n, n, n, 20, 22, 30, 300],
      commonNote: "Circulated = silver melt.",
      keys: [],
      errors: [
        { name: "1964 Accented Hair (proof)", years: [1964], value: "$50 – $1,000+", look: "Proof with sharp, deep hair lines and a broken lower-left I in LIBERTY." },
        { name: "1964 Special Mint Set (SMS)", years: [1964], value: "$10,000+", look: "Satin, sharply struck coins — very rare." },
        { name: "1964-D Doubled Die / repunched D", years: [1964], value: "$20 – $500", look: "Doubled lettering or mint mark." }
      ]
    },
    {
      id: "kennedy-40", name: "Kennedy Half Dollar 1965–1970 (40% Silver)", nick: "40% Kennedy", denom: "half",
      years: [1965, 1970], metal: "silver", silverOz: 0.14792,
      composition: "40% silver clad.", weight: "11.5 g", diameter: "30.6 mm", designer: "Gilroy Roberts / Frank Gasparro",
      mints: ["P", "D", "S"], mintNote: "1965–1967: no mint mark. 1968–1970: front, below the neck (D, or S on proofs).",
      about: "Reduced to 40% silver from 1965 to 1970. The 1970-D was made only for mint sets.",
      wear: "Kennedy's cheek and hair.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "HALF DOLLAR", "UNITED STATES OF AMERICA"],
      common: [n, n, n, n, n, 8, 10, 18, 150],
      commonNote: "Circulated = silver melt.",
      keys: [
        { label: "1970-D", year: 1970, mint: "D", v: [n, n, n, n, n, 25, 30, 45, 600], note: "Only in 1970 mint sets." }
      ],
      errors: [
        { name: "1965–1967 Special Mint Set coins", years: [1965, 1966, 1967], value: "$5 – $50 (cameo much more)", look: "Satin finish, sharp strike." },
        { name: "1966 / 1967 Doubled Die Obverse", years: [1966, 1967], value: "$50 – $800", look: "Doubling on IN GOD WE TRUST and the date." }
      ]
    },
    {
      id: "kennedy-clad", name: "Kennedy Half Dollar (Clad)", nick: "Kennedy half", denom: "half",
      years: [1971, 2025], skipYears: [1975, 1976], metal: "silver",
      composition: "Copper-nickel clad over pure copper.", weight: "11.34 g", diameter: "30.6 mm", designer: "Gilroy Roberts / Frank Gasparro",
      mints: ["P", "D", "S", "W"], mintNote: "Front, below the neck. 'P' since 1980.",
      about: "Since 2002 Kennedy halves haven't been released into circulation — only sold to collectors — so newer dates in nice condition sell for a little over face.",
      wear: "Kennedy's cheek and hair.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "HALF DOLLAR", "UNITED STATES OF AMERICA"],
      common: [0.5, 0.5, 0.5, 0.5, 0.5, 1, 2, 5, 40],
      commonNote: "Most dates.",
      keys: [
        { label: "1987-P", year: 1987, mint: "P", v: [n, n, n, n, 2, 4, 5, 10, 60], note: "Only in mint sets." },
        { label: "1987-D", year: 1987, mint: "D", v: [n, n, n, n, 2, 4, 5, 10, 60] }
      ],
      errors: [
        { name: "1972-D No FG", years: [1972], value: "$100 – $500", look: "The designer's initials FG missing from the back, below the eagle's tail." },
        { name: "1982-P No FG", years: [1982], value: "$50 – $300", look: "Missing FG initials." },
        { name: "1974-D Doubled Die Obverse", years: [1974], value: "$30 – $300", look: "Doubling on IN GOD WE TRUST and LIBERTY." },
        { name: "1998-S Matte proof (silver)", years: [1998], value: "$200 – $400", look: "Matte-finish proof from the Kennedy collectors set." }
      ]
    },
    {
      id: "bicentennial-half", name: "Bicentennial Half Dollar (1776-1976)", nick: "Bicentennial Kennedy", denom: "half",
      years: [1976, 1976], altYears: [1776], metal: "silver", silverOz: 0.14792, noMeltDefault: true,
      composition: "Clad (circulation); 40% silver 'S' collector coins.", weight: "11.34 g (silver: 11.5 g)", diameter: "30.6 mm", designer: "Seth G. Huntington (reverse)",
      mints: ["P", "D", "S"], mintNote: "Front, below the neck. Philadelphia has none.",
      about: "Dual-dated 1776-1976 with Independence Hall on the back. Melt value applies only to 40% silver 'S' coins.",
      wear: "Kennedy's cheek and the top of Independence Hall.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "HALF DOLLAR", "1776", "1976"],
      common: [0.5, 0.5, 0.5, 0.5, 0.5, 1, 2, 5, 100],
      commonNote: "Clad P or D.",
      keys: [
        { label: "1976-S 40% silver", year: 1976, mint: "S", v: [n, n, n, n, n, n, n, n, n], note: "About melt value." }
      ],
      errors: [
        { name: "Doubled die obverse", years: [1976], value: "$20 – $200", look: "Doubling on LIBERTY." },
        { name: "Off-center / clipped", years: [1976], value: "$30 – $400", look: "Misaligned or missing part of the edge." }
      ]
    },

    /* ============================ DOLLARS ============================ */
    {
      id: "morgan-dollar", name: "Morgan Silver Dollar", nick: "Morgan", denom: "dollar",
      years: [1878, 1921], skipYears: [1905, 1906, 1907, 1908, 1909, 1910, 1911, 1912, 1913, 1914, 1915, 1916, 1917, 1918, 1919, 1920], metal: "silver", silverOz: 0.77344,
      composition: "90% silver, 10% copper.", weight: "26.73 g", diameter: "38.1 mm", designer: "George T. Morgan",
      mints: ["P", "CC", "O", "S", "D"], mintNote: "Mint mark on the back, below the wreath above 'DO' of DOLLAR. Made 1878–1904 and 1921 (the Mint also makes modern 2021+ collector Morgans).",
      about: "The most collected U.S. silver dollar. Carson City (CC) coins are especially popular.",
      wear: "Hair above Liberty's ear and her cheek; the eagle's breast feathers.",
      keywords: ["E PLURIBUS UNUM", "LIBERTY", "ONE DOLLAR", "IN GOD WE TRUST", "UNITED STATES OF AMERICA"],
      common: [n, n, n, 50, 55, 65, 80, 200, 1200],
      commonNote: "Common date (e.g., 1921, 1881-S, 1885-O). Worn Morgans trade near silver melt.",
      keys: [
        { label: "1893-S", year: 1893, mint: "S", v: [3500, 6000, 8500, 12000, 20000, 60000, 150000, 400000, n], note: "The king of Morgans — 100,000 minted." },
        { label: "1889-CC", year: 1889, mint: "CC", v: [1000, 2000, 3000, 6000, 12000, 25000, 45000, 300000, n] },
        { label: "1895 (proof only)", year: 1895, mint: "P", v: [n, n, n, n, n, n, 100000, n, n], note: "No business strikes are known; proofs only." },
        { label: "1894", year: 1894, mint: "P", v: [1000, 1600, 2200, 3000, 4000, 5500, 9000, 40000, n] },
        { label: "1903-S", year: 1903, mint: "S", v: [150, 400, 800, 2500, 4500, 7000, 9000, 12000, n] },
        { label: "1884-S", year: 1884, mint: "S", v: [60, 70, 90, 300, 2000, 25000, 150000, n, n], note: "Common worn, extremely rare uncirculated." },
        { label: "1879-CC", year: 1879, mint: "CC", v: [300, 700, 1100, 2500, 4000, 7000, 12000, 40000, n] },
        { label: "1882/1883/1884-CC", year: 1883, years: [1882, 1883, 1884], mint: "CC", v: [90, 110, 130, 160, 200, 250, 320, 600, 4000], note: "Common Carson City dates (many sold by the GSA)." },
        { label: "1878 8 Tail Feathers", year: 1878, mint: "P", v: [n, 60, 70, 80, 110, 150, 300, 1500, n], note: "First-year type with 8 feathers in the eagle's tail." }
      ],
      errors: [
        { name: "1888-O 'Hot Lips' Doubled Die", years: [1888], value: "$200 – $20,000+", look: "Doubled lips and nose." },
        { name: "1878 7 over 8 Tail Feathers", years: [1878], value: "$80 – $3,000", look: "Faint extra tail feathers behind the 7 feathers." },
        { name: "1900-O/CC", years: [1900], value: "$100 – $2,000", look: "O mint mark over a CC." },
        { name: "1901 Doubled Die Reverse ('Shifted Eagle')", years: [1901], value: "$500 – $10,000+", look: "Doubled eagle tail feathers." },
        { name: "1880/79 and 1887/6 Overdates", years: [1880, 1887], value: "$60 – $2,000", look: "Traces of an earlier digit in the date." },
        { name: "VAM varieties", years: [], value: "$5 – $10,000+", look: "Hundreds of die varieties are cataloged (VAM numbers) — compare with the VAM World website." }
      ]
    },
    {
      id: "peace-dollar", name: "Peace Silver Dollar", nick: "Peace dollar", denom: "dollar",
      years: [1921, 1935], skipYears: [1929, 1930, 1931, 1932, 1933], metal: "silver", silverOz: 0.77344,
      composition: "90% silver, 10% copper.", weight: "26.73 g", diameter: "38.1 mm", designer: "Anthony de Francisci",
      mints: ["P", "D", "S"], mintNote: "Mint mark on the back, lower left, near the eagle's wing tip. Made 1921–1928 and 1934–1935.",
      about: "Issued to celebrate peace after World War I. Liberty with a spiked crown; an eagle at rest with the word PEACE. Note the motto reads 'IN GOD WE TRVST'.",
      wear: "Liberty's cheek and hair, and the eagle's feathers.",
      keywords: ["PEACE", "LIBERTY", "IN GOD WE TRVST", "ONE DOLLAR", "E PLURIBUS UNUM"],
      common: [n, n, n, n, 50, 55, 65, 150, 7000],
      commonNote: "Common date (1922, 1923). Worn Peace dollars trade near silver melt.",
      keys: [
        { label: "1928", year: 1928, mint: "P", v: [350, 400, 450, 550, 650, 750, 1000, 4000, n], note: "Lowest mintage (360,649)." },
        { label: "1921 High Relief", year: 1921, mint: "P", v: [150, 200, 220, 250, 300, 350, 600, 2500, n] },
        { label: "1934-S", year: 1934, mint: "S", v: [55, 70, 100, 250, 1000, 2500, 4000, 7500, n] },
        { label: "1927-D", year: 1927, mint: "D", v: [50, 55, 70, 100, 200, 300, 500, 3500, n] }
      ],
      errors: [
        { name: "1922 'Earring' die break", years: [1922], value: "$200 – $3,000", look: "A die break hanging from Liberty's ear like an earring." },
        { name: "1922 'Scarface'", years: [1922], value: "$100 – $1,000", look: "A die gouge across Liberty's cheek." },
        { name: "1934-D Doubled Die Obverse", years: [1934], value: "$150 – $3,000", look: "Doubling on the date and LIBERTY." },
        { name: "1964-D Peace dollar", years: [1964], value: "Not legal to own", look: "Struck but melted; none officially exist. Fakes exist." }
      ]
    },
    {
      id: "ike-dollar", name: "Eisenhower Dollar", nick: "Ike dollar", denom: "dollar",
      years: [1971, 1978], altYears: [1776], metal: "silver", silverOz: 0.3161, noMeltDefault: true,
      composition: "Clad (circulation). 40% silver 'S' collector coins 1971–1976.", weight: "22.68 g (silver: 24.59 g)", diameter: "38.1 mm", designer: "Frank Gasparro; 1976 reverse by Dennis R. Williams",
      mints: ["P", "D", "S"], mintNote: "Front, below the neck. Philadelphia has none.",
      about: "Dwight D. Eisenhower with an eagle landing on the Moon (from the Apollo 11 patch). 1975–1976 coins are dated 1776-1976 with the Liberty Bell over the Moon. Melt value applies only to 40% silver 'S' coins.",
      wear: "Eisenhower's cheek and the eagle's breast.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "ONE DOLLAR", "E PLURIBUS UNUM", "UNITED STATES OF AMERICA"],
      common: [1, 1, 1, 1, 1.25, 3, 5, 20, 1000],
      commonNote: "Clad P or D. MS-66+ Ikes are surprisingly scarce.",
      keys: [
        { label: "1972 Type 2", year: 1972, mint: "P", v: [n, n, 15, 25, 40, 75, 150, 600, n], note: "Low-relief Earth; Florida's tip is flat and the islands are missing." },
        { label: "1971-S / 1972-S 40% silver", year: 1971, years: [1971, 1972, 1973, 1974], mint: "S", v: [n, n, n, n, n, n, n, n, n], note: "Worth about melt + a few dollars." }
      ],
      errors: [
        { name: "1972 Type 1 / 2 / 3 reverses", years: [1972], value: "Type 2: $15 – $600+", look: "Compare Earth: Type 2 has flat Florida and missing islands below it." },
        { name: "1971-D 'Friendly Eagle'", years: [1971], value: "$20 – $150", look: "The eagle's brow ridge is softer — it looks 'friendly'." },
        { name: "1976 Type 1 vs Type 2 lettering", years: [1976], value: "Small premiums", look: "Thick block letters (Type 1) vs thin letters (Type 2) on the back." },
        { name: "Struck on 40% silver planchet (P or D)", years: [], value: "$500 – $3,000+", look: "No copper stripe on a regular P or D Ike." }
      ]
    },
    {
      id: "sba-dollar", name: "Susan B. Anthony Dollar", nick: "SBA dollar", denom: "dollar",
      years: [1979, 1999], skipYears: [1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998], metal: "silver",
      composition: "Copper-nickel clad.", weight: "8.1 g", diameter: "26.5 mm", designer: "Frank Gasparro",
      mints: ["P", "D", "S"], mintNote: "Front, left of Anthony's shoulder. Made 1979–1981 and 1999.",
      about: "The first circulating U.S. coin to honor a real woman. Silver colored and close to a quarter in size, with an 11-sided border inside the rim.",
      wear: "Anthony's hair and cheek.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "ONE DOLLAR", "E PLURIBUS UNUM"],
      common: [1, 1, 1, 1, 1, 1.5, 2, 5, 40],
      commonNote: "Most dates.",
      keys: [
        { label: "1979-P Wide Rim (Near Date)", year: 1979, mint: "P", v: [n, 10, 12, 15, 20, 30, 50, 100, 1000], note: "Date nearly touches the rim." }
      ],
      errors: [
        { name: "1979-P Wide Rim / Near Date", years: [1979], value: "$10 – $1,000", look: "The date sits very close to the rim." },
        { name: "1979-S and 1981-S Type 2 proofs", years: [1979, 1981], value: "$50 – $300", look: "Clear, well-defined S mint mark." },
        { name: "Struck on a quarter planchet", years: [], value: "$500+", look: "Small, too-light dollar." }
      ]
    },
    {
      id: "sacagawea", name: "Sacagawea / Native American Dollar", nick: "Golden dollar", denom: "dollar",
      years: [2000, 2025], metal: "gold",
      composition: "Manganese brass clad over copper (golden color).", weight: "8.1 g", diameter: "26.5 mm", designer: "Glenna Goodacre (front)",
      mints: ["P", "D", "S"], mintNote: "Front, below the date. Since 2009 the date and mint mark are on the edge.",
      about: "Sacagawea carrying her infant son. 2000–2008: soaring eagle on the back. Since 2009: a new Native American theme each year.",
      wear: "Sacagawea's cheek and the eagle's feathers.",
      keywords: ["LIBERTY", "IN GOD WE TRUST", "ONE DOLLAR", "UNITED STATES OF AMERICA"],
      common: [1, 1, 1, 1, 1, 1.5, 2, 5, 30],
      commonNote: "Most dates.",
      keys: [
        { label: "2000-P 'Cheerios' dollar", year: 2000, mint: "P", v: [n, n, n, n, n, 5000, 10000, 25000, n], note: "Prototype with detailed eagle tail feathers, packed in Cheerios boxes." },
        { label: "2000-P Goodacre Presentation", year: 2000, mint: "P", v: [n, n, n, n, n, 300, 400, 600, n], note: "Special burnished finish given to the designer." }
      ],
      errors: [
        { name: "2000 Sacagawea / State Quarter mule", years: [2000], value: "$100,000+", look: "Washington quarter front with a Sacagawea back (golden color)." },
        { name: "2000-P 'Cheerios' prototype", years: [2000], value: "$5,000 – $25,000", look: "Enhanced detail on the eagle's tail feathers." },
        { name: "2000-P 'Wounded Eagle'", years: [2000], value: "$50 – $300", look: "A die gouge across the eagle's chest." },
        { name: "Missing edge lettering (2009+)", years: [], value: "$20 – $150", look: "Plain edge with no date/mint mark." }
      ]
    },
    {
      id: "presidential", name: "Presidential Dollar", nick: "Presidential dollar", denom: "dollar",
      years: [2007, 2020], skipYears: [2017, 2018, 2019], metal: "gold",
      composition: "Manganese brass clad (golden).", weight: "8.1 g", diameter: "26.5 mm", designer: "Various; Statue of Liberty reverse by Don Everhart",
      mints: ["P", "D", "S"], mintNote: "Date and mint mark are on the edge.",
      about: "Four presidents per year 2007–2016, plus George H.W. Bush in 2020. Statue of Liberty on the back.",
      wear: "The president's cheek and the Statue of Liberty's face.",
      keywords: ["ONE DOLLAR", "PRESIDENT", "UNITED STATES OF AMERICA"],
      common: [1, 1, 1, 1, 1, 1.5, 2, 5, 30],
      commonNote: "Most presidents.",
      keys: [],
      errors: [
        { name: "2007 'Godless' dollar (missing edge lettering)", years: [2007], value: "$30 – $200", look: "Washington dollar with a plain edge — no IN GOD WE TRUST." },
        { name: "Doubled / inverted edge lettering", years: [], value: "$50 – $300", look: "Edge lettering stamped twice or overlapping." }
      ]
    },
    {
      id: "silver-eagle", name: "American Silver Eagle", nick: "Silver Eagle", denom: "dollar",
      years: [1986, 2026], metal: "silver", silverOz: 1.0,
      grades: ["BU", "MS-69", "MS-70"],
      composition: ".999 fine silver, 1 troy ounce.", weight: "31.1 g", diameter: "40.6 mm", designer: "Adolph A. Weinman (front); John Mercanti (Type 1 reverse), Emily Damstra (Type 2, mid-2021+)",
      mints: ["P", "S", "W"], mintNote: "Bullion coins have no mint mark. Proof and burnished coins have P, S or W on the back.",
      about: "The official U.S. silver bullion coin. Value follows the silver price plus a premium.",
      wear: "Liberty's left hand and the eagle's head.",
      keywords: ["1 OZ", "FINE SILVER", "ONE DOLLAR", "LIBERTY", "IN GOD WE TRUST"],
      common: [56, 75, 120],
      commonNote: "Typical bullion date (silver melt + premium). Values move with silver.",
      keys: [
        { label: "1996", year: 1996, mint: "P", v: [90, 120, 1500], note: "Lowest bullion mintage." },
        { label: "1986 (first year)", year: 1986, mint: "P", v: [80, 110, 1500] },
        { label: "1995-W Proof", year: 1995, mint: "W", v: [3500, 4500, 15000], note: "Only in 10th-anniversary proof sets." },
        { label: "2008-W Reverse of 2007", year: 2008, mint: "W", v: [500, 650, 1500], note: "Burnished; the U in UNITED has a small spur on the 2007 die style." }
      ],
      errors: [
        { name: "2008-W Reverse of 2007", years: [2008], value: "$500 – $1,500", look: "Burnished coin with the 2007-style reverse (no spur on the U)." },
        { name: "2021 Type 1 vs Type 2", years: [2021], value: "Small premiums", look: "Type 2 shows an eagle landing with an oak branch." },
        { name: "Milk spots (not valuable)", years: [], value: "Lowers value", look: "White cloudy spots on the surface." }
      ]
    }
  ];

  const STATE_NAMES = ["DELAWARE", "PENNSYLVANIA", "NEW JERSEY", "GEORGIA", "CONNECTICUT", "MASSACHUSETTS", "MARYLAND", "SOUTH CAROLINA", "NEW HAMPSHIRE", "VIRGINIA", "NEW YORK", "NORTH CAROLINA", "RHODE ISLAND", "VERMONT", "KENTUCKY", "TENNESSEE", "OHIO", "LOUISIANA", "INDIANA", "MISSISSIPPI", "ILLINOIS", "ALABAMA", "MAINE", "MISSOURI", "ARKANSAS", "MICHIGAN", "FLORIDA", "TEXAS", "IOWA", "WISCONSIN", "CALIFORNIA", "MINNESOTA", "OREGON", "KANSAS", "WEST VIRGINIA", "NEVADA", "NEBRASKA", "COLORADO", "NORTH DAKOTA", "SOUTH DAKOTA", "MONTANA", "WASHINGTON", "IDAHO", "WYOMING", "UTAH", "OKLAHOMA", "NEW MEXICO", "ARIZONA", "ALASKA", "HAWAII"];

  const DENOMS = [
    { id: "cent", label: "Penny", words: ["ONE CENT"] },
    { id: "nickel", label: "Nickel", words: ["FIVE CENTS", "MONTICELLO", "CENTS"] },
    { id: "dime", label: "Dime", words: ["ONE DIME", "DIME"] },
    { id: "quarter", label: "Quarter", words: ["QUARTER DOLLAR", "QUARTER"] },
    { id: "half", label: "Half dollar", words: ["HALF DOLLAR", "HALF"] },
    { id: "dollar", label: "Dollar", words: ["ONE DOLLAR", "PEACE", "FINE SILVER"] }
  ];

  window.COIN_DATA = { GRADES, GRADE_INFO, MINT_NAMES, SERIES, STATE_NAMES, DENOMS, PRICES_AS_OF: "late 2026" };
})();
