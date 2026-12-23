/*
  WORKS DATA — edit this file to change the works on the site.

  title / subtitle / category / year / description : text shown on the Works page
  cover  : the main image on the Works page
  images : everything shown on the work's own page, in order (jpg, png or mp4).
           Write { src: "...", center: true } to show an image smaller and centred on desktop.
           Write { src: "...mp4", sound: true } for a video with sound: clicking it turns the sound on/off.
           Write { src: "...", third: true } to show pieces three per row.
  thumb  : small copy of the main image; the home screen shows these
*/
window.WORKS = [
  {
    title: "CELADON",
    subtitle: "The Kingfisher Color of Korea",
    category: "Editorial Design",
    cover: "works/celadon/cover-bookmark.jpg", // main image on the Works page
    thumb: "works/celadon/thumb/cover-bookmark.jpg", // small copy of the main image, used on the home screen
    tools: "Illustrator, InDesign, Photoshop, Generative AI", // programs used, shown at the top of the work page
    year: "2026",
    description:
      "CELADON is a 16-page color study of Goryeo celadon, the green-glazed ceramic made in Korea from 918 to 1392. The book opens with a line from Xu Jing, a Song envoy who wrote in 1123 that the people of Goryeo called the color \"kingfisher.\" Its three chapters follow the color from the kiln to its history and to where it shows up today. Because the glaze shifts from blue to olive depending on how much iron it holds, the book brings that range into one green, set with charcoal gray and a single typeface, Neue Haas Grotesk. Hangul letters drawn in the style of the Hunminjeongeum sit behind the English text as texture and give the pages a traditional Korean feel.",
    images: [
      "works/celadon/cover-bookmark.jpg",
      "works/celadon/book-reel-web.mp4",
      "works/celadon/overview.jpg",
      "works/celadon/spread-02-03.jpg",
      "works/celadon/spread-04-05.jpg",
      "works/celadon/spread-06-07.jpg",
      "works/celadon/spread-08-09.jpg",
      "works/celadon/spread-14-15.jpg",
      "works/celadon/spread-16-17.jpg",
      { src: "works/celadon/bookmark-design.jpg", center: true }, // shown smaller and centred on desktop
      "works/celadon/bookmark.jpg",
      { src: "works/celadon/keyring.png", center: true },
      "works/celadon/window-motion-web.mp4",
      "works/celadon/tshirt-1.jpg",
      { src: "works/celadon/tshirt-2.jpg", center: true },
      "works/celadon/beanie-1.jpg",
      "works/celadon/beanie-2.jpg",
      "works/celadon/shoppingbag-1.jpg",
      "works/celadon/shoppingbag-2.jpg",
    ],
  },
  {
    title: "Christmas, with a Korean Accent",
    subtitle: "",
    category: "Seasonal Graphics",
    cover: "works/christmas/snow-motion-web.mp4",
    thumb: "works/christmas/thumb/snow-motion-still.jpg", // still frame from the video
    tools: "Illustrator, Photoshop, Generative AI",
    year: "2026",
    description:
      "Christmas is the same everywhere, and in Korea people even say it in English: Merry Christmas is written 메리 크리스마스, and Santa's Ho Ho Ho becomes 호호호. This series keeps Christmas as it is and gives it a Korean accent. On the wrapping paper the Hangul 호 and the Latin HO share one sound, on a postcard they fall together as snow, and the tree is hung with Korean objects: a lucky pouch, a wrapping cloth, a fan and a kite. Gifts in Korea are traditionally wrapped in bojagi, so here Christmas itself is wrapped the Korean way, in four colors: cherry, moss, cream and charcoal.",
    images: [
      { src: "works/christmas/snow-motion-web.mp4", sound: true }, // click to hear it
      "works/christmas/scene.jpg",
      "works/christmas/wrapping-paper.jpg",
      "works/christmas/wrapping-mockup-1.jpg",
      "works/christmas/wrapping-mockup-2.jpg",
      "works/christmas/artboard-1.png",
      "works/christmas/artboard-2.png",
      "works/christmas/artboard-3.png",
      "works/christmas/postcard-fronts.jpg",
      "works/christmas/postcard-1.jpg",
      "works/christmas/postcard-2.jpg",
      "works/christmas/postcard-1-front.jpg",
      "works/christmas/postcard-1-back.jpg",
      "works/christmas/postcard-2-front.jpg",
      "works/christmas/postcard-2-back.jpg",
      "works/christmas/postcard-flat-1.png",
      "works/christmas/postcard-flat-2.png",
      "works/christmas/postcard-flat-3.png",
      "works/christmas/postcard-flat-4.png",
      "works/christmas/design-elements.jpg",
      "works/christmas/ornaments-bojagi-fan-kite.png",
      { src: "works/christmas/ornaments-tassels.png", center: true },
      "works/christmas/hoodie-1.jpg",
      "works/christmas/hoodie-2.jpg",
      "works/christmas/hoodie-3.jpg",
      "works/christmas/hoodie-back-1.jpg",
      "works/christmas/hoodie-back-2.jpg",
    ],
  },
  {
    title: "FLEXO",
    subtitle: "",
    category: "Brand Identity",
    cover: "works/flexo/main.jpg",
    thumb: "works/flexo/thumb/main.jpg",
    tools: "Figma, Generative AI",
    year: "2026",
    description:
      "Flexo is a gym community brand that puts beginners into crews of four, so no one has to keep going alone. Every crew has one or two experienced lifters who help the others with their form and routines and keep them motivated. A member's crew history stays on their account, so it moves with them to a new city or country. The identity comes from a direction called Crew of Four: a split X icon, an Ethnocentric wordmark and the Volt Energy palette. It appears on the homepage, in print and in a social campaign.",
    images: [
      "works/flexo/main.jpg",
      "works/flexo/logo-grid.png",
      "works/flexo/logo.png",
      "works/flexo/app-icons.png",
      "works/flexo/color-palette.png",
      "works/flexo/typography.png",
      "works/flexo/poster-series.jpg",
      { src: "works/flexo/poster-motion-web.mp4", center: true },
      "works/flexo/business-card.png?v=2",
      "works/flexo/letterhead.png?v=2",
      "works/flexo/social-stories.jpg",
      "works/flexo/app-screens.png",
      "works/flexo/components.png",
      "works/flexo/app-mockup.jpg",
      "works/flexo/app-mockup-motion-web.mp4",
      "works/flexo/prototype-walkthrough-web.mp4",
    ],
  },
  {
    title: "Hinge",
    subtitle: "Print & Guerrilla Campaign",
    category: "Advertising",
    cover: "works/hinge/cover.jpg",
    thumb: "works/hinge/thumb/poster-cups.jpg?v=2",
    tools: "Illustrator, Generative AI",
    year: "2026",
    // short: brand identity + one line on the work (user's choice for ad pieces)
    description:
      "Hinge is the dating app designed to be deleted, made for relationships that last. Posters and subway-stair guerrilla ads set it against casual dating.",
    images: [
      "works/hinge/poster-cups.jpg",
      "works/hinge/poster-chair.jpg",
      "works/hinge/poster-umbrella.jpg",
      { src: "works/hinge/guerrilla-check-phone.jpg", third: true },
      { src: "works/hinge/guerrilla-goodnight-keep-going.jpg", third: true },
      { src: "works/hinge/guerrilla-goodnight-look-back.jpg", third: true },
    ],
  },
  {
    title: "Zippo",
    subtitle: "Guerrilla Ad",
    category: "Advertising",
    cover: "works/zippo/cover.jpg",
    thumb: "works/zippo/thumb/column.jpg?v=2",
    tools: "Illustrator, Generative AI",
    year: "2026",
    // short: brand identity + one line on the work (user's choice for ad pieces)
    description:
      "Zippo lighters are made to last a lifetime, backed by one promise: \"It works or we fix it free.\" A sidewalk column of used disposable lighters says the rest: every one of these was cheaper.",
    images: [
      "works/zippo/column.jpg",
    ],
  },
];
