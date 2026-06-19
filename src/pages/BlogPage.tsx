import React, { useState } from "react";

interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
  views: string;
  tag: string;
}

const ALL_POSTS: BlogPost[] = [
  {
    id: "curug_bayan",
    title: "A Complete Guide to Exploring Curug Bayan in the Dry Season",
    category: "Baturraden Tourism",
    excerpt: "Although the water discharge decreases, the clarity of the water at Curug Bayan reaches its peak during the dry season. Discover our best tips for your visit this week.",
    content: `Curug Bayan is one of the most accessible waterfall destinations in the Baturraden area. Unlike most other waterfalls that require tiring trekking, Curug Bayan is located very close to the main highway and parking area.

During the dry season, many tourists think the beauty of Curug Bayan fades. In fact, it is during this period that the water becomes crystal clear, without mud or river runoff sediment from upstream that is usually carried during the rainy season. The depth of the natural pool at the foot of the waterfall tends to be stable and is very safe for children and families who want to swim and relax while enjoying the cool air of Mt. Slamet's slopes.

Best Visiting Tips:
1. Come in the Morning: The morning sunlight piercing through the lush trees produces a dramatic crystal water glow effect that is great for photography.
2. Taste Riverside Culinary: After swimming, stop by local stalls by the waterfall to enjoy warm traditional Banyumas mendoan with traditional chili soy sauce.
3. Keep the Environment Clean: Always dispose of trash in the designated places to maintain the sustainability of Baturraden's natural park ecosystem for mutual comfort.`,
    image: "/tirta_alam.png",
    date: "Oct 12, 2024",
    author: "Admin InfoBaturraden",
    readTime: "5 Min Read",
    views: "2.4k Views",
    tag: "Featured Story"
  },
  {
    id: "villa_gathering",
    title: "5 Best Villas in Baturraden for Large Family Gatherings",
    category: "Baturraden Tourism",
    excerpt: "Choosing accommodation for large groups requires precision. We summarize the 5 villas with private pools and the best BBQ areas this year.",
    content: `Planning a large family holiday or corporate gathering requires accommodation choices that are not only spacious but also have interactive facilities. Baturraden presents a line of premium villas that combine traditional-modern architecture with charming mountain landscapes.

The main facilities to consider when choosing a gathering villa are the existence of an outdoor communal area large enough to accommodate all members, a stone grill facility for evening BBQ parties, and adequate self-catering kitchen support.

Here is the sequence of villa types we recommend for you:
1. Villa Pinus Indah: Surrounded by shady pine trees with a warm mountain water swimming pool.
2. Royal Villa Baturetno: Aesthetic classic, presenting a scenic landscape view of Purwokerto city from a height.
3. Green Valley Resort & Villa: Equipped with a mini hall ideal for team gathering activities, interactive games, and karaoke.
4. Villa Oemah Kayu: High-quality teak wood construction with child-friendly design and a family-friendly playground.
5. Serenity Hills Executive: Features a panoramic yoga deck and an intimate circular bonfire area.`,
    image: "/exclusive_highland.png",
    date: "Oct 8, 2024",
    author: "Rendi Saputra",
    readTime: "8 Min Read",
    views: "1.2k Views",
    tag: "Accommodation Guide"
  },
  {
    id: "kuliner_malam",
    title: "Night Culinary Tours in Purwokerto That You Must Try",
    category: "Culinary",
    excerpt: "From warm mendoan to legendary sroto, explore the authentic flavors of Banyumas at sunset.",
    content: `As the Purwokerto sky darkens, the fragrant aroma of traditional spices begins to waft along the corners of the city. Banyumasan culinary is famous for its savory peanut sauce spices and the legendary mendoan fritters served piping hot straight from the boiling oil.

One of the most famous night culinary destinations is in the GOR Satria Purwokerto area & along Jenderal Soedirman Street. Various creative snacks to heavy meals are ready to pamper the taste buds of salty and savory lovers.

Must-Have Evening Snacks & Dishes:
- Sroto Sokaraja Lama: Savory soto broth combined with special peanut spices and crushed crispy tempeh / sweet fried getuk.
- Tempe Mendoan Kriuk: Wide tempeh coated with chive-infused flour, half-cooked (mendo) and enjoyed with sweet and spicy bird's eye chili soy sauce.
- Wedang Ronde Hangat: Perfect to accompany the cool, breezy nights of Baturraden's mountains.`,
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=600",
    date: "Oct 5, 2024",
    author: "Rani Handayani",
    readTime: "6 Min Read",
    views: "980 Views",
    tag: "Night Culinary"
  },
  {
    id: "packing_list",
    title: "Packing List: What Do You Need to Bring to Baturraden?",
    category: "Travel Tips",
    excerpt: "Mountain weather can be highly unpredictable. Make sure these essential items are in your backpack.",
    content: `Visiting high areas on the slopes of Mt. Slamet presents extraordinary tranquility, but extreme weather changes from bright sunshine to thick wet fog can deceive novice tourists. To keep your vacation uninterrupted, careful gear preparation is key.

High humidity in the mountains requires you to bring spare clothes that absorb sweat easily during the day but are thick enough to protect from cold gusts at night.

Must-Have Items in Your Backpack:
- Windbreaker Jacket / Sweatshirt: Protects against morning dew and cold night temperatures that can drop to 16°C.
- Compact Raincoat / Foldable Umbrella: Mountain drizzle often comes suddenly.
- Anti-slip Mountain Sandals: Highly necessary when visiting slippery rocky spots around waterfalls.
- Personal Medicines: Especially for those prone to motion sickness when traversing Baturraden's winding, romantic routes.`,
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=600",
    date: "Oct 1, 2024",
    author: "Teguh Wibowo",
    readTime: "4 Min Read",
    views: "750 Views",
    tag: "Travel Tips"
  },
  {
    id: "festival_budaya",
    title: "Banyumas Cultural Festival Schedule for Year-End 2024",
    category: "Banyumas Event",
    excerpt: "Don't miss the excitement of Grebeg Suran and other traditional art festivals next month.",
    content: `Banyumas Regency is not only rich in mountain natural charm, but also has noble cultural traditions deeply rooted in society. Every year-end, the tourism office works together with local indigenous communities to regularly hold spectacular art performances that invite the admiration of foreign tourists.

This series of events combines the sacredness of traditional rituals with the joy of traditional folk parties. 

Here is a list of events you shouldn't miss:
1. Grebeg Suran Baturraden: Carnival of harvest gunungan around the main tourist site as a symbol of thanksgiving for the fertility of the land on the slopes of Mt. Slamet.
2. Purwokerto Kentongan Festival: A parade of thousands of Banyumasan bamboo percussion musicians presenting high-energy rhythms combined with graceful dances.
3. Traditional Lengger Lanang Performance: A high-value Banyumas classical dance exhibition full of spiritual messages and historical struggles of the ancestors.`,
    image: "/banyumas_heritage.png",
    date: "Sep 25, 2024",
    author: "Disparbud Banyumas",
    readTime: "7 Min Read",
    views: "1.5k Views",
    tag: "Banyumas Event"
  }
];

// Trending / Populer Sidebar Items
const TRENDING_POSTS = [
  {
    id: "tiket_masuk_terbaru",
    title: "Latest Lokawisata Baturraden Entrance Ticket Prices 2024",
    category: "Baturraden Tourism",
    image: "/tirta_alam.png",
    content: "Get the most complete information regarding the latest official Lokawisata Baturraden retribution rates this year. Domestic tourists are charged Rp 25,000 for regular weekdays and Rp 30,000 for national holiday seasons. This rate already includes access to the children's pool, mountain glass bridge, and certain outdoor playground areas."
  },
  {
    id: "offroad_aman_hujan",
    title: "Safety Tips for Offroad Jeep Adventure During the Rainy Season",
    category: "Travel Tips",
    image: "/jeep_adventure_long.png",
    content: "Navigating the lush wilderness in the rainy season offers its own satisfaction thanks to the much more extreme and slippery mud trails. Make sure you hire a licensed, certified operator that provides standard helmets, double safety belts, emergency tire pull ropes, and backup drivers who are proficient at reading changes in river water discharge."
  },
  {
    id: "spot_the_village",
    title: "Instagrammable Photo Spots at The Village Purwokerto",
    category: "Baturraden Tourism",
    image: "/riverside_picnic.png",
    content: "The Village Purwokerto features replicas of iconic rural European architecture surrounded by a romantic artificial lake and a beautiful arched bridge. Some featured spots you shouldn't miss include the classic Dutch Windmill House, the vintage rowboat rental area, and the charming purple lavender flower garden courtyard."
  }
];

export function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState<string | null>(null); // Detail view item ID
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Filter posts based on user action
  const filteredPosts = ALL_POSTS.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
    }
  };

  // Detailed blog view
  if (activeTab) {
    const fullPost =
      ALL_POSTS.find((p) => p.id === activeTab) ||
      TRENDING_POSTS.find((p) => p.id === activeTab);

    if (fullPost) {
      return (
        <div className="w-full bg-surface min-h-screen pt-32 pb-20 px-4 md:px-margin-desktop max-w-max-width mx-auto">
          {/* Back Action */}
          <button
            onClick={() => {
              setActiveTab(null);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mb-8 flex items-center gap-2 text-river-blue hover:text-forest-deep font-bold transition-colors text-sm bg-white shadow-sm border border-outline-variant/10 px-4 py-2.5 rounded-full cursor-pointer focus:outline-none"
          >
            <span className="material-symbols-outlined text-[16px] font-bold">arrow_back</span>
            Back to Blog List
          </button>

          {/* Details visual container */}
          <article className="bg-white rounded-3xl overflow-hidden border border-outline-variant/15 shadow-sm max-w-4xl mx-auto text-left">
            <div className="relative h-[250px] sm:h-[400px]">
              <img
                alt={fullPost.title}
                className="w-full h-full object-cover"
                src={fullPost.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block px-3 py-1 bg-moss-accent text-white rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                  {"tag" in fullPost ? (fullPost as any).tag || fullPost.category : fullPost.category}
                </span>
                <h1 className="font-display-lg text-xl sm:text-3xl md:text-4xl text-white font-bold leading-tight text-shadow-sm">
                  {fullPost.title}
                </h1>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              {"readTime" in fullPost && (
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-mountain-gray border-b border-gray-100 pb-4">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-river-blue">calendar_today</span>
                    {(fullPost as any).date}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-river-blue">person</span>
                    {(fullPost as any).author}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-river-blue">schedule</span>
                    {(fullPost as any).readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm text-river-blue">visibility</span>
                    {(fullPost as any).views}
                  </span>
                </div>
              )}

              <div className="text-mountain-gray leading-relaxed text-sm sm:text-base space-y-4 whitespace-pre-line font-body-md">
                {"content" in fullPost ? fullPost.content : (fullPost as any).excerpt}
              </div>

              {/* Extra banner */}
              <div className="mt-8 p-6 bg-river-blue/5 rounded-2xl border border-river-blue/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-left">
                  <h4 className="font-bold text-forest-deep text-sm sm:text-base mb-1">Interested in Exploring the Beauty of Baturraden?</h4>
                  <p className="text-xs text-mountain-gray">Contact Paradise Planner to plan your best dream holiday itinerary.</p>
                </div>
                <a
                  href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Hello Baturraden Paradise, I just read the article "${fullPost.title}" and I am interested in booking a tour package to this destination.`)}`}
                  target="_blank"
                  className="bg-forest-deep hover:bg-moss-accent text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <span className="material-symbols-outlined text-sm">chat</span>
                  Inquiry via WhatsApp
                </a>
              </div>
            </div>
          </article>
        </div>
      );
    }
  }

  // Feature Hero Post is the first element
  const featuredPost = ALL_POSTS[0];

  return (
    <div className="w-full bg-surface min-h-screen">
      <main className="pt-32 pb-20">
        {/* Hero Featured Section */}
        <section className="max-w-max-width mx-auto px-4 md:px-margin-desktop mb-16">
          <div
            onClick={() => {
              setActiveTab(featuredPost.id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="relative w-full h-[350px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer"
          >
            <img
              alt={featuredPost.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src={featuredPost.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-12 text-left">
              <span className="inline-block px-4 py-1 bg-moss-accent text-mist-white rounded-full font-label-md text-label-md mb-4 w-fit">
                {featuredPost.tag}
              </span>
              <h1 className="font-display-lg text-lg sm:text-3xl md:text-5xl text-mist-white mb-4 max-w-3xl text-shadow-sm leading-tight font-bold">
                {featuredPost.title}
              </h1>
              <p className="text-mist-white/80 font-body-lg text-xs sm:text-sm md:text-base mb-6 max-w-2xl line-clamp-2">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-4 text-mist-white/70 font-label-md text-xs">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {featuredPost.date}
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">person</span>
                  {featuredPost.author}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="max-w-max-width mx-auto px-4 md:px-margin-desktop mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/10">
            <div className="relative w-full md:w-96 text-left">
              <input
                className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-river-blue transition-[box-shadow] duration-200 font-body-md text-sm outline-none"
                placeholder="Search articles..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-mountain-gray">
                search
              </span>
            </div>
            <div className="flex flex-wrap gap-2 justify-center md:justify-end">
              {["All", "Baturraden Tourism", "Ticket Prices", "Culinary", "Banyumas Event"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-label-md text-xs font-semibold cursor-pointer transition-colors ${
                    selectedCategory === cat
                      ? "bg-forest-deep text-mist-white"
                      : "bg-surface-container-high text-on-surface hover:bg-forest-deep hover:text-mist-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Style Grid Articles */}
        <section className="max-w-max-width mx-auto px-4 md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Main Article Left Columns */}
          <div className="md:col-span-8 space-y-10">
            {filteredPosts.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-outline-variant/10 text-center">
                <span className="material-symbols-outlined text-4xl text-mountain-gray/50 mb-3">search_off</span>
                <p className="text-mountain-gray font-bold">No articles match your search.</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  className="mt-4 bg-river-blue text-white px-5 py-2 rounded-xl text-xs font-bold"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              filteredPosts
                .filter((p) => p.id !== "curug_bayan") // Skip featured post if viewing default list
                .slice(0, 1) // Bento main post gets featured size
                .map((post) => (
                  <article
                    key={post.id}
                    onClick={() => {
                      setActiveTab(post.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="group cursor-pointer text-left"
                  >
                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
                      <img
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        src={post.image}
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-river-blue/80 backdrop-blur-md text-mist-white rounded-lg font-label-md text-[12px] font-bold">
                          {post.tag}
                        </span>
                      </div>
                    </div>
                    <h2 className="font-headline-lg text-2xl font-bold text-forest-deep group-hover:text-river-blue transition-colors mb-3">
                      {post.title}
                    </h2>
                    <p className="text-mountain-gray font-body-md text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-mountain-gray/60 font-label-md text-[12px] font-bold">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">schedule</span> {post.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">visibility</span> {post.views}
                      </span>
                    </div>
                  </article>
                ))
            )}
          </div>

          {/* Sidebar / Trending Right Columns */}
          <aside className="md:col-span-4 space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/10 text-left">
              <h3 className="font-headline-md text-lg text-forest-deep font-bold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-river-blue">trending_up</span> Trending This Week
              </h3>
              <div className="space-y-6">
                {TRENDING_POSTS.map((pop) => (
                  <div
                    key={pop.id}
                    onClick={() => {
                      setActiveTab(pop.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="flex gap-4 group cursor-pointer text-left"
                  >
                    <div className="w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                      <img
                        alt={pop.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        src={pop.image}
                      />
                    </div>
                    <div>
                      <h4 className="font-label-md text-[13px] font-bold text-forest-deep leading-snug group-hover:text-river-blue transition-colors line-clamp-2">
                        {pop.title}
                      </h4>
                      <p className="text-[11px] text-mountain-gray mt-1 font-semibold">{pop.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter Side Panel */}
            <div className="bg-forest-deep p-8 rounded-2xl text-mist-white relative overflow-hidden text-left">
              <div className="relative z-10">
                <h3 className="font-headline-md font-bold text-lg mb-4 text-white">Adventure Newsletter</h3>
                <p className="text-mist-white/70 font-body-md text-xs sm:text-sm mb-6 leading-relaxed">
                  Get promotional tour packages info and latest event updates directly to your email.
                </p>
                {newsletterSubscribed ? (
                  <div className="bg-white/10 border border-white/20 rounded-xl p-4 text-center">
                    <span className="material-symbols-outlined text-golden-accent text-2xl mb-1">verified</span>
                    <p className="text-xs font-bold text-white">Thank you for subscribing!</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <input
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-sm text-mist-white placeholder-mist-white/50 focus:bg-white/20 outline-none transition-[background-color,border-color] duration-200"
                      placeholder="Email Address"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                    />
                    <button className="w-full py-3 bg-moss-accent text-mist-white rounded-xl font-label-md text-xs font-bold hover:bg-white hover:text-forest-deep transition-[background-color,color] duration-200 cursor-pointer">
                      Subscribe Now
                    </button>
                  </form>
                )}
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-river-blue/20 rounded-full blur-3xl"></div>
            </div>
          </aside>
        </section>

        {/* Secondary Grid Articles */}
        <section className="max-w-max-width mx-auto px-4 md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left">
          {ALL_POSTS.slice(2).map((post) => (
            <article
              key={post.id}
              onClick={() => {
                setActiveTab(post.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <img
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={post.image}
                />
              </div>
              <span className="text-river-blue font-label-md text-[12px] uppercase tracking-wider mb-2 block font-extrabold">
                {post.category}
              </span>
              <h3 className="font-headline-md text-lg text-forest-deep leading-tight group-hover:text-river-blue transition-colors mb-2 font-bold line-clamp-2">
                {post.title}
              </h3>
              <p className="text-mountain-gray font-body-md text-sm line-clamp-2">
                {post.excerpt}
              </p>
            </article>
          ))}
        </section>

        {/* Pagination Section */}
        <section className="max-w-max-width mx-auto px-4 md:px-margin-desktop mt-16 flex justify-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/20 text-mountain-gray hover:bg-forest-deep hover:text-mist-white transition-[background-color,color] duration-200 cursor-pointer">
            <span className="material-symbols-outlined text-base">chevron_left</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-forest-deep text-mist-white font-label-md font-bold">
            1
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/20 text-mountain-gray hover:bg-forest-deep hover:text-mist-white transition-[background-color,color] duration-200 font-label-md font-bold cursor-pointer">
            2
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/20 text-mountain-gray hover:bg-forest-deep hover:text-mist-white transition-[background-color,color] duration-200 font-label-md font-bold cursor-pointer">
            3
          </button>
          <span className="w-10 h-10 flex items-center justify-center text-mountain-gray font-semibold">...</span>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/20 text-mountain-gray hover:bg-forest-deep hover:text-mist-white transition-[background-color,color] duration-200 font-label-md font-bold cursor-pointer">
            12
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant/20 text-mountain-gray hover:bg-forest-deep hover:text-mist-white transition-[background-color,color] duration-200 cursor-pointer">
            <span className="material-symbols-outlined text-base">chevron_right</span>
          </button>
        </section>
      </main>
    </div>
  );
}
