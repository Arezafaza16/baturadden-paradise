import React, { useState } from "react";
import { ServiceItem } from "../data";

interface SubPackage {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  duration: string;
  description: string;
  inclusions: string[];
  price: string;
  badgeBg: string;
  image: string;
}

// 1. Jeep Adventure Packages
const JEEP_PACKAGES: SubPackage[] = [
  {
    id: "ja_short",
    title: "Jeep Fun Safari (Short Track)",
    category: "short",
    categoryLabel: "Short Track",
    duration: "2 - 3 Hours",
    description: "Exciting adventure across the edge of Baturraden pine forest, perfect for beginners and families.",
    inclusions: [
      "Prime 4x4 Jeep Unit Rental",
      "Licensed Offroad Driver",
      "Fuel & Forest Trail Entry Ticket",
      "Basic First Aid Kit"
    ],
    price: "Rp 350.000",
    badgeBg: "bg-river-blue",
    image: "/jeep_adventure_short.png"
  },
  {
    id: "ja_medium",
    title: "Jungle Crossing (Medium Track)",
    category: "medium",
    categoryLabel: "Medium Track",
    duration: "3 - 4 Hours",
    description: "Navigating steep rocky and muddy terrain on the slopes of Limpakuwus hill that gets your heart pumping.",
    inclusions: [
      "Extreme Muddy Terrain",
      "4x4 Jeep Rental + Offroad Driver",
      "A Cup of Warm Coffee & Mendoan",
      "Insurance & Safety Gear"
    ],
    price: "Rp 450.000",
    badgeBg: "bg-moss-accent",
    image: "/jeep_adventure_medium.png"
  },
  {
    id: "ja_long",
    title: "Slamet Peak Foothills (Long Track)",
    category: "long",
    categoryLabel: "Long Track",
    duration: "5 - 6 Hours",
    description: "Total deep exploration along the mountain wilderness river and reaching the foothills of Mt. Slamet.",
    inclusions: [
      "Exclusive Route at the Foothills of Mt. Slamet",
      "Lunch in the Middle of the Forest",
      "DSLR Video & Pro Drone Documentation",
      "Official Adventurer Certificate"
    ],
    price: "Rp 650.000",
    badgeBg: "bg-forest-deep",
    image: "/jeep_adventure_long.png"
  }
];

// 2. Gathering
const GATHERING_PACKAGES: SubPackage[] = [
  {
    id: "gt_corporate",
    title: "Corporate Team Bonding",
    category: "corporate",
    categoryLabel: "Corporate",
    duration: "1 Day",
    description: "Team character building program with exciting outbound activities in a cool mountain atmosphere.",
    inclusions: [
      "Experienced Lead Facilitator",
      "Spacious Meeting Hall & Sound System",
      "Classic Buffet Lunch",
      "Custom Virtual Banner / Backdrop"
    ],
    price: "Rp 180.000",
    badgeBg: "bg-river-blue",
    image: "/corporate_gathering.png"
  },
  {
    id: "gt_family",
    title: "Family Fun Gathering & Picnic",
    category: "family",
    categoryLabel: "Family",
    duration: "1 Day",
    description: "Relaxing event with extended family with light entertainment, fun games, and traditional dishes.",
    inclusions: [
      "Private Garden Area Rental",
      "Fun Games for All Ages",
      "Accompanying Acoustic Singer",
      "Traditional Lunch & Coconut Water"
    ],
    price: "Rp 150.000",
    badgeBg: "bg-moss-accent",
    image: "/family_gathering.png"
  }
];

// 3. Fun Game
const FUNGAME_PACKAGES: SubPackage[] = [
  {
    id: "fg_team",
    title: "Strategic Team Building",
    category: "team-building",
    categoryLabel: "Team Building",
    duration: "3 Hours",
    description: "Tactical games sharpening communication teamwork, problem solving, and leadership.",
    inclusions: [
      "Game Master & Lead Instructor",
      "Complete Game Equipment",
      "Mini Trophy for Winners",
      "Cold Mineral Water During Games"
    ],
    price: "Rp 90.000",
    badgeBg: "bg-river-blue",
    image: "/strategic_team_building.png"
  },
  {
    id: "fg_outbound",
    title: "Refreshing Fun Outbound",
    category: "outbound",
    categoryLabel: "Outbound",
    duration: "4 Hours",
    description: "Leisurely running, dexterity tests, and joyful competition that bring people closer.",
    inclusions: [
      "Relaxed Educational Game Scenarios",
      "Coffee Break with Traditional Snacks",
      "Team Achievement Certificate",
      "Standard Event Photo Documentation"
    ],
    price: "Rp 120.000",
    badgeBg: "bg-moss-accent",
    image: "/refreshing_outbound.png"
  }
];

// 4. Tubing
const TUBING_PACKAGES: SubPackage[] = [
  {
    id: "tb_beginner",
    title: "Rainbow River Tubing (Beginner)",
    category: "beginner",
    categoryLabel: "Beginner",
    duration: "1.5 Hours",
    description: "Calm river flow friendly for children and families. Very fresh and fun.",
    inclusions: [
      "Special Tubing Ring, Helmet & Life Jacket",
      "Rescue Team Standby",
      "A Cup of Warm Ginger Tea After Activity",
      "Round-trip Local Transportation to Start Point"
    ],
    price: "Rp 85.000",
    badgeBg: "bg-river-blue",
    image: "/river_tubing_beginner.png"
  },
  {
    id: "tb_expert",
    title: "Canyon Tubing Rapids (Expert)",
    category: "expert",
    categoryLabel: "Challenging",
    duration: "3 Hours",
    description: "Rafting through narrow canyons with swift river flows and natural rock obstacles of Mt. Slamet.",
    inclusions: [
      "Professional Grade River Rapids",
      "Certified Special Instructor",
      "Lunch & Fresh Young Coconut",
      "Waterproof Camera Documentation"
    ],
    price: "Rp 140.000",
    badgeBg: "bg-moss-accent",
    image: "/river_tubing_expert.png"
  }
];

// 5. Paintball
const PAINTBALL_PACKAGES: SubPackage[] = [
  {
    id: "pb_recruit",
    title: "Paintball Recruit Package",
    category: "recruit",
    categoryLabel: "Recruit",
    duration: "2 Hours",
    description: "Standard battle concept to test aiming agility and defensive tactics.",
    inclusions: [
      "Pro Paintball Marker Gun",
      "50 Paintball Pellets",
      "Military Uniform & Protective Goggles",
      "Referee Match Leader"
    ],
    price: "Rp 90.000",
    badgeBg: "bg-river-blue",
    image: "/paintball_recruit.png"
  },
  {
    id: "pb_commando",
    title: "Paintball Commando Blitz",
    category: "commando",
    categoryLabel: "Commando",
    duration: "3 Hours",
    description: "Long-duration battle with capture-the-flag scenarios, guerrilla tactics, and extra bullets.",
    inclusions: [
      "100 Paintball Pellets",
      "Battle Royale / Capture Flag Scenario",
      "Free Flow Cold Mineral Water",
      "Battle Documentation Download Link"
    ],
    price: "Rp 150.000",
    badgeBg: "bg-moss-accent",
    image: "/paintball_commando.png"
  }
];

// 6. Dokumentasi
const DOKUMENTASI_PACKAGES: SubPackage[] = [
  {
    id: "doc_standard",
    title: "Standard Event Photography",
    category: "photo",
    categoryLabel: "Photography",
    duration: "Full Day",
    description: "High-resolution photo coverage active throughout your tour agenda.",
    inclusions: [
      "1 Professional Photographer",
      "Latest DSLR / Mirrorless Camera",
      "Google Drive Cloud Download Link",
      "Complete Premium Color Editing"
    ],
    price: "Rp 550.000",
    badgeBg: "bg-river-blue",
    image: "/photography_standard.png"
  },
  {
    id: "doc_premium",
    title: "High-End Video & Aerial (Drone)",
    category: "video",
    categoryLabel: "Cinematic Video",
    duration: "Full Day",
    description: "Majestic aerial view capture using DJI Drone pro and social-media-ready video editing.",
    inclusions: [
      "1 Videographer + Official Drone Pilot",
      "Social Media Reels Video (1 Minute)",
      "Atmosphere Processing & Grading Voiceover",
      "Complete Raw Master Files Saved"
    ],
    price: "Rp 1.500.000",
    badgeBg: "bg-moss-accent",
    image: "/photography_premium.png"
  }
];

// 7. Penginapan
const PENGINAPAN_PACKAGES: SubPackage[] = [
  {
    id: "ph_glamp",
    title: "Pine Hills Luxury Glamping",
    category: "glamping",
    categoryLabel: "Glamping",
    duration: "1 Night",
    description: "Starlit luxury camping with comfort on par with a luxury hotel bed.",
    inclusions: [
      "Thick King/Queen Size Mattress",
      "Private Hot Water Bathroom",
      "Classic Fried Rice Breakfast",
      "Shared Bonfire Facility"
    ],
    price: "Rp 650.000",
    badgeBg: "bg-river-blue",
    image: "/exclusive_highland.png"
  },
  {
    id: "ph_villa",
    title: "Riverside Private Villa (3 BR)",
    category: "villa",
    categoryLabel: "Private Villa",
    duration: "1 Night",
    description: "Private villa made of teak wood with mountain views and direct access to cold river water.",
    inclusions: [
      "3 Bedrooms with AC",
      "Kitchen and BBQ Grill",
      "River Access / Backyard",
      "Maximum Capacity up to 10 Pax"
    ],
    price: "Rp 1.500.000",
    badgeBg: "bg-moss-accent",
    image: "/riverside_picnic.png"
  }
];

// 8. Kuliner
const KULINER_PACKAGES: SubPackage[] = [
  {
    id: "kl_mendoan",
    title: "Traditional Mendoan Platter",
    category: "snack",
    categoryLabel: "Snack",
    duration: "1 Session",
    description: "Jumbo mendoan half-cooked (mendo) coated with fragrant scallions & bird's eye chili soy sauce.",
    inclusions: [
      "3 Pieces of Large Hot Mendoan",
      "Typical Banyumas Chili Soy Sauce",
      "A Cup of Warm Rock Sugar Tea"
    ],
    price: "Rp 25.000",
    badgeBg: "bg-river-blue",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "kl_liwet",
    title: "Nasi Liwet & Grilled Carp Buffet",
    category: "buffet",
    categoryLabel: "Heavy Meals",
    duration: "Buffet",
    description: "Premium lunch on banana leaves in a hut by the rice fields, serving tender fresh carp.",
    inclusions: [
      "Village Claypot Spiced Nasi Liwet",
      "Grilled Carp with Secret Spicy Chili Sauce",
      "Fresh Raw Vegetables & Sayur Asem",
      "Whole Fresh Young Coconut Ice"
    ],
    price: "Rp 75.000",
    badgeBg: "bg-moss-accent",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600"
  }
];

// Mapping helper to retrieve appropriate configuration based on service ID
function getServiceConfig(serviceId: string): {
  packages: SubPackage[];
  heroTitle: string;
  heroDesc: string;
  pills: { id: string; label: string }[];
} {
  switch (serviceId) {
    case "jeep_adventure":
      return {
        packages: JEEP_PACKAGES,
        heroTitle: "Jeep Offroad Adventure",
        heroDesc: "Test your courage and release adrenaline through the lush wilderness of Mt. Slamet's jungle with a rugged fleet.",
        pills: [
          { id: "all", label: "All Tracks" },
          { id: "short", label: "Short" },
          { id: "medium", label: "Medium" },
          { id: "long", label: "Extreme" }
        ]
      };
    case "gathering":
      return {
        packages: GATHERING_PACKAGES,
        heroTitle: "Gathering & Outbound Event",
        heroDesc: "Design unforgettable togetherness moments for your company, community, or extended family reunion.",
        pills: [
          { id: "all", label: "All Events" },
          { id: "corporate", label: "Corporate" },
          { id: "family", label: "Family" }
        ]
      };
    case "fun_game":
      return {
        packages: FUNGAME_PACKAGES,
        heroTitle: "Interactive Fun Games",
        heroDesc: "Break the ice and build team chemistry with a variety of fun, educational outdoor games.",
        pills: [
          { id: "all", label: "All Games" },
          { id: "team-building", label: "Team Building" },
          { id: "outbound", label: "Outbound" }
        ]
      };
    case "tubing":
      return {
        packages: TUBING_PACKAGES,
        heroTitle: "River Tubing Adventure",
        heroDesc: "Conquer the wild rapids of clear, cool mountain rivers with specialized double-security tubing rings.",
        pills: [
          { id: "all", label: "All Levels" },
          { id: "beginner", label: "Beginner" },
          { id: "expert", label: "Challenging" }
        ]
      };
    case "paintball":
      return {
        packages: PAINTBALL_PACKAGES,
        heroTitle: "Tactical Paintball Arena",
        heroDesc: "Test your tactical sharpness, teamwork, and integrated military scenarios in a shaded open-air battlefield.",
        pills: [
          { id: "all", label: "All Packages" },
          { id: "recruit", label: "Recruit (50)" },
          { id: "commando", label: "Commando (100)" }
        ]
      };
    case "dokumentasi":
      return {
        packages: DOKUMENTASI_PACKAGES,
        heroTitle: "Cinematic Documentation",
        heroDesc: "Capture every smile, laugh, and extreme adventure through the lens of professional photographers & aerial drone pilots.",
        pills: [
          { id: "all", label: "All Coverage" },
          { id: "photo", label: "Photography" },
          { id: "video", label: "Cinematic" }
        ]
      };
    case "penginapan":
      return {
        packages: PENGINAPAN_PACKAGES,
        heroTitle: "Lodging & Cozy Woods Rooms",
        heroDesc: "Enjoy the cool mountain silence of the night in your choice of modern glamping or private villas on the slopes of Mt. Slamet.",
        pills: [
          { id: "all", label: "All Rooms" },
          { id: "glamping", label: "Glamping" },
          { id: "villa", label: "Villa" }
        ]
      };
    case "kuliner":
      return {
        packages: KULINER_PACKAGES,
        heroTitle: "Authentic Banyumasan Culinary",
        heroDesc: "Pamper your palate with the taste of hot Banyumas mendoan, banana-leaf grilled carp, & brewed rock sugar tea.",
        pills: [
          { id: "all", label: "All Menus" },
          { id: "snack", label: "Snack" },
          { id: "buffet", label: "Heavy Meals" }
        ]
      };
    default:
      return {
        packages: [],
        heroTitle: "Tourism Services",
        heroDesc: "Complete selection of the best adventures around Baturraden area.",
        pills: [{ id: "all", label: "All" }]
      };
  }
}

interface ServicePageProps {
  service: ServiceItem;
  onBack: () => void;
  onPackageClick?: (pkg: any) => void;
}

export function ServicePage({ service, onBack, onPackageClick }: ServicePageProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Custom live builder state for "more_service"
  const [numGuests, setNumGuests] = useState<number>(10);
  const [selectedActivities, setSelectedActivities] = useState<string[]>(["Sightseeing Tour"]);
  const [cateringType, setCateringType] = useState<string>("Traditional Buffet");
  const [lodgingSelection, setLodgingSelection] = useState<string>("None");
  const [clientName, setClientName] = useState<string>("");
  const [clientNotes, setClientNotes] = useState<string>("");

  const isMoreService = service.id === "more_service";
  const { packages, heroTitle, heroDesc, pills } = getServiceConfig(service.id);

  // Filter package options
  const filteredPackages = packages.filter((pkg) => {
    if (activeCategory === "all") return true;
    return pkg.category === activeCategory;
  });

  // Calculate Estimation Live for More Services
  const calculateEstimate = () => {
    let pricePerPax = 0;
    selectedActivities.forEach((act) => {
      if (act === "Sightseeing Tour") pricePerPax += 150000;
      if (act === "Jeep Offroad") pricePerPax += 120000; // Per Pax estimate
      if (act === "River Tubing") pricePerPax += 95000;
      if (act === "Paintball Battle") pricePerPax += 90000;
      if (act === "Outbound Fun Games") pricePerPax += 85000;
    });

    if (cateringType === "Traditional Buffet") pricePerPax += 65000;
    if (cateringType === "BBQ & Roasted Lamb") pricePerPax += 150000;
    if (cateringType === "Practical Box Rice") pricePerPax += 35000;

    let flatLodgingPrice = 0;
    if (lodgingSelection === "Glamping Luxury") flatLodgingPrice = 650000 * Math.ceil(numGuests / 2); // 2 pax per tent
    if (lodgingSelection === "Private Riverside Villa") flatLodgingPrice = 1500000 * Math.ceil(numGuests / 10); // 10 pax per villa

    const activityCateringTotal = pricePerPax * numGuests;
    return activityCateringTotal + flatLodgingPrice;
  };

  const formatEstimate = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(val);
  };

  // Inquiry generators
  const handleInquiry = (pkg: SubPackage) => {
    const phoneNumber = "6281234567890";
    const message = `Hello Baturraden Paradise, I am very interested in booking for a group. Service: ${service.title}\n*Option Name:* ${pkg.title}\n*Category:* ${pkg.categoryLabel}\n*Duration:* ${pkg.duration}\n*Price:* ${pkg.price}/pax or unit\n\nPlease provide quota details, best available dates, and instructions for official offers. Thank you!`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleCustomInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = "6281234567890";
    const estimatedCost = calculateEstimate();
    const message = `Hello Baturraden Paradise, I would like to submit a Custom Itinerary design:\n\n*Name:* ${clientName || "Guest"}\n*Participants:* ${numGuests} Pax\n*Activities:* ${selectedActivities.join(", ")}\n*Catering Type:* ${cateringType}\n*Accommodation:* ${lodgingSelection}\n*Additional Notes:* ${clientNotes || "-"}\n\n*Estimated Cost:* ${formatEstimate(estimatedCost)}\n\nPlease contact me back to review the itinerary and official price. Thank you!`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const toggleActivity = (act: string) => {
    if (selectedActivities.includes(act)) {
      setSelectedActivities(selectedActivities.filter((a) => a !== act));
    } else {
      setSelectedActivities([...selectedActivities, act]);
    }
  };

  return (
    <div className="w-full bg-surface min-h-[80vh]">
      {/* Floating Side Quick Action is rendered globally, so we focus on main wrapper layout */}
      <main className="pt-32 pb-20 px-4 md:px-margin-desktop max-w-max-width mx-auto">
        
        {/* Simple elegant Back Button with styling consistent with top tier layout */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-river-blue hover:text-forest-deep font-bold transition-colors text-sm bg-white shadow-sm border border-outline-variant/10 px-4 py-2.5 rounded-full cursor-pointer focus:outline-none"
        >
          <span className="material-symbols-outlined text-[16px] font-bold">arrow_back</span>
          Back to Home
        </button>

        {/* Dynamic Header / Hero Section based on selected ID */}
        <section className="mb-16 text-left">
          <h1 className="font-display-lg text-[40px] md:text-display-lg text-forest-deep mb-4 font-bold leading-tight">
            {heroTitle}
          </h1>
          <p className="font-body-lg text-mountain-gray max-w-2xl leading-relaxed font-normal">
            {heroDesc}
          </p>
        </section>

        {/* Render interactive customizer ONLY for More Services */}
        {isMoreService ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-6 text-left">
            
            {/* Custom Builder Form */}
            <form onSubmit={handleCustomInquirySubmit} className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-sm space-y-6">
              <h3 className="font-headline-md text-xl text-forest-deep font-bold border-b border-gray-100 pb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-river-blue text-2xl">construction</span>
                Custom Itinerary Builder
              </h3>

              {/* Client Name Input */}
              <div>
                <label className="block text-xs font-bold text-mountain-gray uppercase tracking-wider mb-2">Full Name / Institution</label>
                <input
                  type="text"
                  required
                  placeholder="Example: John Doe (Jayatama Corp)"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 placeholder-gray-400 text-sm focus:border-river-blue focus:ring-1 focus:ring-river-blue outline-none"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>

              {/* Slider Guest Volume */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-mountain-gray uppercase tracking-wider">Number of Participants (Pax)</label>
                  <span className="bg-river-blue/10 text-river-blue text-xs font-bold px-3 py-1 rounded-full">{numGuests} People</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="150"
                  step="5"
                  className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-river-blue"
                  value={numGuests}
                  onChange={(e) => setNumGuests(parseInt(e.target.value))}
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-semibold mt-1">
                  <span>Min: 5 Pax</span>
                  <span>Max: 150+ Pax</span>
                </div>
              </div>

              {/* Selection Checkbox Activities */}
              <div>
                <label className="block text-xs font-bold text-mountain-gray uppercase tracking-wider mb-3">Adventure Activities</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Sightseeing Tour",
                    "Jeep Offroad",
                    "River Tubing",
                    "Paintball Battle",
                    "Outbound Fun Games"
                  ].map((act) => {
                    const checked = selectedActivities.includes(act);
                    return (
                      <div
                        key={act}
                        onClick={() => toggleActivity(act)}
                        className={`p-3.5 border rounded-xl flex items-center gap-3 cursor-pointer transition-[background-color,border-color,color] duration-200 select-none ${
                          checked
                            ? "border-river-blue bg-river-blue/5 text-river-blue font-bold font-semibold"
                            : "border-gray-200 hover:border-river-blue text-mountain-gray"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px] shrink-0">
                          {checked ? "check_box" : "check_box_outline_blank"}
                        </span>
                        <span className="text-xs">{act}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selection Catering dropdown */}
              <div>
                <label className="block text-xs font-bold text-mountain-gray uppercase tracking-wider mb-2">Catering / Meal Options</label>
                <select
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-river-blue outline-none cursor-pointer"
                  value={cateringType}
                  onChange={(e) => setCateringType(e.target.value)}
                >
                  <option value="Traditional Buffet">Traditional Banyumasan Buffet (Rp 65.000/pax)</option>
                  <option value="BBQ & Roasted Lamb">Outdoor BBQ & Roasted Lamb (Rp 150.000/pax)</option>
                  <option value="Practical Box Rice">Practical Lunch Box (Rp 35,000/pax)</option>
                  <option value="None">No Catering / Bring Own</option>
                </select>
              </div>

              {/* Accommodation Option */}
              <div>
                <label className="block text-xs font-bold text-mountain-gray uppercase tracking-wider mb-2">Accommodation Type (Optional)</label>
                <select
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-river-blue outline-none cursor-pointer"
                  value={lodgingSelection}
                  onChange={(e) => setLodgingSelection(e.target.value)}
                >
                  <option value="None">One Day Tour Only (No Lodging)</option>
                  <option value="Glamping Luxury">Luxury Glamping Tent (Pine Hills - Max 2 Pax)</option>
                  <option value="Private Riverside Villa">Private Wooden Riverside Villa (Max 10 Pax)</option>
                </select>
              </div>

              {/* Notes Area */}
              <div>
                <label className="block text-xs font-bold text-mountain-gray uppercase tracking-wider mb-2">Additional Custom Notes</label>
                <textarea
                  rows={3}
                  placeholder="Write down if you need Purwokerto station pickup, stage decoration, event MC, etc."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-river-blue outline-none placeholder-gray-400"
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-forest-deep hover:bg-moss-accent text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-[background-color,transform,box-shadow] duration-200 shadow cursor-pointer text-sm"
              >
                <span className="material-symbols-outlined">chat</span>
                Submit Proposal &amp; Inquire via WA
              </button>
            </form>

            {/* Calculations Box Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-md space-y-6 sticky top-28">
                <span className="bg-river-blue h-[3px] w-12 rounded bg-river-blue block mb-2"></span>
                <span className="text-[10px] uppercase font-bold text-mountain-gray tracking-wider">Price Estimator</span>
                <h3 className="font-display-lg text-2xl font-bold text-forest-deep leading-tight">
                  Temporary Calculation
                </h3>
                
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2.5">
                    <span className="text-mountain-gray font-medium">Group Size:</span>
                    <span className="font-bold text-forest-deep">{numGuests} Pax</span>
                  </div>

                  <div className="flex justify-between items-start text-sm border-b border-gray-100 pb-2.5">
                    <span className="text-mountain-gray font-medium shrink-0">Selected Activities:</span>
                    <span className="font-semibold text-forest-deep text-right text-xs max-w-[180px] break-words">
                      {selectedActivities.join(", ") || "None selected"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2.5">
                    <span className="text-mountain-gray font-medium">Menu/Catering Option:</span>
                    <span className="font-semibold text-forest-deep text-xs">{cateringType}</span>
                  </div>

                  <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-2.5">
                    <span className="text-mountain-gray font-medium">Accommodation:</span>
                    <span className="font-bold text-forest-deep text-xs">{lodgingSelection !== "None" ? "Yes" : "No"}</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-4.5 rounded-xl border border-gray-100 text-left space-y-1">
                  <span className="text-[10px] text-mountain-gray block uppercase font-bold tracking-wider">Estimated Cost Range</span>
                  <span className="text-2xl md:text-3xl font-extrabold text-river-blue block">
                    {formatEstimate(calculateEstimate())}
                  </span>
                  <span className="text-[10px] text-mountain-gray block leading-relaxed pt-1 font-medium">
                    *This price is only a rough estimation. Our team will prepare a formal signed invoice complete with group discounts via chat.
                  </span>
                </div>
              </div>
            </div>
            
          </div>
        ) : (
          /* Generate standard structured Packages, styled strictly like PaketTourPage */
          <>
            {/* Filter System Pills */}
            <section className="mb-12 sticky top-20 z-30 py-4 bg-surface/95 backdrop-blur-sm border-b border-gray-100/30">
              <div className="flex flex-wrap items-center gap-4">
                {pills.map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => setActiveCategory(pill.id)}
                    className={`px-6 py-2 rounded-full font-label-md border-2 transition-[background-color,border-color,color] duration-200 cursor-pointer text-sm font-semibold focus:outline-none ${
                      activeCategory === pill.id
                        ? "border-forest-deep bg-forest-deep text-mist-white"
                        : "border-outline-variant text-mountain-gray hover:border-forest-deep"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Sub-package Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter" id="package-grid">
              {filteredPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => onPackageClick && onPackageClick(pkg)}
                  className="package-card group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-[box-shadow,transform] duration-300 border border-outline-variant/10 text-left flex flex-col justify-between cursor-pointer"
                  style={{ transform: "translateY(0px)" }}
                >
                  <div>
                    {/* Header Image Frame */}
                    <div className="relative h-64 overflow-hidden bg-gray-50">
                      <img
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        src={pkg.image}
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`${pkg.badgeBg} text-mist-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider`}>
                          {pkg.categoryLabel}
                        </span>
                      </div>
                    </div>

                    {/* Meta info & content in card body */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2 gap-2">
                        <h3 className="font-headline-md text-forest-deep text-lg font-bold my-0 leading-tight">
                          {pkg.title}
                        </h3>
                        <span className="flex items-center text-mountain-gray text-xs font-semibold whitespace-nowrap shrink-0 mt-0.5">
                          <span className="material-symbols-outlined text-sm mr-1">schedule</span> {pkg.duration}
                        </span>
                      </div>

                      <p className="text-mountain-gray text-sm mb-4 line-clamp-3 leading-relaxed">
                        {pkg.description}
                      </p>

                      <div className="space-y-2 mb-6">
                        {pkg.inclusions.map((inclusion, idx) => (
                          <div key={idx} className="flex items-center text-xs text-mountain-gray font-medium">
                            <span className="material-symbols-outlined text-[16px] mr-2 text-moss-accent font-bold">check_circle</span>
                            {inclusion}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing action section aligned base of card */}
                  <div className="p-6 pt-0">
                    <div className="flex flex-wrap items-center justify-between pt-4 border-t border-outline-variant/10 gap-2">
                      <div className="text-left">
                        <span className="text-[10px] text-mountain-gray block uppercase font-bold tracking-wider">Starting from</span>
                        <span className="font-bold text-river-blue text-sm sm:text-base">{pkg.price}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {onPackageClick && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onPackageClick(pkg);
                            }}
                            className="border border-river-blue/20 text-river-blue hover:bg-river-blue hover:text-white px-3.5 py-2 rounded-lg text-xs font-bold transition-[background-color,color,border-color] duration-200 cursor-pointer inline-flex items-center gap-1 focus:outline-none"
                          >
                            View Details
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInquiry(pkg);
                          }}
                          className="bg-forest-deep text-mist-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-moss-accent transition-colors cursor-pointer"
                        >
                          Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
