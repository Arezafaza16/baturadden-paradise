export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  color?: string;
  description: string;
  details: string[];
  price?: string;
  image?: string;
}

export interface PackageItem {
  id: string;
  title: string;
  category: "Recommended" | "Adventure" | "Business";
  description: string;
  longDescription: string;
  price: string;
  priceRaw: string;
  priceUnit: string;
  image: string;
  badgeColor: string;
  features: string[];
  includes: string[];
  itinerary: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "paket_tour",
    title: "Tour Packages",
    icon: "map",
    description: "Integrated tour packages around the main destinations of Baturraden.",
    details: [
      "Entry tickets to all main destinations",
      "Professional local tour guide",
      "Comfortable & clean AC transportation",
      "Traditional Banyumasan buffet lunch",
      "Standard travel documentation"
    ]
  },
  {
    id: "jeep_adventure",
    title: "Jeep Adventure",
    icon: "directions_car",
    description: "Off-road sensation through the steep trails of Mount Slamet forest.",
    details: [
      "Prime 4x4 Jeep rental",
      "Experienced & licensed off-road driver",
      "Fuel & trail retributions",
      "Safety gear (helmets & guards)",
      "Action documentation in extreme spots"
    ]
  },
  {
    id: "gathering",
    title: "Gathering",
    icon: "groups",
    description: "Togetherness event for institutions, schools, or extended families.",
    details: [
      "Outdoor/semi-outdoor venue choices",
      "Audio equipment & basic stage",
      "Interactive MC (Master of Ceremony)",
      "Premium buffet & coffee break menu",
      "Custom event banner / backdrop"
    ]
  },
  {
    id: "fun_game",
    title: "Fun Game",
    icon: "sports_esports",
    description: "Interactive chemistry & fun team building that refreshes the mind.",
    details: [
      "Professional Game Master (instructor)",
      "Complete game equipment & props",
      "Educational-entertaining game scenarios",
      "Mini trophies / rewards for winners",
      "Powerful sound system in the field area"
    ]
  },
  {
    id: "tubing",
    title: "Tubing",
    icon: "kayaking",
    description: "Rafting down the swift flow of mountain rivers using inner tubes.",
    details: [
      "Special safety-standard tubing rings",
      "Life jackets & helmets",
      "Rescue instructor team",
      "Local transportation from finish to start",
      "Warm drinks after activity"
    ]
  },
  {
    id: "paintball",
    title: "Paintball",
    icon: "target",
    description: "Adrenaline-fueled tactical combat simulation in an open-air arena.",
    details: [
      "Semi-automatic paintball marker weapons",
      "Full face masks (goggles) & combat uniforms",
      "50 standard paint bullets per person",
      "Referees & tactical instructors",
      "Free cold mineral water during the game"
    ]
  },
  {
    id: "dokumentasi",
    title: "Documentation",
    icon: "photo_camera",
    description: "Capture magic moments using professional photographers & drones.",
    details: [
      "Professional photographers & videographers",
      "High-resolution aerial (Drone) shooting",
      "Cinematic video editing (social media ready)",
      "Full-resolution photo cloud link delivery",
      "Group photo session at featured landscape spots"
    ]
  },
  {
    id: "penginapan",
    title: "Lodging",
    icon: "hotel",
    description: "Recommendations for beautiful hotels, villas, or glamping.",
    details: [
      "Close access to main Baturraden destinations",
      "Direct scenic view of mountain slopes",
      "Hot water facilities, fast Wi-Fi",
      "Local/national breakfast choices",
      "Group/extended family room types available"
    ]
  },
  {
    id: "kuliner",
    title: "Culinary",
    icon: "restaurant",
    description: "Authentic taste of Banyumas spices, hot mendoan, & hot tea.",
    details: [
      "Romantic dinner or group buffet",
      "Legendary Banyumas crispy mendoan menu",
      "Prepared pecak fish, secret grilled carp",
      "Aesthetic village restaurant atmosphere by the river",
      "Fresh young coconut ice straight from the tree"
    ]
  },
  {
    id: "more_service",
    title: "More Services",
    icon: "add_circle",
    description: "Custom Package & Chat CS",
    details: [""]
  }
];

export const PACKAGES: PackageItem[] = [
  {
    id: "exclusive_highland",
    title: "Exclusive Highland",
    category: "Recommended",
    description: "Exclusive overnight experience and private tour to the best spots on the slopes of Slamet.",
    longDescription: "A premium holiday package specially designed for your comfort and extraordinary impression in Baturraden. Offering a luxury stay experience in modern glamping, surrounded by thin mountain mist and beautiful panoramas of Mount Slamet slopes. Equipped with a private adventure using selected Jeep units.",
    price: "Rp 1.750.000",
    priceRaw: "1750000",
    priceUnit: "/pax",
    image: "/exclusive_highland.png",
    badgeColor: "bg-moss-accent",
    features: [
      "Luxury Glamping Stay",
      "Private Jeep Tour",
      "Premium Full Board Meals"
    ],
    includes: [
      "1 Night Luxury Glamping Accommodation",
      "Private Jeep & Licensed Driver Rental",
      "Breakfast, lunch, and dinner (Full Board)",
      "Entry tickets to all highland destinations",
      "Aerial photo documentation (drone)"
    ],
    itinerary: [
      "09:00 - Exclusive pickup & welcome in Baturraden",
      "10:00 - Relaxing trip along the pine forest to Glamour Camp/Resort",
      "12:00 - Luxury lunch session with Indonesian dishes",
      "14:00 - Luxury Glamping check-in & relaxing leisure time",
      "16:00 - Private Jeep Tour hunting for mountain sunset",
      "19:00 - Romantic dinner with a warm bonfire atmosphere",
      "Next Day - Warm breakfast & check-out"
    ]
  },
  {
    id: "ja_long",
    title: "Slamet Peak Foothills (Long Track)",
    category: "Adventure",
    description: "Total deep exploration along the mountain wilderness river and reaching the foothills of Mount Slamet.",
    longDescription: "The longest and most exciting off-road adventure through the lush wilderness forest on the slopes of Mount Slamet. Offering an exclusive route rarely touched by the public, crossing natural river flows from clear mountain springs, and adrenaline-challenging trails ready to test your courage.",
    price: "Rp 650.000",
    priceRaw: "650000",
    priceUnit: "/pax",
    image: "/jeep_adventure_long.png",
    badgeColor: "bg-river-blue",
    features: [
      "Long Offroad Track",
      "Reliable & Experienced Driver",
      "Lunch in the Middle of the Forest"
    ],
    includes: [
      "Prime 4x4 Jeep Unit Rental for Long Track",
      "Licensed off-road driver & insurance",
      "Buffet lunch with traditional village dishes by the river",
      "Protected forest path retribution ticket",
      "Complete safety gear (protective helmet, vest)"
    ],
    itinerary: [
      "08:00 - Gather at Jeep Adventure Baturraden basecamp",
      "08:30 - Safety briefing & putting on safety equipment",
      "09:00 - Start long route adventure along the lush pine forest",
      "10:30 - Off-road crossing extreme muddy and rocky paths",
      "12:00 - Relaxing break, warm traditional lunch by the river",
      "13:30 - Continue challenging route to the boundary of Mount Slamet foothills",
      "15:30 - Return to basecamp & distribution of original digital documentation"
    ]
  },
  {
    id: "gt_corporate",
    title: "Corporate Team Bonding",
    category: "Business",
    description: "Team character building program with exciting outbound activities in a cool mountain atmosphere.",
    longDescription: "A professional custom package ideal for improving collaboration, leadership, and communication of your company team. Combining interactive team building concepts with the cool mountain nature of Baturraden. Perfect for government agencies, private companies, schools, or large community groups.",
    price: "Rp 180.000",
    priceRaw: "180000",
    priceUnit: "/pax",
    image: "/corporate_gathering.png",
    badgeColor: "bg-forest-deep",
    features: [
      "Team Outbound Facilitator",
      "Spacious Meeting Hall",
      "Classic Buffet Lunch"
    ],
    includes: [
      "Experienced Game Master & Facilitator Team",
      "Private outbound area / open field rental",
      "Special Indonesian buffet lunch",
      "Custom welcome banner / backdrop",
      "Provision of Sound System & complete game equipment"
    ],
    itinerary: [
      "08:30 - Participants gather at outdoor venue / main field",
      "09:00 - Opening session, interactive ice breaking for group formation",
      "10:00 - Fun Games session prompting teamwork, cooperation & leadership",
      "12:00 - Delicious buffet lunch session together",
      "13:30 - Reflection session on team togetherness values and game evaluation",
      "14:30 - Group photo session at the main banner & awards presentation",
      "15:00 - Distribution of exclusive souvenirs & closing of the event"
    ]
  }
];
