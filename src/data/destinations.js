const imageUrl = (photoId) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1100&q=78`;

export const destinations = [
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    flag: "🇮🇩",
    image: imageUrl("photo-1537996194471-e657df975ab4"),
    imageAlt: "A Balinese temple framed by tropical greenery",
    rating: "4.9",
    category: "Island life",
    tags: ["Island life", "Culture"],
    mood: "Temple mornings, green rice terraces, and slow afternoons by the sea.",
    intro:
      "Move between Ubud's creative heart, sacred temples, and the island's varied coastline. Bali rewards an unhurried pace and a little curiosity.",
    highlights: [
      { name: "Uluwatu Temple", detail: "Clifftop views above the Indian Ocean." },
      { name: "Tanah Lot", detail: "A sea temple set on a rocky outcrop." },
      { name: "Jatiluwih", detail: "A sweeping landscape of rice terraces." },
      { name: "Ubud", detail: "Art, markets, and a lush inland setting." },
    ],
    transport: {
      summary:
        "A local driver is useful for longer island days. In towns, use licensed ride-hailing or walk short distances; allow extra time between regions.",
      modes: ["Driver", "Ride-hailing", "Walking"],
    },
    meals: [
      { name: "Nasi campur", detail: "Rice with a mix of Balinese sides." },
      { name: "Sate lilit", detail: "Minced, spiced fish or chicken satay." },
      { name: "Ayam betutu", detail: "Chicken slow-cooked with fragrant spices." },
    ],
    officialLinks: [
      { label: "Bali travel guide", href: "https://www.indonesia.travel/id/en/destination/bali-nusa-tenggara/bali" },
      { label: "Getting around", href: "https://www.indonesia.travel/gb/en/destination/bali-nusa-tenggara/bali/bali" },
    ],
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    flag: "🇯🇵",
    image: imageUrl("photo-1493976040374-85c8e12f0c0e"),
    imageAlt: "A traditional lane in Kyoto, Japan",
    rating: "4.9",
    category: "Culture",
    tags: ["Culture", "City escape"],
    mood: "Lantern-lit lanes, quiet gardens, and a deep sense of history.",
    intro:
      "Kyoto is best explored by neighborhood: pair temple visits with time for tea, small shops, and the city’s distinctive seasonal cooking.",
    highlights: [
      { name: "Fushimi Inari Taisha", detail: "A hillside shrine with vermilion gates." },
      { name: "Kiyomizu-dera", detail: "A historic temple in the Higashiyama hills." },
      { name: "Arashiyama", detail: "Bamboo groves and riverside scenery." },
      { name: "Gion", detail: "Historic streets, teahouses, and small lanes." },
    ],
    transport: {
      summary:
        "Use trains and the subway for longer hops, then walk or take a bus for the final stretch. Check current route and pass details before you go.",
      modes: ["Train", "Subway", "Bus", "Walking"],
    },
    meals: [
      { name: "Yudofu", detail: "Gentle tofu hot pot, especially suited to cool days." },
      { name: "Yuba", detail: "Delicate soy-milk skin served in many styles." },
      { name: "Nishin soba", detail: "Buckwheat noodles with sweet-simmered herring." },
    ],
    officialLinks: [
      { label: "Kyoto travel guide", href: "https://www.kyoto.travel/en/" },
      { label: "Transport and local food", href: "https://www.kyoto.travel/en/getting-around/" },
      { label: "Kyoto food guide", href: "https://www.kyoto.travel/en/food-and-drink/" },
    ],
  },
  {
    id: "amalfi",
    name: "Amalfi Coast",
    country: "Italy",
    flag: "🇮🇹",
    image: imageUrl("photo-1533105079780-92b9be482077"),
    imageAlt: "Colorful homes above the blue water of the Amalfi Coast",
    rating: "4.8",
    category: "Coast & sea",
    tags: ["Coast & sea", "Food"],
    mood: "Pastel villages, lemon groves, and bright water along the coast.",
    intro:
      "Take the coastline slowly: choose a town as your base, leave room for long meals, and enjoy the views between villages by land or sea.",
    highlights: [
      { name: "Positano", detail: "A steep village cascading toward the sea." },
      { name: "Amalfi", detail: "A lively harbor town with a historic center." },
      { name: "Ravello", detail: "Hilltop gardens and wide coastal views." },
      { name: "Path of the Gods", detail: "A celebrated walking route above the coast." },
    ],
    transport: {
      summary:
        "SITA buses connect coastal towns; ferries can be a scenic alternative when operating. Services and schedules vary by season and conditions.",
      modes: ["Bus", "Seasonal ferry", "Walking"],
    },
    meals: [
      { name: "Scialatielli ai frutti di mare", detail: "Fresh pasta with seafood." },
      { name: "Delizia al limone", detail: "A soft dessert scented with local lemons." },
      { name: "Colatura di alici", detail: "A savory anchovy seasoning from the coast." },
    ],
    officialLinks: [
      { label: "Visit Amalfi", href: "https://www.visitamalfi.info/en/" },
      { label: "Transport and arrival", href: "https://www.visitamalfi.info/en/getting-there/" },
    ],
  },
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    flag: "🇬🇷",
    image: imageUrl("photo-1570077188670-e3a8d69ac5ff"),
    imageAlt: "Whitewashed houses overlooking the Santorini caldera",
    rating: "4.9",
    category: "Island life",
    tags: ["Island life", "Coast & sea"],
    mood: "Caldera walks, volcanic shorelines, and long evenings in the Aegean light.",
    intro:
      "Look beyond the sunset viewpoints: explore the island's volcanic landscape, village lanes, and distinctive produce at a relaxed pace.",
    highlights: [
      { name: "Oia", detail: "A hillside village of narrow lanes and caldera views." },
      { name: "Fira", detail: "The island capital, set along the caldera rim." },
      { name: "Akrotiri", detail: "An archaeological site preserving an ancient settlement." },
      { name: "Red Beach", detail: "A dramatic shoreline beneath red volcanic cliffs." },
    ],
    transport: {
      summary:
        "Local buses link the main villages and beaches. Ferries connect the island with other Cyclades stops; check live routes and timetables for your dates.",
      modes: ["Bus", "Ferry", "Walking"],
    },
    meals: [
      { name: "Tomatokeftedes", detail: "Crisp fritters made with local tomatoes." },
      { name: "Fava", detail: "A smooth split-pea purée, often served warm." },
      { name: "White aubergine", detail: "A local variety used in island dishes." },
    ],
    officialLinks: [
      { label: "Visit Greece: Santorini", href: "https://www.visitgreece.gr/en/islands/cyclades/santorini/" },
    ],
  },
];

export const destinationCategories = [
  "All places",
  "Island life",
  "Culture",
  "Coast & sea",
];
