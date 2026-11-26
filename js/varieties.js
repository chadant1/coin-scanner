/* Coin Scanner — minor errors, die varieties and where to look.
 * Explanations and lists are written for this app. For the complete,
 * year-by-year variety listings the app links out to free databases
 * (Wexler's Die Varieties, CONECA Master Listing, NGC VarietyPlus,
 * PCGS CoinFacts, Variety Vista). Values are rough ranges; check sold prices.
 */
(function () {
  /* ---------- types of minor errors & varieties (apply to every coin) ---------- */
  const MINOR_ERRORS = [
    {
      id: "ddo", name: "Doubled die obverse / reverse (DDO / DDR)", kind: "Die variety",
      what: "The die itself got the design pressed into it twice, slightly out of line. Every coin struck by that die shows the same doubling, so these are collectible and catalogued by year.",
      look: "Raised, rounded second outlines on letters and numbers — often with split serifs or 'notches' where the two images meet. DDO = front (obverse), DDR = back (reverse). Use 5–10× magnification.",
      value: "Minor: $5 – $50. Strong/listed: $50 – $1,000+. Famous ones: thousands."
    },
    {
      id: "mdd", name: "Master die doubling", kind: "Die variety (low value)",
      what: "Doubling on the master die that all working dies were made from, so it shows on most coins of that year (the 1972 cent's minor doubling is the classic example).",
      look: "Light doubling that you find on nearly every coin of that date.",
      value: "Usually no premium — don't overpay for these."
    },
    {
      id: "machine", name: "Machine (strike) doubling — not a variety", kind: "Worthless",
      what: "Caused by a loose die bouncing during the strike, not by the die itself. By far the most common 'doubling' people find.",
      look: "Flat, shelf-like or stair-step doubling with a squared-off edge, often on only one side of each letter.",
      value: "No added value."
    },
    {
      id: "rpm", name: "Repunched mint mark (RPM) / over mint mark (OMM)", kind: "Die variety",
      what: "Before 1990 mint marks were punched into each die by hand. A second punch slightly off makes an RPM (D/D, S/S). A different letter underneath makes an OMM (D/S, S/D) — rarer and more valuable.",
      look: "Check the mint mark under magnification for a second letter's outline beside, inside or under it.",
      value: "RPM: $3 – $100+. OMM: $20 – $2,000+."
    },
    {
      id: "rpd", name: "Repunched date (RPD) / overdate", kind: "Die variety",
      what: "Older dies had dates punched by hand; a second punch leaves doubled digits. An overdate is a new date punched over an old one (1918/7, 1942/1).",
      look: "Extra outlines inside or beside the digits, or traces of a different digit underneath.",
      value: "$5 – $1,000+; famous overdates far more."
    },
    {
      id: "chip", name: "Die chip", kind: "Die break (minor)",
      what: "A tiny piece breaks off the die, leaving a small hole that fills with metal on every coin struck after.",
      look: "Small raised blobs, often inside letters or digits (filled 9s, 8s, 6s, Bs, Rs) or between letters.",
      value: "Usually $1 – $10. Popular named ones (like 'BIE' cents) $5 – $50."
    },
    {
      id: "crack", name: "Die crack", kind: "Die break (minor)",
      what: "The die develops a hairline crack, which shows on coins as a thin raised line.",
      look: "Raised, slightly wavy lines running through letters, from the rim, or across the design.",
      value: "$1 – $20; dramatic cracks across the whole coin more."
    },
    {
      id: "cud", name: "Cud (major die break)", kind: "Die break",
      what: "A piece of the die at the rim breaks away completely, so metal flows into the gap and makes a raised, featureless blob on the rim.",
      look: "A smooth raised lump attached to the rim that covers part of the design. Retained cuds show a crack outline but no raised blob.",
      value: "$20 – $300+, depending on size."
    },
    {
      id: "gouge", name: "Die gouge / die scratch", kind: "Die damage",
      what: "Something scrapes the die, leaving a raised line or lump on every coin from it. Some famous ones have names ('Speared Bison', 'Wounded Eagle').",
      look: "Raised (not cut-in) lines or lumps. Cut-in scratches are damage after minting and add no value.",
      value: "Usually small; named varieties $20 – $300."
    },
    {
      id: "clash", name: "Clashed dies", kind: "Die damage",
      what: "The two dies hit each other with no coin between them, transferring parts of each design onto the other.",
      look: "Faint outlines of the other side's design — for example parts of the Lincoln Memorial showing around Lincoln's head.",
      value: "$5 – $100+; famous clashes (Bugs Bunny Franklin) more."
    },
    {
      id: "struckthru", name: "Struck-through (grease, debris)", kind: "Striking error",
      what: "Grease or debris sat on the die when the coin was struck, leaving letters or design weak or missing.",
      look: "Soft, mushy or missing letters — like 'In God We Rust' on 2005 Kansas quarters.",
      value: "Grease strikes: $1 – $20. Large struck-through objects: $50 – $500+."
    },
    {
      id: "lam", name: "Lamination / planchet flaw", kind: "Planchet error",
      what: "Impurities in the metal make a layer peel or flake off the surface.",
      look: "Peeling or missing layers of metal, sometimes still attached.",
      value: "$5 – $100+."
    },
    {
      id: "clip", name: "Clipped planchet", kind: "Planchet error",
      what: "The blank was punched overlapping the edge or a previous hole, leaving a curved or straight bite missing.",
      look: "A smooth curved bite out of the edge. A real clip shows weak design opposite the clip (Blakesley effect) and the rim fading into the clip. Snipped edges are damage.",
      value: "$5 – $100+; large or multiple clips more."
    },
    {
      id: "offcenter", name: "Off-center / broadstrike / double strike", kind: "Striking error",
      what: "The coin wasn't centered in the dies, wasn't held by the collar, or was struck twice.",
      look: "Part of the design missing with blank metal (off-center), spread-out coin with no reeding (broadstrike), or two overlapping designs (double strike).",
      value: "Off-center 5–10%: $5 – $50. 50%: $50 – $300+. Double strikes: $100 – $1,000+."
    },
    {
      id: "wrongplanchet", name: "Wrong planchet / missing clad layer", kind: "Planchet error",
      what: "Struck on a blank meant for another coin or metal, or a clad coin missing its outer layer (shows copper).",
      look: "Wrong color or weight for the coin, or a smaller/larger coin with part of the design cut off. Weigh it.",
      value: "$100 – $1,000s."
    }
  ];

  /* ---------- where to look on each series ---------- */
  const HOTSPOTS = {
    "indian-cent": "Doubling: LIBERTY on the headband and the date. Repunched dates are common on 1860s–1890s cents — check the bottom of each digit. Die chips and cracks around the rim letters.",
    "wheat-cent": "Doubling: IN GOD WE TRUST, LIBERTY and the date; on the back ONE CENT and E PLURIBUS UNUM. Check the mint mark under the date for RPMs and OMMs (1940s–1950s D and S). Look for 'BIE' die breaks between the B and E of LIBERTY and filled letters in TRUST.",
    "memorial-cent": "Doubling: LIBERTY, IN GOD WE TRUST, the date and Lincoln's ear and beard; on the back E PLURIBUS UNUM, ONE CENT and the designer's initials FG. Check AMERICA spacing (Close/Wide AM). Pre-1990 mint marks for RPMs. Die cracks often run through the Memorial steps.",
    "bicentennial-cent": "Doubling on LIBERTY and IN GOD WE TRUST, and on the reverse scene (log, Lincoln's hand). Die cracks around the rim.",
    "shield-cent": "Doubling on the reverse is the big one for these years — check ONE CENT, E PLURIBUS UNUM and the shield's lines. Front: LIBERTY, IGWT and the date.",
    "liberty-nickel": "Repunched dates and doubling on LIBERTY in the coronet; die cracks through the stars.",
    "buffalo-nickel": "The bison's legs and horn for missing details; the date for overdates and doubling; mint mark under FIVE CENTS for RPMs; LIBERTY and the feathers for die breaks.",
    "jefferson-nickel": "Doubling on IN GOD WE TRUST, LIBERTY and the date; on the back MONTICELLO, FIVE CENTS and the building's steps and windows. Pre-1965 mint marks (right of Monticello) for RPMs. Count the steps for 'Full Steps'.",
    "war-nickel": "Large mint mark above the dome for repunching; the date for the 1943/2 overdate; Jefferson's eye and LIBERTY for doubling.",
    "barber-dime": "Mint mark under the wreath for RPMs and micro mint marks; date for repunching; LIBERTY on the headband.",
    "mercury-dime": "Date for overdates and repunching; mint mark left of the fasces for RPMs; IN GOD WE TRUST and LIBERTY for doubling; the fasces bands for 'Full Bands'.",
    "roosevelt-silver": "Mint mark left of the torch for RPMs and OMMs; IN GOD WE TRUST, LIBERTY and the date for doubling; on proofs check the reverse lettering.",
    "roosevelt-clad": "Mint mark above the date (no-P / no-S errors); IN GOD WE TRUST and the date for doubling; on the back ONE DIME and E PLURIBUS UNUM; the torch for die cracks.",
    "barber-quarter": "Mint mark below the eagle for RPMs; the date for repunching; LIBERTY on the headband.",
    "standing-liberty": "Date for overdates (1918/7-S); mint mark left of the date; Liberty's head for 'Full Head'.",
    "washington-silver": "IN GOD WE TRUST and LIBERTY for doubling; the motto style on 1934 (light vs heavy); mint mark under the eagle for RPMs and OMMs.",
    "washington-clad": "LIBERTY, IN GOD WE TRUST and the date for doubling; on the back QUARTER DOLLAR and the eagle's feathers; die cracks along the rim lettering.",
    "bicentennial-quarter": "Doubling on LIBERTY, IN GOD WE TRUST and the dual date; the drummer and torch circle of 13 stars on the back for die breaks.",
    "state-quarters": "The back (state design) is where most varieties are — extra leaves, doubled trees, grease-filled letters. Front: LIBERTY and IN GOD WE TRUST for doubling. Check for missing or weak letters from grease.",
    "dc-territories": "The reverse design for doubling and die cracks; LIBERTY and IGWT on the front.",
    "atb-quarters": "The reverse scene and lettering for doubling and die cracks; check for a W mint mark (2019–2020) and the 2020 V75 privy.",
    "modern-quarters": "The reverse portrait and lettering for doubling; LIBERTY, IGWT and the date on the front; rim for die cracks and cuds.",
    "semiq-2026": "New designs often show doubled dies and die cracks early in their run — check all lettering and the dual date 1776 ~ 2026.",
    "barber-half": "Mint mark under the eagle for RPMs and micro O; date for repunching.",
    "walking-liberty": "Mint mark (front 1916–17, back after) for RPMs; IN GOD WE TRUST and the date; the back's E PLURIBUS UNUM and feathers for doubling.",
    "franklin-half": "E PLURIBUS UNUM and the eagle on the back for doubling; the Liberty Bell's lines (Full Bell Lines); Franklin's mouth area for the 'Bugs Bunny' die clash.",
    "kennedy-1964": "Kennedy's hair (Accented Hair proofs), IN GOD WE TRUST and the date for doubling; the eagle's feathers and stars on the back.",
    "kennedy-40": "IN GOD WE TRUST, LIBERTY and the date for doubling; mint mark (1968–70) below the neck.",
    "kennedy-clad": "IN GOD WE TRUST and LIBERTY for doubling; the designer's initials FG below the eagle's tail (missing FG varieties); mint mark below the neck.",
    "bicentennial-half": "Doubling on LIBERTY, IGWT and the dual date; Independence Hall on the back for die breaks.",
    "morgan-dollar": "Hundreds of catalogued die varieties (VAMs): check the date for repunching, Liberty's lips/nose for doubling, the eagle's tail feathers (7 or 8), and the mint mark for RPMs and O/CC.",
    "peace-dollar": "Liberty's face and ear for die breaks ('Earring', 'Scarface'); the date and LIBERTY for doubling; rays for die cracks.",
    "ike-dollar": "Earth on the back (Type 1/2/3 on 1972); the eagle's head; LIBERTY and IGWT for doubling.",
    "sba-dollar": "The date's distance from the rim (1979 Wide Rim); LIBERTY for doubling; mint mark clarity (proof Type 2).",
    "sacagawea": "The eagle's tail feathers (2000 Cheerios), its chest (die gouge 'Wounded Eagle'), and the edge lettering on 2009+.",
    "presidential": "The edge lettering — missing, doubled or upside-down; Statue of Liberty for doubling.",
    "silver-eagle": "Reverse type (2008-W Reverse of 2007; 2021 Type 1/2); look for milk spots (which lower value)."
  };

  /* ---------- extra year-specific varieties (added to each series' list) ---------- */
  const EXTRA = {
    "wheat-cent": [
      { name: "1909 VDB Doubled Die Obverse", years: [1909], value: "$50 – $1,500", look: "Doubling on LIBERTY and the date. Two different doubled dies exist; the stronger one brings more." },
      { name: "1909-S S over horizontal S (RPM)", years: [1909], value: "$150 – $1,500", look: "Inside the S mint mark, traces of an S punched sideways." },
      { name: "1943-D D over D (RPM)", years: [1943], value: "$30 – $500", look: "On a steel cent, a second D clearly offset from the main D under the date." },
      { name: "1944-D D over S (OMM)", years: [1944], value: "$150 – $2,000", look: "An S showing beneath the D mint mark. Two different dies are known." },
      { name: "'BIE' die breaks", years: [1955, 1956, 1957, 1958, 1950, 1951, 1952, 1953, 1954], value: "$5 – $50", look: "A die chip or crack between the B and E of LIBERTY that looks like a little 'I' — very popular on 1950s wheat cents." }
    ],
    "memorial-cent": [
      { name: "1959 Doubled Die Obverse", years: [1959], value: "$50 – $300", look: "Doubling on IN GOD WE TRUST and LIBERTY (first-year Memorial cent)." },
      { name: "1960 Small Date / Large Date", years: [1960], value: "Small Date: $1 – $25 (more in top grades)", look: "Small Date: the top of the 1 is level with the 9 and the 0 is small. Compare to a Large Date to see the difference." },
      { name: "1960-D Small over Large Date (RPD)", years: [1960], value: "$50 – $300", look: "Traces of a Large Date under the Small Date digits, plus a doubled D." },
      { name: "1970-S Small Date Doubled Die Obverse", years: [1970], value: "$1,000 – $10,000+", look: "Strong doubling on LIBERTY and IN GOD WE TRUST on a Small Date (level 7) 1970-S." },
      { name: "1971 Doubled Die Obverse", years: [1971], value: "$50 – $500", look: "Doubling on LIBERTY, IN GOD WE TRUST and the date." },
      { name: "1971-S Doubled Die Obverse (proof)", years: [1971], value: "$300 – $1,500", look: "Mirror-finish proof with doubling on LIBERTY and IGWT." },
      { name: "1972 other doubled dies (lesser types)", years: [1972], value: "$30 – $500", look: "About 10 different 1972 doubled dies exist; only one is the famous major. Lesser ones show lighter doubling — check the online listings to match yours." },
      { name: "1972 master die doubling (no value)", years: [1972], value: "No premium", look: "Light doubling found on most 1972 cents. Don't pay extra for it." },
      { name: "1980 Doubled Die Obverse", years: [1980], value: "$50 – $300", look: "Doubling mostly on the date." },
      { name: "1999-S Close AM (proof)", years: [1999], value: "$100 – $500", look: "On a 1999-S proof, the A and M in AMERICA nearly touch." }
    ],
    "jefferson-nickel": [
      { name: "1939 Reverse of 1938 vs Reverse of 1940", years: [1939, 1940], value: "Small premium", look: "Two reverse styles: the 1940 style has sharper, more defined steps on Monticello." },
      { name: "1942-D D over horizontal D (RPM)", years: [1942], value: "$50 – $2,000", look: "Inside or around the D mint mark (right of Monticello), a D punched sideways." }
    ],
    "roosevelt-silver": [
      { name: "1946-S S over S and other early RPMs", years: [1946, 1947, 1948, 1949], value: "$5 – $100", look: "Look at the S or D left of the torch for a second letter outline." }
    ],
    "washington-silver": [
      { name: "1934 Light motto vs Heavy motto", years: [1934], value: "Small premium for Light Motto", look: "IN GOD WE TRUST in thin, light letters (Light Motto) or thick, bold letters (Heavy Motto)." },
      { name: "1943 Doubled Die Obverse", years: [1943], value: "$50 – $1,000", look: "Doubling on IN GOD WE TRUST and LIBERTY on a Philadelphia 1943." }
    ],
    "state-quarters": [
      { name: "Grease-filled and weak letters", years: [], value: "$1 – $20", look: "Missing or mushy letters from grease on the die — fun but usually low value." }
    ],
    "kennedy-1964": [
      { name: "1964 Doubled Die Obverse varieties", years: [1964], value: "$20 – $300", look: "Doubling on IN GOD WE TRUST and the date; several listed dies exist." }
    ]
  };

  /* ---------- free databases with full year-by-year listings ---------- */
  const SOURCES = [
    { id: "wexler", name: "Wexler's Die Varieties", note: "Doubled dies, RPMs and RPDs with photos & die markers", site: "doubleddie.com" },
    { id: "coneca", name: "CONECA Master Listing", note: "The error club's official variety listing", site: "conecaonline.org" },
    { id: "ngc", name: "NGC VarietyPlus", note: "Includes many Cherrypickers' Guide varieties", site: "ngccoin.com/variety-plus" },
    { id: "pcgs", name: "PCGS CoinFacts", note: "Variety pages with prices and photos", site: "pcgs.com/coinfacts" },
    { id: "vv", name: "Variety Vista", note: "Doubled die and RPM photo listings", site: "varietyvista.com" }
  ];

  // short search names per denomination for database lookups
  const SEARCH_NAME = {
    cent: "cent", nickel: "nickel", dime: "dime", quarter: "quarter", half: "half dollar", dollar: "dollar"
  };

  // merge extra varieties into the main data
  const D = window.COIN_DATA;
  if (D) {
    for (const s of D.SERIES) {
      if (EXTRA[s.id]) s.errors = s.errors.concat(EXTRA[s.id]);
      s.hotspots = HOTSPOTS[s.id] || "";
    }
  }

  window.VARIETY_DATA = { MINOR_ERRORS, SOURCES, SEARCH_NAME, CPG_URL: "https://whitman.com/cherrypickers" };
})();
