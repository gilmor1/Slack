/* Dataset: used Apple devices — support outlook + live used-market prices.
   Researched July 2026. DATA_NOW anchors remaining-support math to the research
   date so ranks match the cited prices. Support years mean "receives updates
   INTO that calendar year". */

window.DATA_ASOF = "July 2026";
window.DATA_NOW = 2026.5;

window.DEVICES = [
  // ============ iPhone ============
  {
    id: "iphone-11", category: "iPhone", model: "iPhone 11", config: "64GB unlocked",
    releaseYear: 2019, lastMajorOSYear: 2026, securityEndYear: 2028,
    supportConfidence: "estimated",
    supportNote: "Still supported by iOS 27 (WWDC 2026) — its 8th major version and likely its last.",
    prices: [
      { vendor: "Swappa", priceUSD: 124, url: "https://swappa.com/buy/apple-iphone-11", approx: false },
      { vendor: "Back Market", priceUSD: 170, url: "https://www.backmarket.com/en-us/price-guide/iphone-11", approx: false },
      { vendor: "Amazon Renewed", priceUSD: 259, url: "https://www.amazon.com/Apple-iPhone-11-64GB-Black/dp/B07ZPKN6YR", approx: true },
    ],
  },
  {
    id: "iphone-12", category: "iPhone", model: "iPhone 12", config: "64GB unlocked",
    releaseYear: 2020, lastMajorOSYear: 2027, securityEndYear: 2029,
    supportConfidence: "estimated",
    supportNote: "Supported by iOS 27; A14 lacks Apple Intelligence, likely dropped by iOS 28.",
    prices: [
      { vendor: "Swappa", priceUSD: 149, url: "https://swappa.com/buy/apple-iphone-12", approx: false },
      { vendor: "Back Market", priceUSD: 159, url: "https://www.backmarket.com/en-us/price-guide/iphone-12", approx: false },
      { vendor: "Gazelle", priceUSD: 180, url: "https://buy.gazelle.com/products/iphone-12-64gb-unlocked", approx: true },
    ],
  },
  {
    id: "iphone-12-mini", category: "iPhone", model: "iPhone 12 mini", config: "64GB unlocked",
    releaseYear: 2020, lastMajorOSYear: 2027, securityEndYear: 2029,
    supportConfidence: "estimated",
    supportNote: "Same support track as iPhone 12.",
    prices: [
      { vendor: "Swappa", priceUSD: 134, url: "https://swappa.com/buy/apple-iphone-12-mini", approx: false },
      { vendor: "Back Market", priceUSD: 167, url: "https://www.backmarket.com/en-us/price-guide/iphone-12-mini", approx: false },
    ],
  },
  {
    id: "iphone-13", category: "iPhone", model: "iPhone 13", config: "128GB unlocked",
    releaseYear: 2021, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "Supported by iOS 27; the A15 group will likely be dropped together around iOS 29.",
    prices: [
      { vendor: "Swappa", priceUSD: 229, url: "https://swappa.com/buy/apple-iphone-13", approx: false },
      { vendor: "Back Market", priceUSD: 255, url: "https://www.backmarket.com/en-us/price-guide/iphone-13", approx: false },
      { vendor: "Amazon Renewed", priceUSD: 269, url: "https://www.amazon.com/Apple-iPhone-13-128GB-Blue/dp/B09LNX6KQS", approx: true },
    ],
  },
  {
    id: "iphone-13-mini", category: "iPhone", model: "iPhone 13 mini", config: "128GB unlocked",
    releaseYear: 2021, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "Same support track as iPhone 13 — the last small iPhone.",
    prices: [
      { vendor: "Swappa", priceUSD: 176, url: "https://swappa.com/buy/apple-iphone-13-mini", approx: false },
      { vendor: "Back Market", priceUSD: 237, url: "https://www.backmarket.com/en-us/price-guide/iphone-13-mini", approx: false },
      { vendor: "Gazelle", priceUSD: 250, url: "https://buy.gazelle.com/products/iphone-13-mini-128gb-unlocked-4", approx: true },
    ],
  },
  {
    id: "iphone-se-3", category: "iPhone", model: "iPhone SE 3 (2022)", config: "64GB unlocked",
    releaseYear: 2022, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "A15 chip — SE models historically track their chip group, not release year.",
    prices: [
      { vendor: "Swappa", priceUSD: 98, url: "https://swappa.com/buy/apple-iphone-se-3rd-gen-2022", approx: false },
      { vendor: "Back Market", priceUSD: 127, url: "https://www.backmarket.com/en-us/price-guide/iphone-se-2022", approx: false },
    ],
  },
  {
    id: "iphone-14", category: "iPhone", model: "iPhone 14", config: "128GB unlocked",
    releaseYear: 2022, lastMajorOSYear: 2029, securityEndYear: 2031,
    supportConfidence: "estimated",
    supportNote: "A15 chip; could be cut with the 13 in 2028, but release-year pattern suggests 2029.",
    prices: [
      { vendor: "Swappa", priceUSD: 251, url: "https://swappa.com/buy/apple-iphone-14", approx: false },
      { vendor: "Back Market", priceUSD: 287, url: "https://www.backmarket.com/en-us/price-guide/iphone-14", approx: false },
      { vendor: "Amazon Renewed", priceUSD: 298, url: "https://www.amazon.com/Apple-iPhone-14-128GB-Midnight/dp/B0BN72FYFG", approx: true },
    ],
  },
  {
    id: "iphone-14-plus", category: "iPhone", model: "iPhone 14 Plus", config: "128GB unlocked",
    releaseYear: 2022, lastMajorOSYear: 2029, securityEndYear: 2031,
    supportConfidence: "estimated",
    supportNote: "Same support track as iPhone 14.",
    prices: [
      { vendor: "Swappa", priceUSD: 258, url: "https://swappa.com/buy/apple-iphone-14-plus", approx: false },
      { vendor: "Gazelle", priceUSD: 273, url: "https://buy.gazelle.com/products/iphone-14-plus-128gb-unlocked", approx: true },
      { vendor: "Back Market", priceUSD: 334, url: "https://www.backmarket.com/en-us/price-guide/iphone-14-plus", approx: false },
    ],
  },
  {
    id: "iphone-15", category: "iPhone", model: "iPhone 15", config: "128GB unlocked",
    releaseYear: 2023, lastMajorOSYear: 2030, securityEndYear: 2032,
    supportConfidence: "estimated",
    supportNote: "A16, no Apple Intelligence; ~7-year major-update pattern.",
    prices: [
      { vendor: "Swappa", priceUSD: 351, url: "https://swappa.com/buy/apple-iphone-15", approx: false },
      { vendor: "Back Market", priceUSD: 387, url: "https://www.backmarket.com/en-us/price-guide/iphone-15", approx: false },
      { vendor: "Gazelle", priceUSD: 430, url: "https://buy.gazelle.com/products/iphone-15-128gb-unlocked", approx: true },
    ],
  },
  {
    id: "iphone-15-plus", category: "iPhone", model: "iPhone 15 Plus", config: "128GB unlocked",
    releaseYear: 2023, lastMajorOSYear: 2030, securityEndYear: 2032,
    supportConfidence: "estimated",
    supportNote: "Same support track as iPhone 15.",
    prices: [
      { vendor: "Swappa", priceUSD: 371, url: "https://swappa.com/buy/apple-iphone-15-plus", approx: false },
      { vendor: "Back Market", priceUSD: 442, url: "https://www.backmarket.com/en-us/price-guide/iphone-15-plus", approx: false },
      { vendor: "Apple Refurbished", priceUSD: 619, url: "https://www.apple.com/shop/refurbished/iphone", approx: false },
    ],
  },
  {
    id: "iphone-15-pro", category: "iPhone", model: "iPhone 15 Pro", config: "128GB unlocked",
    releaseYear: 2023, lastMajorOSYear: 2030, securityEndYear: 2032,
    supportConfidence: "estimated",
    supportNote: "A17 Pro, Apple Intelligence capable — solid long-support candidate.",
    prices: [
      { vendor: "Swappa", priceUSD: 455, url: "https://swappa.com/buy/apple-iphone-15-pro", approx: false },
      { vendor: "Back Market", priceUSD: 564, url: "https://www.backmarket.com/en-us/price-guide/iphone-15-pro", approx: false },
      { vendor: "Gazelle", priceUSD: 600, url: "https://buy.gazelle.com/products/copy-of-iphone-15-pro-128gb-unlocked", approx: true },
    ],
  },
  {
    id: "iphone-16", category: "iPhone", model: "iPhone 16", config: "128GB unlocked",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "A18, Apple Intelligence capable; ~7 years of major updates expected.",
    prices: [
      { vendor: "Swappa", priceUSD: 512, url: "https://swappa.com/buy/apple-iphone-16", approx: false },
      { vendor: "Back Market", priceUSD: 530, url: "https://www.backmarket.com/en-us/p/iphone-16", approx: true },
      { vendor: "Apple Refurbished", priceUSD: 619, url: "https://www.apple.com/shop/refurbished/iphone", approx: true },
    ],
  },
  {
    id: "iphone-16-plus", category: "iPhone", model: "iPhone 16 Plus", config: "128GB unlocked",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "Same support track as iPhone 16.",
    prices: [
      { vendor: "Swappa", priceUSD: 545, url: "https://swappa.com/buy/apple-iphone-16-plus", approx: false },
      { vendor: "Back Market", priceUSD: 580, url: "https://www.backmarket.com/en-us/p/iphone-16-plus", approx: true },
      { vendor: "Apple Refurbished", priceUSD: 699, url: "https://www.apple.com/shop/refurbished/iphone", approx: false },
    ],
  },
  {
    id: "iphone-16-pro", category: "iPhone", model: "iPhone 16 Pro", config: "128GB unlocked",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "A18 Pro; may run slightly longer than the base 16.",
    prices: [
      { vendor: "Swappa", priceUSD: 599, url: "https://swappa.com/buy/apple-iphone-16-pro", approx: false },
      { vendor: "Back Market", priceUSD: 672, url: "https://www.backmarket.com/en-us/p/iphone-16-pro", approx: true },
      { vendor: "Apple Refurbished", priceUSD: 759, url: "https://www.apple.com/shop/refurbished/iphone", approx: true },
    ],
  },
  {
    id: "iphone-16e", category: "iPhone", model: "iPhone 16e", config: "128GB unlocked",
    releaseYear: 2025, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "A18 chip; likely tracks the iPhone 16 chip group despite the 2025 release.",
    prices: [
      { vendor: "Swappa", priceUSD: 340, url: "https://swappa.com/buy/apple-iphone-16e", approx: false },
      { vendor: "Back Market", priceUSD: 400, url: "https://www.backmarket.com/en-us/p/iphone-16e", approx: true },
      { vendor: "Apple Refurbished", priceUSD: 419, url: "https://www.apple.com/shop/refurbished/iphone", approx: false },
    ],
  },

  // ============ iPad ============
  {
    id: "ipad-9", category: "iPad", model: "iPad 9 (2021)", config: "64GB WiFi",
    releaseYear: 2021, lastMajorOSYear: 2026, securityEndYear: 2028,
    supportConfidence: "estimated",
    supportNote: "A13 — the oldest iPad kept in iPadOS 27 (iPad 8 was dropped); likely its last major.",
    prices: [
      { vendor: "Gazelle", priceUSD: 140, url: "https://buy.gazelle.com/products/ipad-9-64gb-wifi-1", approx: true },
      { vendor: "Back Market", priceUSD: 151, url: "https://www.backmarket.com/en-us/p/ipad-102-inch-9th-gen-2021-64gb-space-gray-wi-fi/091e9978-993d-43a9-be51-930cdb0a46f8", approx: true },
      { vendor: "Swappa", priceUSD: 184, url: "https://swappa.com/listings/apple-ipad-9th-gen?carrier=wifi", approx: false },
    ],
  },
  {
    id: "ipad-10", category: "iPad", model: "iPad 10 (2022)", config: "64GB WiFi",
    releaseYear: 2022, lastMajorOSYear: 2027, securityEndYear: 2029,
    supportConfidence: "estimated",
    supportNote: "A14; supported by iPadOS 27, likely dropped with the A14 group.",
    prices: [
      { vendor: "Gazelle", priceUSD: 224, url: "https://buy.gazelle.com/collections/ipad", approx: true },
      { vendor: "Back Market", priceUSD: 254, url: "https://www.backmarket.com/en-us/p/ipad-109-2022-64gb-blue-wi-fi/55767eb7-da9b-45ad-978f-596c1d4ed74b", approx: true },
      { vendor: "Swappa", priceUSD: 294, url: "https://swappa.com/listings/apple-ipad-10th-gen?carrier=wifi", approx: false },
    ],
  },
  {
    id: "ipad-a16", category: "iPad", model: "iPad (A16, 2025)", config: "128GB WiFi",
    releaseYear: 2025, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "Entry iPads typically get ~6 major iPadOS versions.",
    prices: [
      { vendor: "Gazelle", priceUSD: 300, url: "https://buy.gazelle.com/collections/ipad", approx: false },
      { vendor: "Swappa", priceUSD: 335, url: "https://swappa.com/listings/apple-ipad-11th-gen", approx: false },
      { vendor: "Apple Refurbished (256GB)", priceUSD: 459, url: "https://www.apple.com/shop/refurbished/ipad", approx: false },
    ],
  },
  {
    id: "ipad-mini-6", category: "iPad", model: "iPad mini 6", config: "64GB WiFi",
    releaseYear: 2021, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "A15; kept in iPadOS 27, likely tracks the A15 group.",
    prices: [
      { vendor: "Gazelle", priceUSD: 256, url: "https://buy.gazelle.com/collections/ipad", approx: true },
      { vendor: "Swappa", priceUSD: 302, url: "https://swappa.com/listings/apple-ipad-mini-6", approx: false },
      { vendor: "Apple Refurbished", priceUSD: 459, url: "https://www.apple.com/shop/refurbished/ipad", approx: false },
    ],
  },
  {
    id: "ipad-mini-7", category: "iPad", model: "iPad mini 7 (2024)", config: "128GB WiFi",
    releaseYear: 2024, lastMajorOSYear: 2030, securityEndYear: 2032,
    supportConfidence: "estimated",
    supportNote: "A17 Pro, Apple Intelligence capable.",
    prices: [
      { vendor: "eBay Refurb (RefurbMe)", priceUSD: 349, url: "https://www.refurb.me/stats/ipad-mini/ipad-mini-7", approx: true },
      { vendor: "Back Market", priceUSD: 390, url: "https://www.backmarket.com/en-us/p/ipad-mini-2024-128gb-blue-wi-fi/1586e435-f198-4687-ae00-9128fce57071", approx: true },
      { vendor: "Swappa", priceUSD: 455, url: "https://swappa.com/listings/apple-ipad-mini-7", approx: false },
    ],
  },
  {
    id: "ipad-air-4", category: "iPad", model: "iPad Air 4 (2020)", config: "64GB WiFi",
    releaseYear: 2020, lastMajorOSYear: 2027, securityEndYear: 2029,
    supportConfidence: "estimated",
    supportNote: "A14 — the oldest Air kept in iPadOS 27; likely 1–2 more majors at most.",
    prices: [
      { vendor: "Gazelle", priceUSD: 180, url: "https://buy.gazelle.com/collections/ipad", approx: true },
      { vendor: "eBay Refurb (RefurbMe)", priceUSD: 209, url: "https://www.refurb.me/stats/ipad-air/ipad-air-4", approx: true },
      { vendor: "Swappa", priceUSD: 261, url: "https://swappa.com/listings/apple-ipad-air-4th-gen", approx: false },
    ],
  },
  {
    id: "ipad-air-5", category: "iPad", model: "iPad Air 5 (M1)", config: "64GB WiFi",
    releaseYear: 2022, lastMajorOSYear: 2029, securityEndYear: 2031,
    supportConfidence: "estimated",
    supportNote: "M1 gives real headroom — ~7 years of major updates expected.",
    prices: [
      { vendor: "Gazelle", priceUSD: 231, url: "https://buy.gazelle.com/collections/ipad", approx: true },
      { vendor: "eBay/Reebelo (RefurbMe)", priceUSD: 237, url: "https://www.refurb.me/stats/ipad-air/ipad-air-5", approx: true },
      { vendor: "Swappa", priceUSD: 318, url: "https://swappa.com/listings/apple-ipad-air-5th-gen", approx: false },
    ],
  },
  {
    id: "ipad-air-m2", category: "iPad", model: "iPad Air 11\" (M2, 2024)", config: "128GB WiFi",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "M2, Apple Intelligence capable.",
    prices: [
      { vendor: "Reebelo", priceUSD: 428, url: "https://www.refurb.me/refurbished/ipad/ipad-air/11-inch-m2", approx: false },
      { vendor: "Swappa", priceUSD: 490, url: "https://swappa.com/listings/apple-ipad-air-11-2024?carrier=wifi", approx: false },
    ],
  },
  {
    id: "ipad-pro-m1", category: "iPad", model: "iPad Pro 11\" (M1, 2021)", config: "128GB WiFi",
    releaseYear: 2021, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "Supported by iPadOS 27; Pros historically get ~7 major versions.",
    prices: [
      { vendor: "Gazelle", priceUSD: 381, url: "https://buy.gazelle.com/collections/ipad", approx: false },
      { vendor: "Swappa", priceUSD: 449, url: "https://swappa.com/listings/apple-ipad-pro-11-3rd-gen-2021?carrier=wifi", approx: false },
    ],
  },
  {
    id: "ipad-pro-m2", category: "iPad", model: "iPad Pro 11\" (M2, 2022)", config: "128GB WiFi",
    releaseYear: 2022, lastMajorOSYear: 2029, securityEndYear: 2031,
    supportConfidence: "estimated",
    supportNote: "Projected between the M1 and M4 Pro support tracks.",
    prices: [
      { vendor: "Swappa (lowest)", priceUSD: 488, url: "https://swappa.com/listings/apple-ipad-pro-11-4th-gen-2022?carrier=wifi", approx: false },
      { vendor: "Swappa (avg)", priceUSD: 595, url: "https://swappa.com/listings/apple-ipad-pro-11-4th-gen-2022", approx: false },
    ],
  },
  {
    id: "ipad-pro-m4", category: "iPad", model: "iPad Pro 11\" (M4, 2024)", config: "256GB WiFi",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "M4 — top longevity candidate, could stretch further.",
    prices: [
      { vendor: "Swappa", priceUSD: 680, url: "https://swappa.com/listing/view/LZNH09170", approx: false },
      { vendor: "Back Market", priceUSD: 719, url: "https://www.backmarket.com/en-us/search?q=iPad%20Pro%2011%20M4", approx: true },
      { vendor: "Reebelo", priceUSD: 772, url: "https://www.refurb.me/refurbished/ipad/ipad-pro/11-inch/m4-chip", approx: false },
    ],
  },

  // ============ Mac ============
  {
    id: "mba-m1", category: "Mac", model: "MacBook Air M1 (2020)", config: "8GB/256GB",
    releaseYear: 2020, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "Kept in macOS 27 Golden Gate (the first Apple Silicon-only release); M1 is likely the first AS chip cut, ~macOS 29.",
    prices: [
      { vendor: "eBay Refurb (RefurbMe)", priceUSD: 319, url: "https://www.refurb.me/refurbished/macbook/macbook-air/m1", approx: false },
      { vendor: "Mac of All Trades", priceUSD: 332, url: "https://www.macofalltrades.com/macbook-air/", approx: false },
      { vendor: "Back Market", priceUSD: 365, url: "https://www.backmarket.com/en-us/p/macbook-air-2020-13-inch-m1-8-core-and-7-core-gpu-8gb-ram-ssd-256gb/01c45687-0465-4c8d-93cf-d52b35747910", approx: true },
      { vendor: "Swappa", priceUSD: 370, url: "https://swappa.com/listing/view/LZNP30953", approx: false },
    ],
  },
  {
    id: "mba-m2", category: "Mac", model: "MacBook Air M2 (2022)", config: "8GB/256GB 13\"",
    releaseYear: 2022, lastMajorOSYear: 2029, securityEndYear: 2031,
    supportConfidence: "estimated",
    supportNote: "~7 years of major macOS versions is the typical Mac pattern.",
    prices: [
      { vendor: "Swappa", priceUSD: 419, url: "https://swappa.com/prices/macbook-air-2022-13", approx: false },
      { vendor: "eBay Refurb (RefurbMe)", priceUSD: 549, url: "https://www.refurb.me/refurbished/macbook/macbook-air/m2", approx: false },
      { vendor: "Mac of All Trades", priceUSD: 553, url: "https://www.macofalltrades.com/macbook-air/", approx: false },
      { vendor: "Back Market", priceUSD: 558, url: "https://www.backmarket.com/en-us/p/macbook-air-2022-13-inch-m2-8-core-and-8-core-gpu-8gb-ram-ssd-256gb/0f6df09a-b211-449f-b4f8-286a54440b33", approx: true },
    ],
  },
  {
    id: "mba-m3", category: "Mac", model: "MacBook Air M3 (2024)", config: "8GB/256GB 13\"",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "",
    prices: [
      { vendor: "Swappa", priceUSD: 567, url: "https://swappa.com/listing/view/LAAD74906", approx: false },
      { vendor: "eBay Refurb (RefurbMe)", priceUSD: 599, url: "https://www.refurb.me/refurbished/macbook/macbook-air/m3", approx: true },
      { vendor: "Back Market", priceUSD: 679, url: "https://www.backmarket.com/en-us/l/macbook-air/a69352bd-3697-48e8-8b33-eccda67133ea", approx: true },
    ],
  },
  {
    id: "mba-m4", category: "Mac", model: "MacBook Air M4 (2025)", config: "16GB/256GB 13\"",
    releaseYear: 2025, lastMajorOSYear: 2032, securityEndYear: 2034,
    supportConfidence: "estimated",
    supportNote: "Longest projected runway of any device tracked here.",
    prices: [
      { vendor: "Swappa", priceUSD: 701, url: "https://swappa.com/prices/macbook-air-2025-m4-13", approx: false },
      { vendor: "Back Market", priceUSD: 791, url: "https://www.backmarket.com/en-us/l/macbook-air/a69352bd-3697-48e8-8b33-eccda67133ea", approx: true },
      { vendor: "Apple Refurbished", priceUSD: 849, url: "https://www.apple.com/shop/product/fc6t4ll/a/Refurbished-13-inch-MacBook-Air-Apple-M4-chip-with-10%E2%80%91Core-CPU-and-8%E2%80%91Core-GPU-Sky-Blue", approx: false },
    ],
  },
  {
    id: "mbp14-m1pro", category: "Mac", model: "MacBook Pro 14\" M1 Pro (2021)", config: "16GB/512GB",
    releaseYear: 2021, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "Supported by macOS 27; likely dropped with the M1 generation.",
    prices: [
      { vendor: "Swappa", priceUSD: 599, url: "https://swappa.com/prices/macbook-pro-2021-14", approx: false },
      { vendor: "eBay", priceUSD: 614, url: "https://www.ebay.com/itm/376410092100", approx: false },
      { vendor: "Back Market", priceUSD: 667, url: "https://www.backmarket.com/en-us/p/macbook-pro-2021-14-inch-m1-pro-8-core-and-14-core-gpu-16gb-ram-ssd-512gb/e3361f3d-ab35-489c-924d-073da370db89", approx: true },
    ],
  },
  {
    id: "mbp14-m3", category: "Mac", model: "MacBook Pro 14\" M3 (2023)", config: "8GB/512GB",
    releaseYear: 2023, lastMajorOSYear: 2030, securityEndYear: 2032,
    supportConfidence: "estimated",
    supportNote: "",
    prices: [
      { vendor: "Swappa (avg sale)", priceUSD: 743, url: "https://swappa.com/prices/macbook-pro-late-2023-m3-14", approx: true },
      { vendor: "Swappa", priceUSD: 779, url: "https://swappa.com/prices/macbook-pro-late-2023-m3-14", approx: false },
      { vendor: "Back Market", priceUSD: 828, url: "https://www.backmarket.com/en-us/p/macbook-pro-2023-142-inch-m3-8-core-and-10-core-gpu-8gb-ram-ssd-512gb/4dabc719-85e1-4c26-ac45-e047d269340b", approx: true },
    ],
  },
  {
    id: "mbp14-m4", category: "Mac", model: "MacBook Pro 14\" M4 (2024)", config: "16GB/512GB",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "",
    prices: [
      { vendor: "Swappa", priceUSD: 1029, url: "https://swappa.com/prices/macbook-pro-2024-14", approx: false },
      { vendor: "Apple Refurbished", priceUSD: 1359, url: "https://www.apple.com/shop/product/fw2u3ll/a/refurbished-14-inch-macbook-pro-apple-m4-chip-with-10%E2%80%91core-cpu-and-10%E2%80%91core-gpu-space-black", approx: true },
    ],
  },
  {
    id: "mini-m2", category: "Mac", model: "Mac mini M2 (2023)", config: "8GB/256GB",
    releaseYear: 2023, lastMajorOSYear: 2030, securityEndYear: 2032,
    supportConfidence: "estimated",
    supportNote: "Macs are historically dropped by model year; an M2-group cut could pull this in a year.",
    prices: [
      { vendor: "Swappa", priceUSD: 438, url: "https://swappa.com/prices/mac-mini-2023", approx: false },
      { vendor: "eBay Refurb (RefurbMe)", priceUSD: 579, url: "https://www.refurb.me/refurbished/mac-mini", approx: false },
    ],
  },
  {
    id: "mini-m4", category: "Mac", model: "Mac mini M4 (2024)", config: "16GB/256GB",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "",
    prices: [
      { vendor: "Apple Refurbished", priceUSD: 679, url: "https://www.apple.com/shop/refurbished/mac/mac-mini", approx: true },
      { vendor: "Swappa", priceUSD: 751, url: "https://swappa.com/prices/mac-mini-2024", approx: false },
      { vendor: "Best Buy (open-box)", priceUSD: 775, url: "https://www.bestbuy.com/product/apple-mac-mini-desktop-latest-model-m4-chip-built-for-apple-intelligence-16gb-memory-256gb-ssd-silver/6566918/openbox", approx: true },
    ],
  },
  {
    id: "imac-m1", category: "Mac", model: "iMac 24\" M1 (2021)", config: "8GB/256GB",
    releaseYear: 2021, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "Supported by macOS 27; likely dropped with the M1 generation.",
    prices: [
      { vendor: "Swappa (avg sale)", priceUSD: 596, url: "https://swappa.com/prices/imac-2021-24", approx: true },
      { vendor: "Back Market", priceUSD: 600, url: "https://www.backmarket.com/en-us/p/imac-24-inch-retina-mid-2021-m1-32ghz-ssd-256-gb-8gb/06b40bc5-eddb-4e6b-ad80-b4eda5a4ec71", approx: true },
      { vendor: "Swappa", priceUSD: 618, url: "https://swappa.com/prices/imac-2021-24", approx: false },
    ],
  },
  {
    id: "imac-m3", category: "Mac", model: "iMac 24\" M3 (2023)", config: "8GB/256GB",
    releaseYear: 2023, lastMajorOSYear: 2030, securityEndYear: 2032,
    supportConfidence: "estimated",
    supportNote: "",
    prices: [
      { vendor: "Mac of All Trades", priceUSD: 748, url: "https://www.macofalltrades.com/24-inch/", approx: true },
      { vendor: "Swappa (avg sale)", priceUSD: 791, url: "https://swappa.com/prices/imac-2023-24", approx: true },
    ],
  },
  {
    id: "imac-m4", category: "Mac", model: "iMac 24\" M4 (2024)", config: "16GB/256GB",
    releaseYear: 2024, lastMajorOSYear: 2031, securityEndYear: 2033,
    supportConfidence: "estimated",
    supportNote: "",
    prices: [
      { vendor: "Swappa", priceUSD: 1131, url: "https://swappa.com/prices/imac-2024-24", approx: false },
    ],
  },

  // ============ Apple Watch ============
  {
    id: "watch-se-2", category: "Watch", model: "Apple Watch SE 2", config: "40mm GPS",
    releaseYear: 2022, lastMajorOSYear: 2025, securityEndYear: 2027,
    supportConfidence: "confirmed",
    supportNote: "Dropped from watchOS 27 at WWDC 2026 — watchOS 26 is its final major version.",
    prices: [
      { vendor: "Swappa", priceUSD: 93, url: "https://swappa.com/listings/apple-watch-se-2nd-gen-40mm", approx: false },
      { vendor: "Walmart Restored", priceUSD: 119, url: "https://www.walmart.com/ip/Restored-Apple-Watch-SE-2nd-Gen-GPS-40mm-Midnight-Aluminum-Case-with-Midnight-Sport-Band-S-M-Refurbished/2746592252", approx: false },
    ],
  },
  {
    id: "watch-s7", category: "Watch", model: "Apple Watch Series 7", config: "45mm GPS",
    releaseYear: 2021, lastMajorOSYear: 2025, securityEndYear: 2027,
    supportConfidence: "confirmed",
    supportNote: "Dropped from watchOS 27 at WWDC 2026 — watchOS 26 is its final major version.",
    prices: [
      { vendor: "Swappa", priceUSD: 103, url: "https://swappa.com/listings/apple-watch-series-7-45mm", approx: false },
      { vendor: "Walmart Restored", priceUSD: 130, url: "https://www.walmart.com/ip/Restored-Apple-Watch-Series-7-GPS-45mm-Midnight-Aluminum-Case-with-Midnight-Sport-Band-MKN53LL-A-Refurbished/187912383", approx: false },
    ],
  },
  {
    id: "watch-s8", category: "Watch", model: "Apple Watch Series 8", config: "45mm GPS",
    releaseYear: 2022, lastMajorOSYear: 2025, securityEndYear: 2027,
    supportConfidence: "confirmed",
    supportNote: "Dropped from watchOS 27 at WWDC 2026 — watchOS 26 is its final major version.",
    prices: [
      { vendor: "Walmart Restored", priceUSD: 123, url: "https://www.walmart.com/ip/Restored-Apple-Watch-Gen-8-Series-8-45mm-Midnight-Aluminum-Midnight-Sport-Band-MNUL3LL-A-Refurbished/1298710665", approx: false },
      { vendor: "Swappa", priceUSD: 148, url: "https://swappa.com/listings/apple-watch-series-8-45mm", approx: false },
    ],
  },
  {
    id: "watch-s9", category: "Watch", model: "Apple Watch Series 9", config: "45mm GPS",
    releaseYear: 2023, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "Kept in watchOS 27 — the S9 chip is the new support floor.",
    prices: [
      { vendor: "Swappa", priceUSD: 180, url: "https://swappa.com/listings/apple-watch-series-9-45mm", approx: false },
      { vendor: "Walmart Restored", priceUSD: 188, url: "https://www.walmart.com/ip/Restored-Apple-Watch-Series-9-with-Blood-Oxygen-GPS-45mm-Sport-Band-Alum-Case-Midnight-MR9A3LL-A/5171678525", approx: false },
    ],
  },
  {
    id: "watch-s10", category: "Watch", model: "Apple Watch Series 10", config: "46mm GPS",
    releaseYear: 2024, lastMajorOSYear: 2029, securityEndYear: 2031,
    supportConfidence: "estimated",
    supportNote: "S10 chip is near-identical to S9; could be dropped with the S9 group.",
    prices: [
      { vendor: "Swappa", priceUSD: 188, url: "https://swappa.com/listings/apple-watch-series-10-46mm", approx: false },
      { vendor: "Walmart Restored", priceUSD: 218, url: "https://www.walmart.com/ip/Restored-Apple-Watch-Series-10-GPS-46MM-Jet-Black-Aluminium-Case-with-Black-Sport-Band-S-M-Band-Refurbished/15315603397", approx: false },
      { vendor: "Apple Refurbished (GPS+Cell)", priceUSD: 409, url: "https://www.apple.com/shop/refurbished/watch", approx: false },
    ],
  },
  {
    id: "watch-ultra-1", category: "Watch", model: "Apple Watch Ultra 1", config: "49mm GPS+Cell",
    releaseYear: 2022, lastMajorOSYear: 2025, securityEndYear: 2027,
    supportConfidence: "confirmed",
    supportNote: "Dropped from watchOS 27 at WWDC 2026 despite the $799 launch price.",
    prices: [
      { vendor: "Swappa", priceUSD: 232, url: "https://swappa.com/listings/apple-watch-ultra", approx: false },
      { vendor: "Walmart Restored", priceUSD: 300, url: "https://www.walmart.com/ip/Restored-Apple-Watch-Ultra-GPS-Cellular-49mm-Smart-Watch-w-Rugged-Titanium-Case-Midnight-Ocean-Band-Refurbished/3672705602", approx: false },
    ],
  },
  {
    id: "watch-ultra-2", category: "Watch", model: "Apple Watch Ultra 2", config: "49mm GPS+Cell",
    releaseYear: 2023, lastMajorOSYear: 2028, securityEndYear: 2030,
    supportConfidence: "estimated",
    supportNote: "Kept in watchOS 27 (S9 chip); likely tracks Series 9.",
    prices: [
      { vendor: "Swappa", priceUSD: 339, url: "https://swappa.com/listings/apple-watch-ultra-2-49mm", approx: false },
      { vendor: "Walmart Restored", priceUSD: 394, url: "https://www.walmart.com/ip/Restored-Apple-Watch-Ultra-2-GPS-Cellular-49mm-Titanium-Case-with-Blue-Ocean-Band-Refurbished-Like-New/5311594967", approx: false },
      { vendor: "Apple Refurbished", priceUSD: 589, url: "https://www.apple.com/shop/refurbished/watch/apple-watch-ultra-2", approx: false },
    ],
  },
];
