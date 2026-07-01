// frontend/src/app/(dashboard)/dashboard/[id]/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";

// Complete Local Architectural Index Matrix
const servicesDatabase: Record<string, {
  title: string;
  subtitle: string;
  tagline: string;
  icon: string;
  capacityStats: string;
  primaryImage: string;
  secondaryImage: string;
  summary: string;
  deepDescription: string;
  technicalSpecs: { label: string; value: string }[];
  operationalHighlights: string[];
}> = {
  // ==========================================
  // 15 CORE BASELINE LUXURY UTILITIES
  // ==========================================
  "rooms": {
    title: "Bespoke Bedrooms & Sanctuaries",
    subtitle: "Automated Circadian Havens",
    tagline: "Tailored luxury engineered around micro-climate and sleep telemetry metrics.",
    icon: "🛌",
    capacityStats: "48 Master Suites",
    primaryImage: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800",
    summary: "From minimalist Scandinavian retreats to classical imperial suites. Features smart automated environment profiles tailored to international circadian sleep patterns.",
    deepDescription: "Each sanctuary acts as a fully self-contained environmental unit. Soundproofed using advanced decoupled partition walls, these chambers feature real-time oxygenation metrics, smart motorized acoustic curtains, and custom posture-adaptive bedding configurations linked directly to the guest’s profile registry.",
    technicalSpecs: [
      { label: "Acoustic Rating", value: "STC 65 Max Isolation" },
      { label: "Environmental Control", value: "Crestron Integration Platforms" },
      { label: "Bedding Parameters", value: "Aero-Gel Adaptive Support Matrices" }
    ],
    operationalHighlights: [
      "Circadian light curves matching international time-zone adaptations",
      "Automated custom allergen air scrubbing filtration algorithms",
      "Hidden multi-zone audio speaker arrays tuned to restorative frequencies"
    ]
  },
  "restaurants": {
    title: "Gastronomy & Michelin Dining",
    subtitle: "High-Standard Culinary Laboratories",
    tagline: "Three master spaces delivering complex global culinary choreography.",
    icon: "🍽️",
    capacityStats: "3 Fine Dining Rooms",
    primaryImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800",
    summary: "Three signature dining spaces serving authenticated culinary delicacies alongside multi-linguistic Western and Eastern fusion menus designed by world-renowned chefs.",
    deepDescription: "Our dining environments are engineered around culinary exceptionalism. Every seating matrix offers independent acoustic control parameters alongside tailored shadow-casting downlights to enhance the aesthetic presentation of multi-course tasting sequences.",
    technicalSpecs: [
      { label: "Kitchen Class", value: "ISO-9 Clean Zone Technical Suite" },
      { label: "Cellar Index", value: "14,000 Rare Vintage Bottles" },
      { label: "Menu Cycles", value: "Quarterly Micro-Seasonal Adjustments" }
    ],
    operationalHighlights: [
      "Dedicated state-of-the-art temperature-zoned dry aging chambers",
      "Private chef table ports with live multi-angle overhead projection feeds",
      "Bespoke sommelier pairing flights customized per table preference"
    ]
  },
  "swimmingpools": {
    title: "Infinity Pool & Hydro Telemetry",
    subtitle: "Suspended Thermodynamic Channels",
    tagline: "Clean oceanic horizons engineered with automated temperature matching.",
    icon: "🏊",
    capacityStats: "Optimal 24°C Configuration",
    primaryImage: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800",
    summary: "Temperature-controlled thermal oceanic views monitored perfectly for premium hospitality standards. Includes adult-only cabanas and secure family splash zones.",
    deepDescription: "Suspended outward directly over our marine property edges, the central infinity pool uses advanced dual-stage copper-silver ionization filtration loops. Water temperatures adapt seamlessly to outdoor wind speeds and ambient air parameters to maximize guest comfort.",
    technicalSpecs: [
      { label: "Filtration Frequency", value: "100% Volume Cycle Every 90 Mins" },
      { label: "Structural Framing", value: "Monolithic Clear Structural Acrylic Panels" },
      { label: "Sanitization Style", value: "Chemical-Free Ionized Copper Array" }
    ],
    operationalHighlights: [
      "Underwater acoustic stereo arrays delivering ambient lo-fi soundscapes",
      "Private automated cabanas fitted with independent climate zones",
      "Integrated chemical-free solar thermal heating infrastructure grids"
    ]
  },
  "gym": {
    title: "Elite Fitness Kinetics Gym",
    subtitle: "Biometric Human Enhancement Suites",
    tagline: "State-of-the-art tracking equipment integrated with custom coaching analytics.",
    icon: "🏋️",
    capacityStats: "24/7 VIP Key Card Access",
    primaryImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800",
    summary: "State-of-the-art cardiovascular and weight infrastructure coupled with private multi-lingual wellness consultants and premium recovery layouts.",
    deepDescription: "An advanced performance platform utilizing automated load-adjusting training circuits, pneumatic posture telemetry modules, and fully oxygenated target workout zones to maintain premium physical efficiency throughout your stay.",
    technicalSpecs: [
      { label: "Equipment Suite", value: "Technogym Artis Ecosystem Linked" },
      { label: "Air Composition", value: "22% Enriched Oxygen Flow Channels" },
      { label: "Recovery Port", value: "Twin Dual-Compressor Cryo Chambers" }
    ],
    operationalHighlights: [
      "Real-time postural telemetry sensors giving direct vector feedback",
      "On-demand sports scientists and multi-language wellness professionals",
      "Integrated post-workout hydration diagnostic mixing labs"
    ]
  },
  "weddinghalls": {
    title: "Grand Wedding & Celebration Pavilions",
    subtitle: "Acoustically Perfect Banqueting Arenas",
    tagline: "Expansive high-volume banquet structures created for iconic milestones.",
    icon: "💍",
    capacityStats: "2 Master Pavilions",
    primaryImage: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800",
    summary: "Immersive multi-purpose banquet structures featuring state-of-the-art spatial acoustics, customizable floral layout logic, and premium media broadcast links.",
    deepDescription: "Our signature pavilions feature vast spans of uninhibited clear-sight layouts. Structural roof columns are pushed to outer walls, while custom automated ceiling tracks support complex weight configurations for floral arrays and multi-tier spatial lighting setups.",
    technicalSpecs: [
      { label: "Ceiling Clearance", value: "8.5 Meters Clear Working Height" },
      { label: "Audio Profile", value: "Meyer Sound Line Array Matrixing" },
      { label: "Power Infrastructure", value: "Dual Backup Generator Units Dedicated" }
    ],
    operationalHighlights: [
      "Automated dynamic privacy glass panels shifting opacity on demand",
      "Separate high-speed production pathways preventing main entry congestion",
      "Ultra-wide 4K laser projection spaces wrapped onto curved walls"
    ]
  },
  "kidsgardens": {
    title: "Botanical Kids Playing Gardens",
    subtitle: "Sensory Nature Play Preserves",
    tagline: "Shaded creative play fields carefully monitored by advanced tracking rings.",
    icon: "🧸",
    capacityStats: "12 Exploration Stations",
    primaryImage: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800",
    summary: "A secure, naturally shaded interactive play terrain managed by certified multi-lingual caretakers, sensory spaces, and safety boundary monitors.",
    deepDescription: "An outdoor ecosystem developed to encourage sensory discovery. Constructed entirely with rounded organic wood frameworks, the park includes misting micro-climate arrays to regulate temperatures, interactive water science steps, and fully soft safety zones.",
    technicalSpecs: [
      { label: "Safety Rating", value: "EN 1176 Premium Safety Compliant" },
      { label: "Staff Ratio", value: "1 Certified Educator per 3 Explorers" },
      { label: "Tracking Tech", value: "Encrypted Spatial Bluetooth Tracking Rings" }
    ],
    operationalHighlights: [
      "Creative mud kitchens and interactive bio-diversity labs",
      "Real-time geographic position telemetry provided to parent devices",
      "Fully shaded protective canvas canopies filtering 98% of harmful UV rays"
    ]
  },
  "cinemas": {
    title: "Private Cinematic Theater Rooms",
    subtitle: "Studio-Grade Dolby Atmos screening rooms",
    tagline: "Deep plush leather screening rooms offering an exceptional cinematic escape.",
    icon: "🎬",
    capacityStats: "3 Screen Formats Available",
    primaryImage: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800",
    summary: "Plush Dolby Atmos screen rooms supporting international premiere playbacks, multi-language subtitles, and vintage family movie marathons scheduled around the clock.",
    deepDescription: "Our cinema suites feature professional acoustics, utilizing high-density custom wall configurations to ensure perfect bass control. Equipped with ultra-high contrast laser projection displays, guests can request unique streaming options or private premiere files instantly.",
    technicalSpecs: [
      { label: "Projection Output", value: "Barco 4K Smart Laser Systems" },
      { label: "Audio Output", value: "64-Channel Configured Dolby Atmos Arrays" },
      { label: "Seating Platform", value: "Pneumatic Italian Full-Grain Recliners" }
    ],
    operationalHighlights: [
      "Custom acoustic isolation boxes ensuring absolute structural silence",
      "On-demand seat-side refreshment consoles managed via app panels",
      "Curated historical collections and international indie film indices"
    ]
  },
  "helipad": {
    title: "VIP Helipad & Sky Lounge Terminal",
    subtitle: "Aviation Infrastructure Hub",
    tagline: "Rapid, private air transit checkpoints avoiding standard arrival patterns.",
    icon: "🚁",
    capacityStats: "Dual Touchdown Pads",
    primaryImage: "https://images.unsplash.com/photo-1627564147735-4309a473e0fe?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1520437358207-3dbf5879f376?q=80&w=1200",
    summary: "Discreet and fast sky arrival orchestration for international dignitaries, corporate executives, and VIP guests prioritizing private transit corridors.",
    deepDescription: "Engineered to international commercial standards, our structural roof pads handle non-stop flight patterns smoothly. The helipad offers immediate passage down into private custom clearance corridors and luxury processing rooms.",
    technicalSpecs: [
      { label: "Weight Support", value: "Up to 12 Metric Tons Maximum Lift Capacity" },
      { label: "Lighting Array", value: "ICAO Standard Automated Night Landing Vectors" },
      { label: "Transit Window", value: "2 Minute Landing-to-Lounge Flow" }
    ],
    operationalHighlights: [
      "Direct structural elevator links bypassing central resort areas",
      "On-site refueling infrastructure and rapid support operations",
      "Sound-damped arrival lounge offering instant customs verification"
    ]
  },
  "yacht-charter": {
    title: "Private Ocean-Line Jet Yacht Charter",
    subtitle: "Bespoke Blue-Water Fleet Operations",
    tagline: "Custom deep-ocean cruisers reserved entirely for high-tier member requests.",
    icon: "🛥️",
    capacityStats: "3 Luxury Vessels On-Standby",
    primaryImage: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=800",
    summary: "An unlisted custom marine fleet available only to VIP tier guests for spontaneous cross-island escapes, fully crewed with a private steward and divemaster.",
    deepDescription: "Explore coastal islands inside custom-built aluminum hull vessels. Outfitted with comprehensive stabilization fins to eliminate ocean rolling, each cruiser holds a private galley, overnight state quarters, and personal jet tenders to streamline shoreline exploration.",
    technicalSpecs: [
      { label: "Stabilization Systems", value: "Seakeeper Gyroscopic Stabilizers" },
      { label: "Cruise Velocity", value: "28 Knots Continuous Travel Speed" },
      { label: "Crew Staffing", value: "Captain, Engineer, Steward & Divemaster" }
    ],
    operationalHighlights: [
      "Custom itineraries drafted individually by skilled captains",
      "Sub-surface sonar equipment monitoring underwater geographical contours",
      "Gourmet food menus prepared dynamically on-board by your private chef"
    ]
  },
  "secretcave": {
    title: "The Subterranean Wine Vault & Cave",
    subtitle: "Volcanic Fine Beverage Vaults",
    tagline: "A beautifully secluded underground vault hiding historical collectors' editions.",
    icon: "🍷",
    capacityStats: "Exclusive Group Bookings Only",
    primaryImage: "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=800",
    summary: "A highly classified, volcanic cave system dynamically configured for ultra-luxury wine tastings, private collections, or high-security romantic banquets.",
    deepDescription: "Buried deep within ancient underground basalt formations, this room naturally retains steady temperature and humidity curves. The vault holds historic wine collections and rare imports behind custom forged iron secure gates.",
    technicalSpecs: [
      { label: "Natural Climate", value: "Steady 14°C Ambient Temperature" },
      { label: "Humidity Baseline", value: "65% Fixed Vapor Indexes" },
      { label: "Structural Core", value: "Reinforced Natural Volcanic Basalt" }
    ],
    operationalHighlights: [
      "Custom candlelight banquet tables hand-carved from solid cedar trunks",
      "Biometric secure access doors protecting high-value collection zones",
      "Private sommelier deep-dives comparing old world and new age assets"
    ]
  },
  "spa": {
    title: "Thermal Thalassotherapy Spa & Oasis",
    subtitle: "Advanced Mineral Marine Restoration",
    tagline: "Rejuvenating therapies mapping mineral oceanic water into body recovery pipelines.",
    icon: "🧘",
    capacityStats: "8 Custom Sanctuary Treatment Suites",
    primaryImage: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1200",
    summary: "Rejuvenating mineral ocean-water treatments, custom clay body envelopments, and holistic sound-healing therapy rooms managed by licensed global practitioners.",
    deepDescription: "A clinical-grade relaxation environment. Features multi-stage water jet pools containing filtered local seawater rich in life-giving micro-elements, alongside sound-isolated therapy pods helping reduce psychological stress indicators.",
    technicalSpecs: [
      { label: "Hydro Elements", value: "14 Separated Essential Ocean Minerals" },
      { label: "Isolation Rooms", value: "Acoustically Tested Sound-Healing Hubs" },
      { label: "Therapeutic Staff", value: "Licensed Structural Physiotherapists" }
    ],
    operationalHighlights: [
      "Custom mud therapies leveraging native mineral-rich sediment layers",
      "Pneumatically responsive treatment tables balancing body compression",
      "Subsurface underwater fiber optic systems creating deep visual calm"
    ]
  },
  "conference": {
    title: "Executive Conference & Briefing Suites",
    subtitle: "Global Enterprise Communications Base",
    tagline: "Highly encrypted corporate war rooms built for seamless international corporate meetings.",
    icon: "💼",
    capacityStats: "6 Encrypted Media Hubs",
    primaryImage: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=800",
    summary: "Sophisticated corporate boardrooms fitted with global satellite array relays, automated privacy glass shades, and encrypted translation interfaces.",
    deepDescription: "Engineered to protect proprietary corporate conversations. Our master conference rooms feature active acoustic noise-jamming systems, high-speed regional data link arrays, and multi-channel translation tools to align stakeholders easily.",
    technicalSpecs: [
      { label: "Encryption Grade", value: "AES-256 Multi-Point Hardware Security" },
      { label: "Data Pipeline", value: "Dedicated 10Gbps Symmetrical Fiber Links" },
      { label: "Privacy Shards", value: "Electrochromic Privacy Switch Glass Layers" }
    ],
    operationalHighlights: [
      "Hidden noise-generator transmitters preventing external listening devices",
      "Curved high-brightness display elements supporting seamless interactions",
      "Integrated electronic data nodes placed flush inside wooden boardroom surfaces"
    ]
  },
  "observatory": {
    title: "Celestial Stargazing Observatory Deck",
    subtitle: "Deep-Space Astro-Tracking Station",
    tagline: "High-altitude scientific observation decks charting far-off star systems.",
    icon: "🔭",
    capacityStats: "Clear Skies Tracking System",
    primaryImage: "https://images.unsplash.com/photo-1538370965046-79c0d6907d47?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=1200",
    summary: "A high-altitude open air deck equipped with custom digital tracking telescopes, hosted nightly by visiting astronomers for curious minds.",
    deepDescription: "Positioned above standard coastal vapor vectors, our tracking dome utilizes advanced scientific telescopes. Automated tracking mounts sync with astrophysical charts to project sharp deep-space phenomena directly onto viewer panels.",
    technicalSpecs: [
      { label: "Optics Assembly", value: "16-Inch Schmidt-Cassegrain Tracking Telescope" },
      { label: "Mount Platform", value: "Computerized Equatorial Star-Following System" },
      { label: "Display Systems", value: "Direct Fiber-Linked Digital Monitoring Array" }
    ],
    operationalHighlights: [
      "Nightly tracking tours guided by in-residence space experts",
      "Automated target searches locating stellar events instantly",
      "Heated open-air seating configurations ensuring optimal evening tracking comfort"
    ]
  },
  "golf": {
    title: "Championship Coastal Golf Links",
    subtitle: "18-Hole Professional Course",
    tagline: "Pristine links courses masterfully woven across jagged coastal rock faces.",
    icon: "⛳",
    capacityStats: "18-Hole Professional Routing",
    primaryImage: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=800",
    summary: "A pristine 18-hole green masterfully woven directly into ocean cliffsides, complete with computerized posture telemetry feedback and private elite tutors.",
    deepDescription: "A highly technical links course sculpted along challenging oceanside terrain. Incorporating highly resilient hybrid turf varieties, the greens feature subsurface water management pipes and electronic yardage beacons tracking performance metrics directly via client wrist-devices.",
    technicalSpecs: [
      { label: "Turf Variety", value: "Paspalum Sea-Water Tolerant Greens" },
      { label: "Telemetry Array", value: "Integrated GPS Target Ball Locators" },
      { label: "Course Index", value: "74.2 Certified Difficulty Rating" }
    ],
    operationalHighlights: [
      "Digital swing analysis cameras highlighting body movement flaws",
      "Electric navigation vehicles fitted with refrigerated refreshment lockers",
      "Oceanside target points testing accurate ball flight trajectory vectors"
    ]
  },
  "cigarlounge": {
    title: "Grand Cigar Lounge & Spirits Library",
    subtitle: "Exclusive Vintage Collector Club",
    tagline: "Deep fireside leather environments preserving world-renowned collections.",
    icon: "🥃",
    capacityStats: "Registered Member Clearance",
    primaryImage: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800",
    summary: "A vintage-wood paneled sanctuary offering an exceptional global catalog of rare single-malts, hand-rolled legacy leaves, and deep fireside leather seating.",
    deepDescription: "Outfitted with custom-built humidor cabinetry carved from Spanish cedar woods, this exclusive sanctuary keeps delicate materials at optimal storage levels. Advanced laminative air-handling panels refresh room atmospheres silently without removing natural wood fragrances.",
    technicalSpecs: [
      { label: "Air Filtration", value: "10-Stage Smoke-Targeting HEPA System" },
      { label: "Humidor Precision", value: "70% RH / 21°C Microclimate Controls" },
      { label: "Catalog Depth", value: "500+ Rare Single-Malt Assets" }
    ],
    operationalHighlights: [
      "Custom temperature-regulated lockers for long-term item preservation",
      "Private tasting sessions led by verified collector experts",
      "Deep-set leather seating pools providing optimal workspace separation"
    ]
  },

  // ==========================================
  // 5 AUTHENTIC ETHIOPIAN CULTURAL SERVICES
  // ==========================================
  "coffee-house": {
    title: "Traditional Bunna Ceremonial Pavilion",
    subtitle: "The Sanctuary of Historic Roasts",
    tagline: "A multi-sensory pavilion dedicated to the rich, multi-stage origin story of raw coffee culture.",
    icon: "☕",
    capacityStats: "Ceremonies Hourly",
    primaryImage: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800",
    summary: "A fragrance-rich sanctuary built from indigenous cedar wood dedicated to slow-roasting micro-lot coffee beans over clay brasiers, framed with fresh ketema grass blankets and frankincense smoke.",
    deepDescription: "Step onto an absolute luxury presentation platform covered with fresh, green ketema grass and sweet frankincense smoke pathways. Heritage hostesses slowly roast prized, single-origin Kaffa beans by hand over charcoal embers. The process strictly respects the three historic brewing levels—Awel, Kalei, and Baraka—serving beverages alongside freshly made crunchy local barley snacks (Kolo).",
    technicalSpecs: [
      { label: "Bean Selection", value: "Wild Heirloom Typica from Kaffa & Yirgacheffe Zones" },
      { label: "Brewing Method", value: "Traditional Clay Jebena Slow-Extraction Pots" },
      { label: "Aroma Profile", value: "Pure Tigray Grade-A Frankincense Shards" }
    ],
    operationalHighlights: [
      "Authentic hand-washing ceremonies using elegant hammered copper water basins",
      "Hourly roasting demonstrations showcasing shifting bean color variations",
      "Custom sweetening accompaniments featuring raw organic honeycomb drops"
    ]
  },
  "ethio-jazz": {
    title: "The Mulatu Astatke Ethio-Jazz Lounge",
    subtitle: "Abyssinian Modal Renaissance Soundscapes",
    tagline: "Velvet acoustic soundscapes showcasing classical East-African pentatonic modal scales.",
    icon: "🎷",
    capacityStats: "Live Performances Nightly from 8PM",
    primaryImage: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800",
    summary: "A velvet-draped, acoustic soundscape room celebrating the distinctive modal jazz structures of the 1960s Renaissance. Featuring elite horn ensembles and premium local distillations nightly.",
    deepDescription: "This premium listening lounge honors the golden era of Addis Ababa's musical evolution. Engineered with precise recording-studio sound controls, the room highlights the intricate textures of traditional instruments like the single-stringed Masinko and bow-strung Krar as they blend seamlessly with modern brass sections.",
    technicalSpecs: [
      { label: "Acoustic Insulation", value: "High-Density Perforated Walnut Wood Frameworks" },
      { label: "Scale Foundations", value: "Tezeta, Bati, Ambassel, and Anchihoye Modes" },
      { label: "Beverage Focus", value: "Bespoke Tej Honey Cocktails & Craft Gin Tinctures" }
    ],
    operationalHighlights: [
      "Curated historical exhibitions displaying archival photographs from the 1960s",
      "Spontaneous jam sessions hosting globally recognized horn musicians",
      "Private, dim-lit leather booth spaces offering independent audio-level selectors"
    ]
  },
  "habesha-gastronomy": {
    title: "Imperial Agelgil Gastronomy Hall",
    subtitle: "Highland Royalty Culinary Arts",
    tagline: "A shared culinary exploration celebrating complex slow-cooked wots and high-grade teff beds.",
    icon: "🍲",
    capacityStats: "Michelin-Standard Hospitality",
    primaryImage: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=800",
    summary: "A culinary exploration of highland flavors. Gourmet slow-cooked wots, curated house Tej honey reserves, and organic teff injera arrays presented inside master-crafted leather and straw Agelgil tiers.",
    deepDescription: "Our dining layout reinterprets imperial gathering meals for international luxury standards. Guests enjoy slow-simmered rich stews—such as authentic, spicy Doro Wot cooked over 48 hours—arranged elegantly on house-fermented iron-rich teff injera sourdough foundations, presented inside hand-wrapped leather Agelgil storage baskets.",
    technicalSpecs: [
      { label: "Injera Baseline", value: "100% Pure Organic Magna Teff (Gluten-Free)" },
      { label: "Fermentation Cycle", value: "72-Hour Natural Sourdough Culturing" },
      { label: "Signature Beverage", value: "Aged Golden Tej Fermented inside Traditional Bereles" }
    ],
    operationalHighlights: [
      "The custom of 'Gursha'—hand-crafted food pairings prepared by master servers",
      "Sensory spice laboratories explaining the composition of custom Berbere mixes",
      "Communal solid-stone round tables equipped with integrated hand-cleaning ports"
    ]
  },
  "highland-spa": {
    title: "Goba Highland Thermal & Herb Sanctuary",
    subtitle: "Bale Mountain Phytotherapy & Wellness",
    tagline: "Therapeutic hot pools paired with rich black seed oils and wild alpine honey wraps.",
    icon: "🌿",
    capacityStats: "4 Secluded Wellness Suites",
    primaryImage: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800",
    summary: "A wellness layout incorporating high-altitude thermal pool therapy alongside custom body rubs enriched with native black seed oils, volcanic clay sediment, and mountain honey infusions.",
    deepDescription: "Drawing on ancient wellness knowledge from pristine high-altitude mountain ranges, this spa sanctuary centers around pure detoxification. Therapies leverage rare medicinal plants like native Kosso and wild mountain thyme to naturally stimulate the body's primary recovery pathways.",
    technicalSpecs: [
      { label: "Thermal Formula", value: "Simien-Mineral Infused Geothermal Bathing Complexes" },
      { label: "Oil Composition", value: "100% First-Press Cold Extraction Black Seed Carrier Bases" },
      { label: "Detoxification Style", value: "Warm Organic Volcanic Silt Skin Packing" }
    ],
    operationalHighlights: [
      "Deep tissue body massages using warmed, smooth volcanic river stones",
      "Highland steam saunas infused with wild, forest-harvested eucalyptus leaves",
      "Post-session herbal tea bars serving soothing hot ginger and mountain honey drinks"
    ]
  },
  "heritage-weaver": {
    title: "Lalibela Master Crafts & Textile Gallery",
    subtitle: "Preserving Ancient Loom Legacies",
    tagline: "Live artisan displays producing exquisite hand-spun cotton shemma fashion.",
    icon: "🏺",
    capacityStats: "5 Master Loom Artisans In-Residence",
    primaryImage: "https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=1200",
    secondaryImage: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?q=80&w=800",
    summary: "A brightly illuminated workshop space hosting lineage artisans producing hand-loomed shemma garments, intricate embroidery art, and distinct historical Abyssinian clay works.",
    deepDescription: "This beautifully illuminated creative studio showcases the detailed creation of traditional Horn of Africa textiles. Watch master craftsmen transform raw organic cotton into fine, lightweight shemma cloth using traditional floor looms, adding complex, custom-designed golden tilet borders.",
    technicalSpecs: [
      { label: "Loom Architecture", value: "Traditional Counter-March Foot Pedal Floor Looms" },
      { label: "Thread Quality", value: "Double-Spun Organic Tree Cotton Fibers" },
      { label: "Border Finishing", value: "Pure Silk and Metallic Gold Embroidery Strings" }
    ],
    operationalHighlights: [
      "Interactive hand-spinning workshops explaining original fiber preparation steps",
      "Custom tailoring studios building personalized luxury shawls and lightweight scarves",
      "Curated exhibitions detailing historical design motifs from historical eras"
    ]
  }
};

export default function ServiceDetailPage() {
  const { isDarkMode } = useTheme();
  const params = useParams();
  const id = params?.id as string;

  const service = servicesDatabase[id];

  if (!service) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center p-6 text-center transition-colors ${
        isDarkMode ? "bg-zinc-950 text-white" : "bg-[#fdfbf7] text-zinc-900"
      }`}>
        <span className="text-4xl mb-4">🔮</span>
        <h2 className="text-2xl font-light tracking-tight mb-2">Service Profile Registry Not Localized</h2>
        <p className="text-xs text-zinc-500 max-w-sm mb-6">The requested module path does not match keys inside our secure core catalog framework.</p>
        <Link href="/dashboard" className="bg-amber-500 hover:bg-amber-400 text-zinc-950 px-6 py-3 font-black text-[10px] tracking-widest uppercase rounded-xl transition-all shadow-md">
          Return to Matrix Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pb-32 transition-colors duration-500 ${
      isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"
    }`}>
      
      {/* FIXED STRUCTURE: INTEGRATED HEADER CONTROLS NAVIGATION BAR */}
      <header className={`sticky top-0 w-full z-50 border-b transition-colors duration-300 ${
        isDarkMode ? "bg-zinc-950/90 border-zinc-900" : "bg-[#fdfbf7]/95 border-stone-200"
      } backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16 h-16 flex items-center justify-between">
          <Link 
            href="/dashboard" 
            className={`flex items-center gap-2 text-[10px] font-black tracking-widest uppercase px-4 py-2 rounded-xl border transition-all ${
              isDarkMode 
                ? "bg-zinc-900 border-zinc-800 text-zinc-200 hover:bg-zinc-800 hover:text-white" 
                : "bg-white border-stone-200 text-stone-700 hover:bg-stone-50 hover:text-zinc-950"
            }`}
          >
            <span>←</span> Back to Dashboard
          </Link>
          <span className="font-mono text-[9px] tracking-widest uppercase text-zinc-500 hidden sm:inline">
            SYSTEM CORE // MODULE INTERFACE
          </span>
        </div>
      </header>

      {/* HERO BANNER SECTION */}
      <section className="relative h-[55vh] w-full bg-zinc-950 overflow-hidden">
        <img 
          src={service.primaryImage} 
          alt={service.title} 
          className="w-full h-full object-cover saturate-110 brightness-[0.65]" 
        />
        <div className={`absolute inset-0 bg-gradient-to-t via-transparent ${
          isDarkMode ? "from-zinc-950" : "from-[#fdfbf7]"
        }`} />
        
        <div className="absolute bottom-12 left-6 lg:left-16 right-6 max-w-4xl space-y-4 z-10">
          <div className="flex flex-wrap gap-2">
            <span className={`text-[9px] font-black tracking-widest uppercase px-3 py-1.5 rounded-lg border backdrop-blur-md ${
              isDarkMode ? "bg-zinc-900/80 border-zinc-800 text-amber-400" : "bg-white/90 border-stone-200 text-amber-700 font-bold"
            }`}>
              {service.icon} SYSTEM INDEX: {id.toUpperCase()}
            </span>
            <span className={`text-[9px] font-black tracking-widest uppercase px-3 py-1.5 rounded-lg border backdrop-blur-md ${
              isDarkMode ? "bg-zinc-900/80 border-zinc-800 text-blue-400" : "bg-white/90 border-stone-200 text-blue-700 font-bold"
            }`}>
              📡 Status: {service.capacityStats}
            </span>
          </div>
          <h1 className={`text-4xl md:text-6xl font-light tracking-tight leading-none ${isDarkMode ? "text-white" : "text-zinc-900"}`}>
            {service.title}
          </h1>
          <p className={`text-xs md:text-base font-serif italic ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>
            {service.subtitle}
          </p>
        </div>
      </section>

      {/* CORE DISPLAY CONTENT BODY */}
      <main className="max-w-7xl mx-auto px-6 lg:px-16 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <div className="w-12 h-[2px] bg-amber-600/60" />
            <span className="text-[9px] font-black tracking-widest text-zinc-500 uppercase block">ANALYTICAL OPERATIONS INDEX</span>
            <h2 className="text-2xl font-light tracking-tight">Core Infrastructure Overview</h2>
            <p className={`text-sm md:text-base leading-relaxed font-medium ${isDarkMode ? "text-zinc-200" : "text-stone-800"}`}>
              {service.tagline}
            </p>
            <p className={`text-xs md:text-sm leading-relaxed ${isDarkMode ? "text-zinc-400" : "text-stone-600"}`}>
              {service.deepDescription}
            </p>
          </div>

          <div className={`relative h-[320px] rounded-3xl overflow-hidden border shadow-xl ${
            isDarkMode ? "border-zinc-900" : "border-stone-200"
          }`}>
            <img 
              src={service.secondaryImage} 
              alt={`${service.title} Secondary Detail View`} 
              className="w-full h-full object-cover saturate-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-6 text-[10px] font-mono tracking-wider text-white bg-black/40 px-3 py-1 rounded-md backdrop-blur-sm">
              Fig 02 // Functional Environment Context View
            </div>
          </div>

          <p className={`text-xs leading-relaxed ${isDarkMode ? "text-zinc-500" : "text-stone-500"}`}>
            {service.summary}
          </p>

          <div className="pt-4">
            <Link href="/dashboard" className={`inline-flex items-center text-[10px] font-black tracking-widest uppercase border px-8 py-4 rounded-xl transition-all ${
              isDarkMode ? "border-zinc-800 hover:bg-zinc-900 text-white" : "border-stone-300 hover:bg-stone-100 text-zinc-900"
            }`}>
              ← Return To System Matrix Registry
            </Link>
          </div>
        </div>

        {/* SIDE DATA SPEC PANELS */}
        <div className="lg:col-span-5 space-y-8 sticky top-28">
          
          <div className={`p-8 rounded-3xl border shadow-md ${
            isDarkMode ? "bg-zinc-900/20 border-zinc-900" : "bg-white border-stone-200"
          }`}>
            <h3 className="text-[10px] font-black tracking-widest uppercase mb-6 text-amber-600/90">Technical Hardware Metrics</h3>
            <div className="divide-y divide-zinc-800/40 light:divide-stone-100 space-y-4">
              {service.technicalSpecs.map((spec, index) => (
                <div key={index} className="flex justify-between items-center pt-4 first:pt-0 text-xs">
                  <span className={`font-mono text-[10px] uppercase ${isDarkMode ? "text-zinc-500" : "text-stone-400"}`}>{spec.label}</span>
                  <span className={`font-bold ${isDarkMode ? "text-zinc-200" : "text-zinc-900"}`}>{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`p-8 rounded-3xl border shadow-md ${
            isDarkMode ? "bg-zinc-900/20 border-zinc-900" : "bg-white border-stone-200"
          }`}>
            <h3 className="text-[10px] font-black tracking-widest uppercase mb-6 text-blue-500">Service Deployment Deliverables</h3>
            <ul className="space-y-4">
              {service.operationalHighlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3 text-xs">
                  <span className="text-amber-500 text-xs leading-none pt-0.5">✦</span>
                  <span className={`leading-relaxed ${isDarkMode ? "text-zinc-300" : "text-stone-700 font-medium"}`}>
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </main>

    </div>
  );
}