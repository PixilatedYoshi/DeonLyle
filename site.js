/* LYLESTYL site content. Times are UTC; the page converts them. */
window.SITE = {
  team: { name: "Al Qadsiah", city: "Al Khobar", country: "Saudi Arabia", position: "Shooting guard", league: "Saudi Basketball League", number: "3" },

  player: [
    ["Team", "Al Qadsiah"],
    ["League", "Saudi Basketball League"],
    ["Position", "Shooting guard"],
    ["Hometown", "Hastings, Nebraska"]
  ],

  credentials: [
    { year: "2026", title: "Most Valuable Player, The Basketball League", detail: "With the Great Falls Electric", source: "Great Falls Electric", url: "https://www.facebook.com/greatfallselectricbasketball/" },
    { year: "2018", title: "Conference USA Sixth Player of the Year", detail: "UTSA, 11.3 points a game", source: "UTSA Athletics", url: "https://goutsa.com/sports/mens-basketball/roster/player/deon-lyle" },
    { year: "2018", title: "96 three-pointers in one season", detail: "Tied the UTSA single-season record", source: "UTSA Athletics", url: "https://goutsa.com/sports/mens-basketball/roster/player/deon-lyle" },
    { year: "2018", title: "JBA All-Star", detail: "51 points in the All-Star Game", source: "Wikipedia", url: "https://en.wikipedia.org/wiki/Deon_Lyle" }
  ],

  /* result: null until a score is entered. The page never guesses one. */
  games: [
    { tip: "2027-02-05T13:00:00Z", home: "Al Fateh", away: "Al Qadsiah", venue: "Al Fateh Club", result: null },
    { tip: "2027-01-29T12:00:00Z", home: "Al Qadsiah", away: "Ohod", venue: "Qatif", result: null },
    { tip: "2027-01-22T14:00:00Z", home: "Al Qadsiah", away: "Al Salam", venue: "Qatif", result: null },
    { tip: "2027-01-15T15:00:00Z", home: "AlUla", away: "Al Qadsiah", venue: "AlUla Academy", result: null },
    { tip: "2027-01-08T13:00:00Z", home: "Al Qadsiah", away: "Al Ittihad", venue: "Dammam", result: null },
    { tip: "2027-01-01T14:00:00Z", home: "Al Qadsiah", away: "Al Fateh", venue: "Qatif", result: null },
    { tip: "2026-12-28T13:00:00Z", home: "Ohod", away: "Al Qadsiah", venue: "AlUla Academy", result: null },
    { tip: "2026-12-25T14:30:00Z", home: "Al Salam", away: "Al Qadsiah", venue: "Prince Nayef Sports City, Qatif", result: [68, 84],
      /* story: the feature under the banner. The newest game with a story is shown; delete the story line to hide it. */
      story: { title: "Comeback win", text: "Down 22 at halftime. Won by 16." },
      line: { source: "Qadsiah game graphic", points: 33, rows: [["Rebounds", "6"], ["Steals", "3"], ["Assists", "2"], ["Blocks", "1"]] },
      graphic: { src: "alsalam-game.webp", w: 1320, h: 1649, alt: "Game graphic of Deon Lyle rising for a one-handed dunk in a red Qadsiah number 3 jersey: 33 points, 6 rebounds, 3 steals, 2 assists and 1 block" } },
    { tip: "2026-12-21T13:00:00Z", home: "Al Qadsiah", away: "AlUla", venue: "Dammam", result: [80, 95],
      line: { source: "Qadsiah game graphic", points: 28, rows: [["Field goals", "9 of 18"], ["Three-pointers", "3 of 7"], ["Rebounds", "4"], ["Assists", "3"], ["Steals", "1"], ["Blocks", "1"]] },
      graphic: { src: "alula-stats.webp", alt: "Game graphic of Deon Lyle dribbling in a white Qadsiah number 3 jersey, with his statistics against AlUla" } }
  ],
  gamesSource: { name: "Sofascore", url: "https://www.sofascore.com/basketball/player/deon-lyle/2940706", updated: "2026-12-25" },

  /* geo: longitude, latitude of the team city, for the live globe. at: position on the still fallback globe. */
  journey: [
    { when: "Hometown", who: "Hastings", where: "Hastings, Nebraska", note: "Where he grew up and learned the game.", short: "Hastings", geo: [-98.39, 40.59], at: [98.2, 163.5] },
    { when: "2015 to 2017", who: "Cloud County Community College", where: "Concordia, Kansas", note: "103 threes as a sophomore, a school record.", short: "Concordia", geo: [-97.66, 39.57], at: [96.3, 168.7] },
    { when: "2017 to 2018", who: "UTSA", where: "San Antonio, Texas", note: "Conference USA Sixth Player of the Year.", short: "San Antonio", geo: [-98.49, 29.42], at: [68.4, 210.9] },
    { when: "2018", who: "Chicago Ballers", where: "Chicago, Illinois", note: "First professional season. JBA All-Star.", short: "Chicago", geo: [-87.63, 41.88], at: [121.8, 172.7] },
    { when: "2019 to 2020", who: "Aragats", where: "Armenia", note: "First contract overseas.", short: "Armenia", geo: [44.5, 40.18], at: [515.4, 150.1] },
    { when: "2020", who: "Albany Patroons, then Tijuana Zonkeys", where: "Tijuana, Mexico", note: "First season in The Basketball League, then Mexico.", short: "Tijuana", geo: [-117.04, 32.51], at: [56.4, 166.2] },
    { when: "2021", who: "Enid Outlaws, then FAP", where: "Cameroon", note: "Oklahoma, then Basketball Africa League qualifying.", short: "Cameroon", geo: [11.5, 3.87], at: [499.2, 367.5] },
    { when: "2022 to 2025", who: "Potawatomi, Albany, Frederick, San Antonio", where: "The Basketball League, United States", note: "Four seasons, four clubs.", short: "TBL, United States", geo: [-98.49, 29.42], at: [68.4, 210.9] },
    { when: "2026", who: "Great Falls Electric", where: "Great Falls, Montana", note: "League Most Valuable Player.", short: "Great Falls", geo: [-111.3, 47.5], at: [107.5, 119.5] },
    { when: "Now", who: "Al Qadsiah", where: "Al Khobar, Saudi Arabia", note: "Saudi Basketball League, number 3.", short: "Al Khobar", geo: [50.2, 26.28], at: [557.6, 197.1], now: true }
  ],

  /* Kool-Aid page */
  koolAid: {
    timeline: [
      ["1900", "At 11, Edwin Perkins helps in his father's general store in Hendley, Nebraska. A friend, Kitty Shoemaker, introduces him to Jell-O."],
      ["1914", "He starts Perkins Products, a mail-order business. Four years later he marries Kitty."],
      ["1920", "They move to Hastings to be closer to shipping routes."],
      ["1922", "He launches Fruit Smack, a liquid drink concentrate. The glass bottles often break on the way to customers, which makes it costly to ship."],
      ["1927", "Remembering Jell-O, he turns the drink into a powder that ships in a packet. He calls it Kool-Ade."],
      ["1930s", "In the Great Depression he halves the price, from 10 cents to 5. Demand outgrows Hastings, and the company moves to Chicago in 1931."],
      ["1934", "The spelling becomes Kool-Aid."],
      ["1953", "Perkins sells the company to General Foods."],
      ["1961", "He dies and is buried in Hastings, the town he and Kitty considered home."],
      ["2027", "Kool-Aid turns 100."]
    ],
    places: [
      ["Hastings Museum", "Home of the Kool-Aid exhibit, rebuilt in 2026. 1330 N. Burlington Avenue."],
      ["The original factory", "516 W. 1st Street, the first home of Perkins Products in Hastings."],
      ["Kool-Aid Man footprints", "Set in concrete in Hollywood in 2000, now outside the museum."],
      ["Kool-Aid Days", "The town's August festival since 1997. The 100th-year festival is set for August 20 to 22, 2027."]
    ],
    museum: ["Hastings Museum", "https://www.cityofhastings.org/912/Kool-Aids-100th-Anniversary"],
    festival: ["Kool-Aid Days", "https://kool-aiddays.com/"],
    sources: [["Hastings Museum", "https://www.cityofhastings.org/275/Kool-Aid-History"], ["Nebraska Studies", "https://nebraskastudies.org/en/1925-1949/edwin-perkins-kool-aid-inventor"]]
  },

  /* 2026 season averages */
  mvp: [["25.5", "points"], ["9.4", "rebounds"], ["5.5", "assists"]],

  /* newest first. stop: position in the journey list, counted from 0 */
  photos: [
    { src: "qadsiah.webp", w: 750, h: 925, stop: 9, cap: "Al Qadsiah, Saudi Arabia", alt: "Deon Lyle, number 3, drives against an AlUla defender in a white Qadsiah uniform" },
    { src: "mvp-poster.webp", w: 819, h: 1024, stop: 8, cap: "Great Falls Electric, league MVP", alt: "Poster naming Deon Lyle MVP of The Basketball League with averages of 25.5 points, 9.4 rebounds and 5.5 assists" },
    { src: "potawatomi-3.webp", w: 1200, h: 630, stop: 7, cap: "Potawatomi Fire, Oklahoma", alt: "Deon Lyle, number 3, dribbles in a blue Potawatomi jersey" },
    { src: "potawatomi-1.webp", w: 1200, h: 630, stop: 7, cap: "Potawatomi Fire, Oklahoma", alt: "Deon Lyle drives in a red Fire jersey" },
    { src: "potawatomi-2.webp", w: 1200, h: 630, stop: 7, cap: "Potawatomi Fire, Oklahoma", alt: "Deon Lyle dribbles in a black Potawatomi jersey" },
    { src: "fap-1.webp", w: 750, h: 739, stop: 6, cap: "FAP, Cameroon", alt: "Deon Lyle, number 12, shoots a free throw in a yellow FAP jersey" },
    { src: "fap-2.webp", w: 750, h: 747, stop: 6, cap: "FAP, Cameroon", alt: "Deon Lyle dunks with one hand" },
    { src: "fap-3.webp", w: 750, h: 744, stop: 6, cap: "FAP, Cameroon", alt: "Deon Lyle drives past a defender in a yellow FAP uniform" },
    { src: "fap-4.webp", w: 750, h: 495, stop: 6, cap: "FAP, Cameroon", alt: "Deon Lyle leads a fast break in a white FAP uniform" },
    { src: "zonkeys-2.webp", w: 750, h: 778, stop: 5, cap: "Tijuana Zonkeys, Mexico", alt: "Deon Lyle, number 1, stretches for a layup past two defenders" },
    { src: "zonkeys-1.webp", w: 750, h: 498, stop: 5, cap: "Tijuana Zonkeys, Mexico", alt: "Deon Lyle on court in a white Zonkeys uniform" },
    { src: "zonkeys-3.webp", w: 750, h: 493, stop: 5, cap: "Tijuana Zonkeys, Mexico", alt: "Deon Lyle in the air for a layup in front of the crowd" }
  ],
  travel: [
    { src: "travel-1.webp", w: 583, h: 555, stop: -1, cap: "Above the city", alt: "Deon stretching on a boulder above a misty hillside city" },
    { src: "travel-3.webp", w: 499, h: 541, stop: -1, cap: "Beach at sunset", alt: "Deon on a beach at sunset in a bucket hat" },
    { src: "travel-2.webp", w: 750, h: 930, stop: -1, cap: "By the water", alt: "Deon on a beach with a backpack over one shoulder" }
  ],
  art: [
    { src: "art-anime.webp", w: 788, h: 1400, cap: "@jc_texas_art", alt: "Drawing of Deon as an anime fighter with spiked hair, orange trousers and a blue sash" },
    { src: "art-emblem.webp", w: 1188, h: 1400, cap: "", alt: "Cartoon of Deon in a denim jacket in front of the LYLESTYL triangle" },
    { src: "art-globe.webp", w: 753, h: 1400, cap: "", alt: "Cartoon of Deon spinning the Earth on one finger like a basketball" },
    { src: "art-headband.webp", w: 828, h: 970, cap: "", alt: "Portrait of Deon with a large afro and a white headband on red" },
    { src: "art-potawatomi.webp", w: 1284, h: 1280, cap: "Marbach Apparel", alt: "Cartoon of Deon dribbling in a black Potawatomi uniform" },
    { src: "art-afro.webp", w: 828, h: 1380, cap: "@jc_texas_art", alt: "Cartoon of Deon with an afro, headband and red T-shirt" },
    { src: "art-shades.webp", w: 782, h: 1270, cap: "", alt: "Cartoon of Deon in green glasses dribbling a basketball" }
  ],

  /* The Latest. mode: "site" = updates written for this page, "manual" = one chosen post, "live" = Instagram feed, "off" = hidden */
  latest: {
    /* "embed" shows Deon's live Instagram. "site" shows the saved posts below, which also stand in if Instagram does not load. */
    mode: "embed",
    embed: "https://www.instagram.com/lylestyl/embed/",
    profile: "https://www.instagram.com/lylestyl/",
    staleSince: null,
    posts: [
      { id: "alsalam", kind: "", date: "2026-12-25T12:00:00Z", link: "https://www.instagram.com/lylestyl/", caption: "33 points at Al Salam, with 6 rebounds, 3 steals, 2 assists and a block. Al Qadsiah came back from 22 down at halftime.",
        media: [{ src: "alsalam-photo.webp", alt: "Deon rises for a one-handed dunk in a red Qadsiah uniform", pos: "60% 12%" }] },
      { id: "alula", kind: "", date: "2026-12-21T12:00:00Z", link: "https://www.instagram.com/lylestyl/", caption: "28 points against AlUla. Deon went 9 of 18 from the field and 3 of 7 from three, with 4 rebounds and 3 assists.",
        media: [{ src: "qadsiah.webp", alt: "Deon drives past a defender for Al Qadsiah", pos: "78% 40%" }, { src: "alula-stats.webp", alt: "Game graphic with Deon's statistics against AlUla", pos: "20% 0%" }] },
      { id: "mvp", kind: "2026 season", date: null, link: "https://www.instagram.com/lylestyl/", caption: "Most Valuable Player of The Basketball League with the Great Falls Electric: 25.5 points, 9.4 rebounds and 5.5 assists a game.", media: [{ src: "mvp-poster.webp", alt: "Poster naming Deon Lyle MVP of The Basketball League", pos: "50% 12%" }] },
      { id: "travel", kind: "Off the court", date: null, link: "https://www.instagram.com/lylestyl/", caption: "Taking in the view, high above the city.", media: [{ src: "travel-1.webp", alt: "Deon stretches on a boulder above a misty city", pos: "45% 50%" }] },
      { id: "fap", kind: "Throwback", date: null, link: "https://www.instagram.com/lylestyl/", caption: "Above the rim for FAP in Cameroon.", media: [{ src: "fap-2.webp", alt: "Deon dunks with one hand", pos: "60% 30%" }] }
    ]
  },

  inquiries: [
    ["Scouts and basketball organizations", "Availability, film and references"],
    ["Agents and representation", "Professional representation"],
    ["Sponsorships and partnerships", "Brand work with LYLESTYL"],
    ["Media and interviews", "Press, podcasts and features"],
    ["Fans", "Everything else"]
  ]
};
