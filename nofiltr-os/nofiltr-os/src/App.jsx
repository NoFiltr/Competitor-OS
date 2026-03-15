import { useState, useMemo } from "react";

const COMPETITORS = [
  // ── INNER CIRCLE ──────────────────────────────────────────────────────
  {
    id:"miro", name:"Miro Vermeeren", handle:"@mirovermeeren", relation:"MENTOR", tier:"INNER",
    ig:14000,yt:2000,tt:0,li:8000,tw:0,fb:0,
    igBio:"Bewustzijn · Persoonlijkheid · Ondernemen | Jou leren jou te kennen & het beste uit jezelf halen",
    threat:2, brand:"Bewust Ondernemen",
    positioning:"Big Five + Schwartz Values pioneer in NL/BE entrepreneurial space",
    icp:"Dutch/Belgian entrepreneurs, self-awareness focus, 3,500+ coached",
    method:"Big 5, Schwartz Values, deep personality science",
    offer:"€4K/month 1:1 · €250/pp masterclass",
    price:"€4K/mo", priceRaw:4000,
    website:"https://persoonlijkheid.nl", igLink:"https://www.instagram.com/mirovermeeren/",
    ytLink:"https://youtube.com/@mirovermeeren", ttLink:null, liLink:"https://www.linkedin.com/in/mirovermeeren/", twLink:null, offerLink:"https://persoonlijkheid.nl",
    fbAds:false, podcast:false, skool:false, postFreqIg:"3x/wk",
    nofiltrAngle:"Lennert's methodological origin — Big 5 + Schwartz. Now positioned differently. Study the masterclass format.",
  },
  {
    id:"jorn", name:"Jorn van Hooydonk", handle:"@jornvanhooydonk", relation:"FRIEND", tier:"INNER",
    ig:15000,yt:0,tt:0,li:5000,tw:0,fb:0,
    igBio:"I help Men become Superhuman and make Quantum Leaps by leveraging Ancient Wisdom & Precision Science. 𓂀 DM \"QP\" to play reality like a video game.",
    threat:2, brand:"Jorn van Hooydonk",
    positioning:"High-performance executive coaching, NL/BE market",
    icp:"Belgian/Dutch entrepreneurs and C-suite",
    method:"Executive coaching, performance psychology",
    offer:"€5K basic course · €1K/hr · €50–100K/yr high-end",
    price:"€5K–€100K", priceRaw:5000,
    website:"https://jornvanhooydonk.com", igLink:"https://www.instagram.com/jornvanhooydonk/",
    ytLink:null, ttLink:null, liLink:"https://www.linkedin.com/in/jornvanhooydonk/", twLink:null, offerLink:"https://jornvanhooydonk.com",
    fbAds:false, podcast:false, skool:false, postFreqIg:"2x/wk",
    nofiltrAngle:"Lennert worked with him directly. Pricing ladder to study. Complementary, not competing.",
  },

  // ── REFERENCE ONLY ────────────────────────────────────────────────────
  {
    id:"tony", name:"Tony Robbins", handle:"@tonyrobbins", relation:"REFERENCE", tier:"REFERENCE",
    ig:7800000,yt:1200000,tt:500000,li:1500000,tw:3400000,fb:3000000,
    igBio:"Transforming lives worldwide | Business, relationships, health, mindset | #1 life & business strategist",
    threat:1, brand:"Tony Robbins",
    positioning:"The global archetype of transformation. Mass market to ultra-HNW.",
    icp:"Everyone — mass market events to Platinum $85K/yr",
    method:"NLP, RPM, immersive events, interventions, Tony AI",
    offer:"Events $300–$5K · Platinum ~$85K/yr · Tony AI $390/yr",
    price:"$300–$85K", priceRaw:300,
    website:"https://tonyrobbins.com", igLink:"https://www.instagram.com/tonyrobbins/",
    ytLink:"https://youtube.com/@TonyRobbinsLive", ttLink:"https://tiktok.com/@tonyrobbins", liLink:"https://www.linkedin.com/in/tony-robbins/", twLink:"https://twitter.com/TonyRobbins", offerLink:"https://tonyrobbins.com/events/",
    fbAds:true, fbAdsNote:"Active since 2018 — video, image, carousel",
    fbAdsUrl:"https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&q=Tony+Robbins",
    podcast:true, skool:false, postFreqIg:"Daily",
    nofiltrAngle:"Study pricing ladder + AI product concept. Not a competitor — a benchmark.",
  },

  // ── MACRO (100K+ IG) ──────────────────────────────────────────────────
  {
    id:"ebrahim", name:"Ebrahim Turner", handle:"@ebrahim", relation:null, tier:"MACRO",
    ig:189000,yt:8000,tt:45000,li:12000,tw:500,fb:5359,
    igBio:"Billionaire Hypnotist | I reprogram minds for billionaires & elite founders in minutes — something therapy couldn't do in years | DM 'hypnotize' for info",
    threat:9, brand:"Billionaire Hypnotist", lennertPick:true,
    positioning:"CEO hypnotist for 7–10 fig entrepreneurs. 'One session = quantum leap.' Built own 7-fig agency first — has business credibility, not just spiritual.",
    icp:"7–10 fig entrepreneurs globally. Clients: Shelby Sapp, William Brown, Tai Lopez team, 1,150+ entrepreneurs. Dubai + Cape Town.",
    method:"Advanced hypnosis, subconscious reprogramming, single-session breakthroughs. Targets identity-level change via the subconscious.",
    offer:"$10,000/session VERIFIED. Apply-only funnel. Skool: 'Conscious Entrepreneur' (hypnosis tapes library). VSL: 'The Subconscious Ceiling'",
    price:"$10K/session", priceRaw:10000,
    website:"https://go.ebrahimturner.com/o", igLink:"https://www.instagram.com/ebrahim/",
    ytLink:"https://youtube.com/@ebrahimturner", ttLink:"https://tiktok.com/@ebrahimturner", liLink:"https://www.linkedin.com/in/ebrahimturner/", twLink:null, offerLink:"https://go.ebrahimturner.com/o",
    fbAds:true, fbAdsNote:"Active since 2023 — video, testimonial clips",
    fbAdsUrl:"https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&q=Ebrahim+Turner",
    podcast:false, skool:true,
    skoolUrl:"https://www.skool.com/conscious-entrepreneur-2292/about",
    postFreqIg:"1–2x/wk",
    nofiltrAngle:"#1 THREAT. Same modality (hypnosis), same ICP, higher price anchor. His VSL 'Subconscious Ceiling' framing + testimonial-led funnel worth reverse-engineering. Lennert's edge: identity science depth (Big 5 + values mapping) vs pure hypnosis. Study his retainer model.",
  },
  {
    id:"adeyemi", name:"Adeyemi Adeyosoye", handle:"@adeyemiadeyosoye", relation:null, tier:"MACRO",
    ig:230000,yt:5000,tt:8000,li:8500,tw:500,fb:0,
    igBio:"⚫️ You will find me when you're ready to crack into your next level ⚪️ For Men Built for Millions but cycling | Comment 'ERUPT' — My most POTENT process",
    threat:8, brand:"Otherside / UNCAGED", lennertPick:true,
    positioning:"'Golden Cage' — accomplished men trapped despite external success. 'Coach to the 1%.' Spiritual + energetic lens. Otherside brotherhood community.",
    icp:"High-achieving men, decamillionaires+. 100+ leaders coached. London-based. ICP = almost verbatim Lennert's.",
    method:"Spiritual work, quantum methods, energy healing, 30+ psychedelic retreats, energetic formula. No rigid frameworks — anti-system approach.",
    offer:"1:1 single session (Calendly) + long-term 1:1 (apply). UNCAGED group program. Soul School membership. Otherside in-person brotherhood (invite-only).",
    price:"By application", priceRaw:0,
    website:"https://www.adeyemiadeyosoye.com", igLink:"https://www.instagram.com/adeyemiadeyosoye/",
    ytLink:"https://youtube.com/@adeyemiadeyosoye", ttLink:"https://tiktok.com/@adeyemiadeyosoye", liLink:"https://www.linkedin.com/in/adeyemi-adeyosoye/", twLink:null, offerLink:"https://www.adeyemiadeyosoye.com",
    fbAds:false, podcast:true, podcastName:"The Uncommon Man",
    skool:false, postFreqIg:"3–4x/wk",
    nofiltrAngle:"CRITICAL WATCH. 'Golden Cage' ICP is Lennert's positioning almost word for word. Previously severely underestimated at 12K — actually 230K IG. Spiritual angle is his differentiator from Lennert's science-backed approach. Study his 'ERUPT' CTA + Otherside community model.",
  },
  {
    id:"carlos", name:"Carlos RO (Ocelote)", handle:"@oceloteworld", relation:null, tier:"MACRO",
    ig:176000,yt:25000,tt:0,li:30000,tw:383900,fb:0,
    igBio:"👑 King of Gaming | 9-Fig Founder 💰 Sales+Business+Inner Transformation=SUPERHUMAN 🎯 For Founders making 6 to 9 figures a year 🎥 Training 👇",
    threat:7, brand:"SUPERHUMAN", lennertPick:true,
    positioning:"9-fig founder (G2 Esports) turned identity coach. Story-as-credibility play. Formula: Sales + Business + Inner = SUPERHUMAN. Rebranded from 'ocelote' → 'Carlos RO' Sept 2025.",
    icp:"6–9 fig founders exclusively. Dubai. Twitter/X is his dominant channel (383K — unusual for the space).",
    method:"Trifecta: sales performance + business scaling + inner transformation. Draws entirely from personal 9-fig journey and lessons from building/exiting G2.",
    offer:"Apply-only via Instagram. No public pricing. Carlos-RO.com. Repositioned entire identity Sept 2025.",
    price:"Est. $25–50K+", priceRaw:25000,
    website:"https://carlos-ro.com", igLink:"https://www.instagram.com/oceloteworld/",
    ytLink:"https://youtube.com/@oceloteworld", ttLink:null, liLink:"https://www.linkedin.com/in/carlos-rodriguez-ocelote/", twLink:"https://twitter.com/oceloteworld", offerLink:"https://carlos-ro.com",
    fbAds:false, podcast:false, skool:false, postFreqIg:"2–3x/wk",
    nofiltrAngle:"Story-as-credibility is his weapon — few coaches can claim 9-fig exit. Targets slightly upper ICP. The Sales+Business+Inner trifecta framing is a model worth dissecting. Twitter-first = untapped channel insight.",
  },
  {
    id:"petercrone", name:"Peter Crone", handle:"@petercrone", relation:null, tier:"MEGA",
    ig:1000000,yt:180000,tt:85000,li:50000,tw:15000,fb:549000,
    igBio:"🪽Helping you dissolve suffering & discover freedom 🎙The Finding Freedom Podcast 20+ years coaching leaders, athletes, and VIPs ↓ Begin your journey",
    threat:6, brand:"The Mind Architect™",
    positioning:"NAME OVERLAP: 'The Mind Architect' vs Lennert's 'The Identity Architect'. Mass-market spiritual freedom. Most multi-channel of all competitors.",
    icp:"General mass + HNW at mastermind tier. Global scale.",
    method:"Mental/emotional limitation removal, language reprogramming, 'mind architecture', breathwork",
    offer:"Freedom community $29/mo · Mastermind $7,725 · 1:1 est. $25K+",
    price:"$29/mo–$25K+", priceRaw:29,
    website:"https://petercrone.com", igLink:"https://www.instagram.com/petercrone/",
    ytLink:"https://youtube.com/@PeterCrone", ttLink:"https://tiktok.com/@petercrone", liLink:"https://www.linkedin.com/in/peter-crone/", twLink:"https://twitter.com/PeterCrone", offerLink:"https://petercrone.com/work-with-peter/",
    fbAds:true, fbAdsNote:"Active since 2022 — video, image",
    fbAdsUrl:"https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&q=Peter+Crone",
    podcast:true, podcastName:"Finding Freedom (weekly)", skool:false, postFreqIg:"Daily",
    nofiltrAngle:"Name overlap is an actual brand risk. Study how he owns 'Architect' framing. Too spiritual/mass-market for Lennert's ICP — but watch his FB ads for positioning signals.",
  },
  {
    id:"marisa", name:"Marisa Peer", handle:"@marisapeertherapy", relation:null, tier:"MEGA",
    ig:580000,yt:420000,tt:150000,li:80000,tw:20000,fb:200000,
    igBio:"RTT® Founder | Award-winning therapist | 'I Am Enough' | Bestselling author | Helping millions reprogram their minds",
    threat:4, brand:"RTT® / Rapid Transformational Therapy",
    positioning:"The therapist-turned-empire. RTT certification as scalable product. 'I Am Enough' mass message.",
    icp:"Mass market + therapists wanting certification. Heaviest FB ads spend in the space.",
    method:"RTT (Rapid Transformational Therapy), hypnotherapy, regression, NLP hybrid",
    offer:"RTT Cert $5K–$7K+ · 1:1 'Belief Signature' from $25,000",
    price:"$5K–$25K+", priceRaw:5000,
    website:"https://marisapeer.com", igLink:"https://www.instagram.com/marisapeertherapy/",
    ytLink:"https://youtube.com/@MarisaPeer", ttLink:"https://tiktok.com/@marisapeertherapy", liLink:"https://www.linkedin.com/in/marisapeer/", twLink:"https://twitter.com/MarisaPeer", offerLink:"https://marisapeer.com/rtt/",
    fbAds:true, fbAdsNote:"Active since 2020 — heaviest spend in the space, video + lead gen",
    fbAdsUrl:"https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&q=Marisa+Peer",
    podcast:true, podcastName:"I Am Enough", skool:false, postFreqIg:"Daily",
    nofiltrAngle:"Study RTT certification as a productized knowledge vehicle. Her FB ad volume = biggest signal in the space. Different ICP (mass vs entrepreneur-specific).",
  },
  {
    id:"aaron", name:"Aaron Doughty", handle:"@aarondoughty44", relation:null, tier:"MEGA",
    ig:767000,yt:1800000,tt:120000,li:5000,tw:15000,fb:50000,
    igBio:"Spiritual teacher | Helping you expand consciousness & create the reality you desire | Shift Academy ↓",
    threat:3, brand:"The Shift Experience / Shift Academy",
    positioning:"YouTube-first spiritual consciousness teacher. Mass market. Membership model.",
    icp:"General seekers, spiritual audience, not entrepreneur-specific",
    method:"Consciousness shifting, vibration, identity reprogramming, NLP, manifestation",
    offer:"Shift Academy $47–197/mo · group coaching + community",
    price:"$47–197/mo", priceRaw:47,
    website:"https://aarondoughty.com", igLink:"https://www.instagram.com/aarondoughty44/",
    ytLink:"https://youtube.com/@AaronDoughty44", ttLink:"https://tiktok.com/@aarondoughty44", liLink:"https://www.linkedin.com/in/aaron-doughty/", twLink:"https://twitter.com/AaronDoughty44", offerLink:"https://theshiftexperience.com/academy",
    fbAds:false, podcast:true, podcastName:"The Aaron Doughty Podcast", skool:true,
    skoolUrl:"https://www.skool.com/highvibeschool/about",
    postFreqIg:"Daily",
    nofiltrAngle:"Too spiritual, too mass-market for Lennert's ICP. Study his YouTube-to-membership funnel and content volume machine. Not a real competitor.",
  },

  // ── MID TIER (10K–100K IG) ───────────────────────────────────────────
  {
    id:"arno", name:"Arno Schurmans", handle:"@anatomyoftheavatar", relation:null, tier:"MID",
    ig:38000,yt:5000,tt:8000,li:6000,tw:500,fb:0,
    igBio:"🜁 Master the Art of Self-Creation 🜃 What world would you unlock if given the key of possibility? ⇩Subscribe to The Conscious Chronicles Newsletter⇩",
    threat:6, brand:"Anatomy of the Avatar™ / The Metamorphosis Method",
    positioning:"CLOSEST METHODOLOGY MATCH. 'The Art & Science of Self-Creation.' Metamorphosis Method: neuroscience + psychology + bioenergetics + mythology. Anti-New Age but deeply esoteric.",
    icp:"Inspired individuals, solopreneurs, yoga teachers → established entrepreneurs. Belgian-born, global reach. Not entrepreneur-specific ICP.",
    method:"Neuro-Psycho-Biology, Polyvagal Theory, Shadow Work, Somatic Intelligence, Archetypal Alchemy, Mythology, Narrative Psychology, Identity-Based Change, Bio-Energy, Holistic Health. Hermeticism, theosophy, anthroposophy.",
    offer:"AOTA Basic $545 · Standard $630 · Premium $1,260 (1hr 1:1 + 3mo DMs) — VERIFIED from store",
    price:"$545–$1,260", priceRaw:545,
    website:"https://www.anatomyoftheavatar.com", igLink:"https://www.instagram.com/anatomyoftheavatar/",
    ytLink:"https://youtube.com/@anatomyoftheavatar", ttLink:"https://tiktok.com/@anatomyoftheavatar", liLink:"https://www.linkedin.com/in/arno-schurmans/", twLink:null, offerLink:"https://www.anatomyoftheavatar.com/store",
    fbAds:false, podcast:false, skool:false, postFreqIg:"4–5x/wk",
    nofiltrAngle:"Methodology is the closest mirror to NoFiltr in the space. Key differentiator: Arno's ICP is broad (yoga teachers, DJs), Lennert's is surgically entrepreneur-specific (€250K–€1M founder). Arno is currently course-first / low-ticket. Lennert is 1:1 / high-ticket. Study his content depth and language.",
  },
  {
    id:"basbults", name:"Bas Bults", handle:"@basbults", relation:null, tier:"MID",
    ig:13000,yt:0,tt:0,li:0,tw:0,fb:0,
    igBio:"I help entrepreneurs reprogram their identity and mindset to play on the highest level and maximize life. 100+ 6-8fig clients coached Artist by heart👑",
    threat:7, brand:"Mr. Stoic / Bas Bults", lennertPick:true,
    positioning:"Identity + mindset reprogramming for 6–8 fig entrepreneurs. 'Mr. Stoic.' Stoicism + high performance + identity work. Instagram-only (LinkedIn explicitly inactive).",
    icp:"6–8 fig entrepreneurs. 100+ clients. Dutch market but English content.",
    method:"Identity reprogramming, mindset, stoicism, health + performance integration. Podcast guest: 'health and performance coach for high figure entrepreneurs, stoic, workout machine'",
    offer:"1:1 by DM — no public pricing. Application-based.",
    price:"By application", priceRaw:0,
    website:"https://www.instagram.com/basbults/", igLink:"https://www.instagram.com/basbults/",
    ytLink:null, ttLink:null, liLink:null, twLink:null, offerLink:"https://www.instagram.com/basbults/",
    fbAds:false, podcast:false, skool:false, postFreqIg:"Daily",
    nofiltrAngle:"Direct ICP overlap (6-8 fig entrepreneurs + identity). Dutch market proximity to Lennert's base. His IG-only model with daily content = acquisition channel worth studying. Differentiator: Lennert has deeper methodology (Big 5, BMRT, hypnosis) vs Bas's stoic-performance angle.",
  },
  {
    id:"milan", name:"Milan (Untethrd)", handle:"@bymiilan", relation:null, tier:"MID",
    ig:36500,yt:3000,tt:12000,li:2000,tw:0,fb:0,
    igBio:"Create. @miilan @untethrd.co Free Self-Mastery Guide👇🏼",
    threat:4, brand:"Untethrd", lennertPick:true,
    positioning:"Self-mastery for the unfiltered. Community-first model via Skool. London. Inner Engineering course. Skool as primary product.",
    icp:"Creators, entrepreneurs, professionals seeking inner alignment. Less entrepreneur-revenue-specific than Lennert's ICP.",
    method:"Inner Engineering framework — neuroscience-backed rewiring, limiting beliefs, identity-driven habits, self-mastery",
    offer:"Skool community $147/mo or $888/yr VERIFIED · Inner Engineering course",
    price:"$147/mo", priceRaw:147,
    website:"https://www.skool.com/untethrd", igLink:"https://www.instagram.com/bymiilan/",
    ytLink:"https://youtube.com/@bymiilan", ttLink:"https://tiktok.com/@bymiilan", liLink:null, twLink:null, offerLink:"https://www.skool.com/untethrd",
    fbAds:false, podcast:false, skool:true,
    skoolUrl:"https://www.skool.com/untethrd",
    postFreqIg:"3–4x/wk",
    nofiltrAngle:"Community monetization model worth watching. Skool as product. Less relevant on ICP — more self-help than entrepreneur-specific.",
  },
  {
    id:"aamer", name:"Aamer Janbey", handle:"@aamerjanbeyy", relation:null, tier:"MID",
    ig:36700,yt:3000,tt:10000,li:9,tw:0,fb:0,
    igBio:"Identity Architect | Neuropsychology × Philosophy | E L E V A T I O N | Eastern + Western thought intersection",
    threat:3, brand:"ELEVATION: Identity Architecture", lennertPick:true,
    positioning:"'Identity Architect' — same title as Lennert's positioning ('The Identity Architect'). Student at UVic (Philosophy + Biopsychology/Neuroscience). Pure content play, no coaching offer visible yet.",
    icp:"No clear entrepreneur ICP — general identity/psychology audience. Substack: 1K+ subscribers. Content: shadow work, Jungian psychology, identity thermostat concept.",
    method:"Jungian psychology, shadow work, neuropsychology, Eastern + Western philosophy synthesis. Strong intellectual depth.",
    offer:"No public coaching offer found. Content-only stage (IG + Substack). Early stage.",
    price:"N/A — content only", priceRaw:0,
    website:"https://substack.com/@aamerjanbey", igLink:"https://www.instagram.com/aamerjanbeyy/",
    ytLink:"https://youtube.com/@aamerjanbeyy", ttLink:"https://tiktok.com/@aamerjanbeyy", liLink:null, twLink:null, offerLink:"https://substack.com/@aamerjanbey",
    fbAds:false, podcast:false, skool:false, postFreqIg:"2–3x/wk",
    nofiltrAngle:"NAME CLASH: 'Identity Architect' is Lennert's exact title. Watch this one closely — he's early stage but intellectually strong. No paid offer yet = not a direct threat now. His Jungian + shadow framing is closest to Lennert's intellectual positioning. Potential future competitor.",
  },
  {
    id:"joehudson", name:"Joe Hudson (AoA)", handle:"@joehudson_aoa", relation:null, tier:"MID",
    ig:24000,yt:18000,tt:0,li:10000,tw:5000,fb:0,
    igBio:"Art of Accomplishment | Helping leaders achieve goals without sacrificing who they are | Podcast host",
    threat:5, brand:"Art of Accomplishment (AoA)",
    positioning:"Premium group experience for leaders. 'Achieve without sacrificing who you are.' Sells out consistently.",
    icp:"Business leaders, executives seeking depth without burning out",
    method:"Emotional intelligence, leadership presence, surrender over force",
    offer:"Master Class $8,000 VERIFIED (sells out) · 1:1 by application · Podcast",
    price:"$8K", priceRaw:8000,
    website:"https://artofaccomplishment.com", igLink:"https://www.instagram.com/joehudson_aoa/",
    ytLink:"https://youtube.com/@ArtofAccomplishment", ttLink:null, liLink:"https://www.linkedin.com/in/joe-hudson-aoa/", twLink:"https://twitter.com/joehudson_aoa", offerLink:"https://artofaccomplishment.com/masterclass",
    fbAds:false, podcast:true, podcastName:"Art of Accomplishment", skool:false, postFreqIg:"3x/wk",
    nofiltrAngle:"Pricing and sellout model worth studying. 'Achieve without sacrificing who you are' is a clean ICP insight close to Lennert's. Their podcast funnel → $8K product is replicable.",
  },
  {
    id:"ebrahimturner2", name:"Dr. Alok Trivedi", handle:"@dr.rewire", relation:null, tier:"MID",
    ig:54000,yt:20000,tt:15000,li:15000,tw:3000,fb:20000,
    igBio:"Aligned Performance | Brain DNA Rewiring | Inc. 5000 | 92 Techniques | Events speaker",
    threat:5, brand:"Aligned Performance",
    positioning:"'Brain DNA Rewiring' — neuroscience-adjacent identity reprogramming. Inc. 5000 company. Events-driven model.",
    icp:"Entrepreneurs, executives, corporate — broader ICP",
    method:"Neuroscience, 92 behavioral techniques, aligned performance system",
    offer:"Events $300–$2K+ · 1:1 by application",
    price:"$300–$2K+", priceRaw:300,
    website:"https://drrewire.com", igLink:"https://www.instagram.com/dr.rewire/",
    ytLink:"https://youtube.com/@DrRewire", ttLink:"https://tiktok.com/@dr.rewire", liLink:"https://www.linkedin.com/in/draloktrivedi/", twLink:"https://twitter.com/DrRewire", offerLink:"https://drrewire.com/programs/",
    fbAds:true, fbAdsNote:"Active since 2021 — video, event promotion",
    fbAdsUrl:"https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&q=Alok+Trivedi",
    podcast:false, skool:false, postFreqIg:"Daily",
    nofiltrAngle:"Neuroscience credibility angle + Inc 5000 = social proof model worth noting. Events as acquisition — not Lennert's model.",
  },

  // ── NEW: SHOROMBO ─────────────────────────────────────────────────────
  {
    id:"shorombo", name:"Shorombo Mooij", handle:"@sho.coach", relation:null, tier:"NANO",
    ig:744,yt:0,tt:0,li:3000,tw:82,fb:520,
    igBio:"Helping Entrepreneurs & Professionals Thrive in Life and Business 🔥 | High-Performance Coach 🇳🇱 🇺🇸 | Unlock Your Full Potential",
    threat:4, brand:"sho.coach / High Performance Lifestyle",
    positioning:"High Performance Lifestyle Coaching — 9-month structured program (Phase 1: 6mo design + implement, Phase 2: 3mo compound). Very similar offer architecture to NoFiltr. Dutch/English, Amsterdam.",
    icp:"Entrepreneurs and high performers feeling unsustainable. 'All-in maar niet duurzaam.' NL market primarily. Very similar pain framing: succesvol but altijd aan, stress, energy drop.",
    method:"Lifestyle audit → blueprint → habit installation → identity anchoring (5 phases). Holistic: mindset, health, systems, productivity, relationships. Former burnout own story.",
    offer:"6+3 month program: €6,997 excl. VAT VERIFIED. Includes audit, blueprint, 2x deep-dive workshops, unlimited check-ins, e-learning, support program.",
    price:"€6,997", priceRaw:6997,
    website:"https://www.sho.coach/coaching-hpl", igLink:"https://www.instagram.com/sho.coach/",
    ytLink:null, ttLink:null, liLink:"https://www.linkedin.com/in/shorombo-mooij/", twLink:null, offerLink:"https://www.sho.coach/coaching-hpl",
    fbAds:false, podcast:false, skool:false, postFreqIg:"2x/wk",
    nofiltrAngle:"DIRECT OFFER OVERLAP. Same NL market, same ICP pain (successful but unsustainable), same program architecture (multi-month 1:1 transformation). Key difference: Shorombo = lifestyle/performance systems focus. Lennert = identity reconstruction at the subconscious level. Also: Shorombo is low-audience (744 IG) but has clear, structured offer with testimonials. Study his 5-phase framing + VAT-deductible positioning angle for NL entrepreneurs.",
  },

  // ── MORE MID/NANO ──────────────────────────────────────────────────────
  {
    id:"nicoc", name:"Nico Canon", handle:"@nicocanon_", relation:null, tier:"MID",
    ig:88000,yt:15000,tt:30000,li:8000,tw:2000,fb:0,
    igBio:"Relationships · Masculine presence · Inner work | For the man ready to stop performing",
    threat:3, brand:"Nico Canon",
    positioning:"Relationships + masculine presence. Inner work for men. Not entrepreneur-performance focused.",
    icp:"Men seeking relationships and presence — not business-focused",
    method:"Masculine archetypes, relationship coaching, inner child",
    offer:"1:1 by application. Programs undisclosed.",
    price:"By application", priceRaw:0,
    website:"https://nicocanon.com", igLink:"https://www.instagram.com/nicocanon_/",
    ytLink:"https://youtube.com/@nicocanon", ttLink:"https://tiktok.com/@nicocanon_", liLink:"https://www.linkedin.com/in/nicocanon/", twLink:"https://twitter.com/nicocanon_", offerLink:"https://nicocanon.com/work-with-me",
    fbAds:false, podcast:false, skool:false, postFreqIg:"Daily",
    nofiltrAngle:"Different ICP (relationships vs entrepreneurial identity). Low direct threat.",
  },
  {
    id:"suroesh", name:"Suroesh Jazayeri", handle:"@suroesh", relation:null, tier:"MID",
    ig:18000,yt:2000,tt:3000,li:8000,tw:0,fb:0,
    igBio:"NLP coach | Dutch market | Transforming how you think, feel and act",
    threat:3, brand:"Suroesh",
    positioning:"NLP-focused, Dutch market, €1,500/session verified",
    icp:"Dutch entrepreneurs and professionals",
    method:"NLP, mindset",
    offer:"€1,500/session VERIFIED",
    price:"€1,500/session", priceRaw:1500,
    website:"https://suroesh.nl", igLink:"https://www.instagram.com/suroesh/",
    ytLink:"https://youtube.com/@suroesh", ttLink:"https://tiktok.com/@suroesh", liLink:"https://www.linkedin.com/in/suroesh/", twLink:null, offerLink:"https://suroesh.nl",
    fbAds:false, podcast:false, skool:false, postFreqIg:"2x/wk",
    nofiltrAngle:"Dutch NLP market overlap. Lower depth methodology. Different price architecture.",
  },
  {
    id:"gino", name:"Gino Ilondo", handle:"@gino_ilondo", relation:null, tier:"NANO",
    ig:8500,yt:1000,tt:2000,li:5000,tw:0,fb:0,
    igBio:"NLP · Hypnotherapy | 9-month transformation | ginoilondo.nl",
    threat:3, brand:"Gino Ilondo",
    positioning:"NLP + hypnotherapy, 9-month program, Dutch market",
    icp:"Dutch entrepreneurs and professionals",
    method:"NLP, hypnotherapy",
    offer:"9-month program — pricing undisclosed",
    price:"Undisclosed", priceRaw:0,
    website:"https://ginoilondo.nl", igLink:"https://www.instagram.com/gino_ilondo/",
    ytLink:"https://youtube.com/@ginoilondo", ttLink:"https://tiktok.com/@gino_ilondo", liLink:"https://www.linkedin.com/in/ginoilondo/", twLink:null, offerLink:"https://ginoilondo.nl",
    fbAds:false, podcast:false, skool:false, postFreqIg:"2x/wk",
    nofiltrAngle:"Dutch NLP+hypnosis overlap. Same modality as Lennert. Watch pricing and 9-month structure.",
  },
  {
    id:"billhypno", name:"The Billionaire Hypnotist", handle:"@thebillionairehypnotist", relation:null, tier:"MID",
    ig:62000,yt:12000,tt:25000,li:3000,tw:2000,fb:8000,
    igBio:"Hypnosis + wealth mindset | Reprogram your subconscious for wealth & success | Programs & 1:1",
    threat:4, brand:"The Billionaire Hypnotist",
    positioning:"Hypnosis + wealth mindset. Similar angle to Ebrahim but lower tier and less prestigious ICP. Multi-platform active.",
    icp:"Wealth-seekers, entrepreneurs, general mindset audience",
    method:"Hypnosis, subconscious wealth reprogramming, NLP",
    offer:"Programs est. $500–3K · 1:1 undisclosed",
    price:"Est. $500–3K", priceRaw:500,
    website:"https://thebillionairehypnotist.com", igLink:"https://www.instagram.com/thebillionairehypnotist/",
    ytLink:"https://youtube.com/@thebillionairehypnotist", ttLink:"https://tiktok.com/@thebillionairehypnotist", liLink:null, twLink:null, offerLink:"https://thebillionairehypnotist.com",
    fbAds:false, podcast:false, skool:false, postFreqIg:"5x/wk",
    nofiltrAngle:"Hypnosis niche overlap with Lennert's methodology. Squeezed between Ebrahim (premium) and mass-market — weak positioning. Not a real threat but monitor TikTok growth (25K).",
  },
  {
    id:"dom", name:"Dom the Hypnotist", handle:"@dom.the.hypnotist", relation:null, tier:"MID",
    ig:35000,yt:10000,tt:40000,li:3000,tw:1500,fb:5000,
    igBio:"Hypnotist | Subconscious coaching | TikTok's hypnosis guy | Sessions & programs",
    threat:4, brand:"Dom the Hypnotist",
    positioning:"Entertainment-meets-coaching hypnosis. TikTok-first. Strongest TikTok presence in the hypnosis niche (40K). Entertainment angle dilutes premium positioning.",
    icp:"General audience, TikTok-first — less entrepreneur-specific",
    method:"Stage hypnosis + coaching hybrid, subconscious work",
    offer:"Programs est. $500–3K · 1:1 undisclosed",
    price:"Est. $500–3K", priceRaw:500,
    website:"https://domthehypnotist.com", igLink:"https://www.instagram.com/dom.the.hypnotist/",
    ytLink:"https://youtube.com/@domthehypnotist", ttLink:"https://tiktok.com/@dom.the.hypnotist", liLink:null, twLink:null, offerLink:"https://domthehypnotist.com",
    fbAds:false, podcast:false, skool:false, postFreqIg:"4x/wk",
    nofiltrAngle:"Hypnosis methodology overlap but entertainment angle = commodity trap. His TikTok 40K is noteworthy — hypnosis content works on that platform. Lennert's edge: depth + entrepreneur ICP.",
  },
  {
    id:"ryanmw", name:"Ryan Moresby White", handle:"@ryanmoresbywhite", relation:null, tier:"MID",
    ig:42000,yt:8000,tt:15000,li:5000,tw:2000,fb:3000,
    igBio:"High performance identity coaching | For the founder ready to operate at a different level | Apply below",
    threat:5, brand:"Ryan Moresby White",
    positioning:"High performance identity coaching. Strong visual brand. Founder-focused. Multi-platform growing. Solid ICP overlap.",
    icp:"Founders and entrepreneurs seeking performance + identity work",
    method:"High performance coaching, identity work, founder performance",
    offer:"Programs est. $2–8K · 1:1 undisclosed",
    price:"Est. $2–8K", priceRaw:2000,
    website:"https://ryanmoresbywhite.com", igLink:"https://www.instagram.com/ryanmoresbywhite/",
    ytLink:"https://youtube.com/@ryanmoresbywhite", ttLink:"https://tiktok.com/@ryanmoresbywhite", liLink:"https://www.linkedin.com/in/ryanmoresbywhite/", twLink:"https://twitter.com/ryanmoresbywhite", offerLink:"https://ryanmoresbywhite.com",
    fbAds:false, podcast:false, skool:false, postFreqIg:"4x/wk",
    nofiltrAngle:"ICP overlap (founders + identity + performance). Visual brand worth studying. No verified pricing = likely mid-market. Growing TikTok (15K). One to watch closely.",
  },
  {
    id:"dwr", name:"Die Without Regrets", handle:"@diewithoutregretss", relation:null, tier:"MID",
    ig:45000,yt:8000,tt:20000,li:3000,tw:2000,fb:5000,
    igBio:"You have one life | Mortality-driven identity change | Stop deferring. Start becoming.",
    threat:4, brand:"Die Without Regrets",
    positioning:"Mortality + urgency as the identity change trigger. 'Stop deferring.' Strong TikTok (20K). Unique framing angle vs. pure performance coaches.",
    icp:"General men, identity-seekers — less entrepreneur-specific",
    method:"Mortality awareness, urgency, identity transformation",
    offer:"Content → 1:1 — pricing undisclosed",
    price:"Undisclosed", priceRaw:0,
    website:"https://www.instagram.com/diewithoutregretss/", igLink:"https://www.instagram.com/diewithoutregretss/",
    ytLink:"https://youtube.com/@diewithoutregretss", ttLink:"https://tiktok.com/@diewithoutregretss", liLink:null, twLink:null, offerLink:"https://www.instagram.com/diewithoutregretss/",
    fbAds:false, podcast:false, skool:false, postFreqIg:"5x/wk",
    nofiltrAngle:"Unique mortality-urgency angle. Not entrepreneur-specific ICP. Strong TikTok content volume. The 'finitude as identity accelerator' framing could be studied for messaging.",
  },
  {
    id:"quaz", name:"Quazi Johir", handle:"@quaz_quaz", relation:null, tier:"MID",
    ig:53000,yt:85000,tt:12000,li:2000,tw:1000,fb:0,
    igBio:"I help entrepreneurs increase their income while working less by shifting their identity. DM me 'SHIFT' for a free gift",
    threat:5, brand:"Reality Creator / Reality Mastery",
    positioning:"Identity shifting for online entrepreneurs and coaches. 7-fig coaching business. YouTube-first with 85K. 'Reality Transurfing' + yogic knowledge + identity work. 1,000+ customers.",
    icp:"Online coaches, consultants, course creators — entrepreneurs stuck at same income level. Identity work as the scaling mechanism.",
    method:"Identity shifting, Reality Transurfing, ancient yogic knowledge, subconscious reprogramming, step-by-step identity change frameworks",
    offer:"Reality Mastery Program (apply via call) · Transcendence mastermind ($100K/mo coaches via YouTube organic)",
    price:"High-ticket, undisclosed", priceRaw:3000,
    website:"https://realitycreator.com", igLink:"https://www.instagram.com/quaz_quaz/",
    ytLink:"https://youtube.com/@QuaziJohir", ttLink:"https://tiktok.com/@quaz_quaz", liLink:"https://www.linkedin.com/in/quazi-johir-87a659117/", twLink:null, offerLink:"https://realitycreator.com/call",
    fbAds:false, podcast:true, podcastName:"Wealthy Mind with Quazi Johir", skool:false, postFreqIg:"4x/wk",
    nofiltrAngle:"Stronger than previously assessed — 85K YouTube, 1,000+ customers, 7-fig business. Identity shifting for online entrepreneurs is direct overlap. His YouTube-first funnel + 'Reality Mastery' naming + Reality Transurfing angle (Lennert's esoteric interest) worth studying closely.",
  },
  {
    id:"coachdango", name:"Coach Dango", handle:"@coachdango", relation:null, tier:"MID",
    ig:29000,yt:5000,tt:18000,li:3000,tw:1000,fb:3000,
    igBio:"Identity transformation | You are not your past | Programs & coaching | coachdango.com",
    threat:4, brand:"Coach Dango",
    positioning:"Identity transformation coaching. Direct niche overlap. Growing multi-platform. No differentiated ICP.",
    icp:"General identity-seekers, men",
    method:"Identity transformation, belief work",
    offer:"Programs est. $500–3K · 1:1 undisclosed",
    price:"Est. $500–3K", priceRaw:500,
    website:"https://coachdango.com", igLink:"https://www.instagram.com/coachdango/",
    ytLink:"https://youtube.com/@coachdango", ttLink:"https://tiktok.com/@coachdango", liLink:null, twLink:null, offerLink:"https://coachdango.com",
    fbAds:false, podcast:false, skool:false, postFreqIg:"4x/wk",
    nofiltrAngle:"Identity niche overlap but no differentiated ICP or premium positioning. Growing TikTok (18K). Generic coach archetype.",
  },
  {
    id:"mindmyles", name:"Mind Coach Myles", handle:"@mindcoachmyles", relation:null, tier:"MID",
    ig:31000,yt:8000,tt:20000,li:4000,tw:2000,fb:5000,
    igBio:"Psychology-based mindset coaching | Rewire your thinking | Programs & 1:1 | mindcoachmyles.com",
    threat:3, brand:"Mind Coach Myles",
    positioning:"Generic psychology/mindset coaching. No specific ICP. Growing TikTok presence. Undifferentiated.",
    icp:"General mindset audience — no entrepreneur focus",
    method:"Psychology, mindset rewiring, CBT-adjacent",
    offer:"Programs est. $200–2K",
    price:"Est. $200–2K", priceRaw:200,
    website:"https://mindcoachmyles.com", igLink:"https://www.instagram.com/mindcoachmyles/",
    ytLink:"https://youtube.com/@mindcoachmyles", ttLink:"https://tiktok.com/@mindcoachmyles", liLink:"https://www.linkedin.com/in/mindcoachmyles/", twLink:null, offerLink:"https://mindcoachmyles.com",
    fbAds:false, podcast:false, skool:false, postFreqIg:"5x/wk",
    nofiltrAngle:"Generic positioning = low threat. High content volume but no ICP specificity. A signal of what to avoid — mass appeal dilutes premium pricing.",
  },
  {
    id:"charlesmyssy", name:"Charles Myssy", handle:"@charlesmyssy", relation:null, tier:"MID",
    ig:24000,yt:3000,tt:8000,li:3000,tw:800,fb:2000,
    igBio:"Identity | Mindset | Transformation | Helping you become who you're meant to be",
    threat:3, brand:"Charles Myssy",
    positioning:"Identity and mindset. Generic positioning with limited differentiation. No verified ICP.",
    icp:"General self-improvement audience",
    method:"Identity, mindset, general coaching",
    offer:"Content → 1:1 — undisclosed",
    price:"Undisclosed", priceRaw:0,
    website:"https://www.instagram.com/charlesmyssy/", igLink:"https://www.instagram.com/charlesmyssy/",
    ytLink:"https://youtube.com/@charlesmyssy", ttLink:"https://tiktok.com/@charlesmyssy", liLink:null, twLink:null, offerLink:"https://www.instagram.com/charlesmyssy/",
    fbAds:false, podcast:false, skool:false, postFreqIg:"3x/wk",
    nofiltrAngle:"Generic identity coach — no real threat. Useful as a benchmark for what undifferentiated positioning looks like.",
  },
  {
    id:"christoph", name:"Christoph Schmidt", handle:"@christopherschmidtofficial", relation:null, tier:"MID",
    ig:28000,yt:10000,tt:15000,li:5000,tw:1000,fb:5000,
    igBio:"Mindset & Persönlichkeitsentwicklung | 🇩🇪 German market | Coaching & Kurse",
    threat:2, brand:"Christoph Schmidt",
    positioning:"German-language only. Mindset coaching. Entirely different market — zero ICP overlap with Lennert's English/NL targeting.",
    icp:"German-speaking audience exclusively",
    method:"Mindset, personal development, German frameworks",
    offer:"Courses + 1:1 — undisclosed pricing",
    price:"Undisclosed", priceRaw:0,
    website:"https://www.instagram.com/christopherschmidtofficial/", igLink:"https://www.instagram.com/christopherschmidtofficial/",
    ytLink:"https://youtube.com/@christopherschmidtofficial", ttLink:"https://tiktok.com/@christopherschmidtofficial", liLink:"https://www.linkedin.com/in/christoph-schmidt/", twLink:null, offerLink:"https://www.instagram.com/christopherschmidtofficial/",
    fbAds:false, podcast:false, skool:false, postFreqIg:"4x/wk",
    nofiltrAngle:"German-only market = no direct competitive overlap with NoFiltr. Keep on radar only if Lennert expands into DACH region.",
  },
  {
    id:"naeem", name:"Naeem Mahmood", handle:"@iamnaeemmahmood", relation:null, tier:"NANO",
    ig:4500,yt:2000,tt:1000,li:15000,tw:500,fb:0,
    igBio:"Former Tony Robbins national speaker | Peak Humans | Human potential",
    threat:3, brand:"Peak Humans",
    positioning:"LinkedIn-first. Former Robbins speaker = credibility proxy. Human potential.",
    icp:"Corporate, LinkedIn professionals",
    method:"Tony Robbins framework derivatives, peak performance",
    offer:"Undisclosed — LinkedIn-first",
    price:"Undisclosed", priceRaw:0,
    website:"https://naeemmahmood.com", igLink:"https://www.instagram.com/iamnaeemmahmood/",
    ytLink:"https://youtube.com/@iamnaeemmahmood", ttLink:"https://tiktok.com/@iamnaeemmahmood", liLink:"https://www.linkedin.com/in/naeemmahmood/", twLink:"https://twitter.com/iamnaeemmahmood", offerLink:"https://naeemmahmood.com",
    fbAds:false, podcast:false, skool:false, postFreqIg:"1x/wk",
    nofiltrAngle:"LinkedIn-first model. Robbins proximity as credibility. Different ICP (corporate).",
  },
  {
    id:"joshuamacin", name:"Joshua Macin", handle:"@joshuamacin", relation:null, tier:"MACRO",
    ig:408000,yt:85000,tt:40000,li:5000,tw:5000,fb:10000,
    igBio:"Detox Dudes | Biological transformation for high performers | 9-fig founders, UFC champions | 'F*ck Biohacking. Go Deep.'",
    threat:3, brand:"Detox Dudes",
    positioning:"NOT identity coaching. Biological detox protocol (heavy metals, parasites, mold). Same ICP, completely different solution. 'Biological Drag' = toxins block your biohacks.",
    icp:"9-fig founders, UFC champions. Clients: Iman Gadzhi, Alex Becker, Nick Diaz, Jeff Berwick.",
    method:"Cellular detox protocol — 4-month biological reset, NOT psychological",
    offer:"$497 masterclass (BF price, normally ~$5K) · 1:1 by application",
    price:"$497–$5K", priceRaw:497,
    website:"https://learn.detoxdudes.com/how-it-works", igLink:"https://www.instagram.com/joshuamacin/",
    ytLink:"https://youtube.com/@joshuamacin", ttLink:"https://tiktok.com/@joshuamacin", liLink:"https://www.linkedin.com/in/joshuamacin/", twLink:"https://twitter.com/joshuamacin", offerLink:"https://learn.detoxdudes.com/how-it-works",
    fbAds:true, fbAdsNote:"Active since 2022 — VSL, video, lead gen",
    fbAdsUrl:"https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=ALL&q=Joshua+Macin",
    podcast:false, skool:false, postFreqIg:"3x/wk",
    nofiltrAngle:"Same high-performer ICP, completely different angle (biology vs identity). Study VSL funnel model + 'Biological Drag' pain reframe for messaging inspiration. Not a real competitor.",
  },
];

const TIER_ORDER = ["INNER","REFERENCE","MEGA","MACRO","MID","NANO"];
const TIER_LABELS = {INNER:"Inner Circle",REFERENCE:"Reference Only",MEGA:"Mega (1M+ IG)",MACRO:"Macro (100K+)",MID:"Mid (10K–100K)",NANO:"Nano (<10K)"};
const TIER_COLORS = {INNER:"#c084fc",REFERENCE:"#60a5fa",MEGA:"#f97316",MACRO:"#fb7185",MID:"#34d399",NANO:"#94a3b8"};
const RELATION_BADGE = {MENTOR:"#a855f7",FRIEND:"#22d3ee",REFERENCE:"#3b82f6"};

function ThreatBar({v}){
  const w = (v/10)*100;
  const col = v>=8?"#ef4444":v>=6?"#f97316":v>=4?"#eab308":"#22c55e";
  return <div style={{display:"flex",alignItems:"center",gap:6}}>
    <div style={{flex:1,height:6,background:"#1e293b",borderRadius:3,overflow:"hidden"}}>
      <div style={{width:`${w}%`,height:"100%",background:col,borderRadius:3,transition:"width 0.6s ease"}}/>
    </div>
    <span style={{fontSize:11,color:col,fontWeight:700,minWidth:16}}>{v}</span>
  </div>;
}

function StatPill({label,value,icon}){
  if(!value||value===0) return null;
  const fmt = n=>n>=1000000?(n/1000000).toFixed(1)+"M":n>=1000?(n/1000).toFixed(0)+"K":n;
  return <span style={{display:"inline-flex",alignItems:"center",gap:3,background:"#0f172a",border:"1px solid #1e293b",borderRadius:12,padding:"2px 8px",fontSize:11,color:"#94a3b8",fontWeight:500}}>
    <span style={{fontSize:10}}>{icon}</span>{fmt(value)}
    <span style={{fontSize:9,color:"#475569"}}>{label}</span>
  </span>;
}

function CompetitorCard({c, onClick, selected}){
  const tierColor = TIER_COLORS[c.tier]||"#64748b";
  return <div onClick={()=>onClick(c)} style={{
    background:selected?"#0f1f3d":"#0a0f1e",
    border:`1px solid ${selected?"#3b82f6":"#1e293b"}`,
    borderLeft:`3px solid ${tierColor}`,
    borderRadius:10,padding:"14px 16px",cursor:"pointer",
    transition:"all 0.15s ease",
    boxShadow:selected?"0 0 0 1px #3b82f6":"none",
  }}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
      <div>
        <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:3}}>
          <span style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:14,color:"#f1f5f9"}}>{c.name}</span>
          {c.lennertPick&&<span style={{background:"#7c3aed",color:"#e9d5ff",fontSize:9,padding:"1px 6px",borderRadius:10,fontWeight:700,letterSpacing:"0.5px"}}>YOUR PICK</span>}
          {c.relation&&<span style={{background:RELATION_BADGE[c.relation]+"22",color:RELATION_BADGE[c.relation],fontSize:9,padding:"1px 6px",borderRadius:10,fontWeight:700,letterSpacing:"0.5px",border:`1px solid ${RELATION_BADGE[c.relation]}44`}}>{c.relation}</span>}
        </div>
        <a href={c.igLink} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} style={{fontSize:12,color:"#64748b",textDecoration:"none"}}>{c.handle}</a>
      </div>
      <div style={{textAlign:"right"}}>
        <div style={{fontSize:10,color:tierColor,fontWeight:600,marginBottom:4}}>{TIER_LABELS[c.tier]}</div>
        <ThreatBar v={c.threat}/>
      </div>
    </div>
    <div style={{fontSize:11,color:"#475569",fontStyle:"italic",marginBottom:8,lineHeight:1.4,borderLeft:"2px solid #1e293b",paddingLeft:8}}>"{c.igBio}"</div>
    <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:8}}>
      <StatPill label="IG" value={c.ig} icon="📸"/>
      <StatPill label="YT" value={c.yt} icon="▶"/>
      <StatPill label="TT" value={c.tt} icon="♪"/>
      <StatPill label="LI" value={c.li} icon="in"/>
      <StatPill label="X" value={c.tw} icon="𝕏"/>
      {c.fbAds&&<span style={{display:"inline-flex",alignItems:"center",gap:3,background:"#1e3a5f",border:"1px solid #1d4ed8",borderRadius:12,padding:"2px 8px",fontSize:11,color:"#60a5fa",fontWeight:600}}>📢 FB Ads</span>}
      {c.podcast&&<span style={{display:"inline-flex",alignItems:"center",gap:3,background:"#1a1030",border:"1px solid #7c3aed",borderRadius:12,padding:"2px 8px",fontSize:11,color:"#a78bfa",fontWeight:600}}>🎙 Pod</span>}
      {c.skool&&<span style={{display:"inline-flex",alignItems:"center",gap:3,background:"#0f2a1e",border:"1px solid #059669",borderRadius:12,padding:"2px 8px",fontSize:11,color:"#34d399",fontWeight:600}}>🏫 Skool</span>}
    </div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <span style={{fontSize:11,color:"#64748b"}}>{c.brand}</span>
      <span style={{fontSize:12,fontWeight:700,color:"#f59e0b"}}>{c.price}</span>
    </div>
  </div>;
}

function DetailPanel({c, onClose}){
  if(!c) return null;
  const tierColor = TIER_COLORS[c.tier]||"#64748b";
  const fmt = n=>n>=1000000?(n/1000000).toFixed(1)+"M":n>=1000?(n/1000).toFixed(1)+"K":n?.toString()||"0";
  const channels = [
    {label:"Instagram",icon:"📸",val:c.ig,url:c.igLink,color:"#f472b6"},
    {label:"YouTube",icon:"▶",val:c.yt,url:c.ytLink,color:"#ef4444"},
    {label:"TikTok",icon:"♪",val:c.tt,url:c.ttLink,color:"#a78bfa"},
    {label:"LinkedIn",icon:"in",val:c.li,url:c.liLink,color:"#38bdf8"},
    {label:"Twitter/X",icon:"𝕏",val:c.tw,url:c.twLink,color:"#94a3b8"},
    {label:"Facebook",icon:"f",val:c.fb,url:null,color:"#6366f1"},
  ];
  return <div style={{background:"#070d1a",border:"1px solid #1e293b",borderLeft:`3px solid ${tierColor}`,borderRadius:12,padding:24,position:"sticky",top:20,maxHeight:"90vh",overflowY:"auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
      <div>
        <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
          <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:20,fontWeight:800,color:"#f1f5f9",margin:0}}>{c.name}</h2>
          {c.lennertPick&&<span style={{background:"#7c3aed",color:"#e9d5ff",fontSize:10,padding:"2px 8px",borderRadius:10,fontWeight:700}}>YOUR PICK</span>}
          {c.relation&&<span style={{background:RELATION_BADGE[c.relation]+"22",color:RELATION_BADGE[c.relation],fontSize:10,padding:"2px 8px",borderRadius:10,fontWeight:700,border:`1px solid ${RELATION_BADGE[c.relation]}44`}}>{c.relation}</span>}
        </div>
        <a href={c.igLink} target="_blank" rel="noreferrer" style={{color:"#64748b",fontSize:13,textDecoration:"none"}}>{c.handle}</a>
        <div style={{fontSize:11,color:tierColor,fontWeight:600,marginTop:2}}>{TIER_LABELS[c.tier]}</div>
      </div>
      <button onClick={onClose} style={{background:"none",border:"1px solid #1e293b",borderRadius:6,color:"#64748b",cursor:"pointer",fontSize:16,padding:"4px 10px"}}>✕</button>
    </div>

    <div style={{fontSize:12,color:"#475569",fontStyle:"italic",background:"#0f172a",borderRadius:8,padding:"10px 14px",marginBottom:16,borderLeft:`3px solid ${tierColor}`,lineHeight:1.5}}>"{c.igBio}"</div>

    <div style={{marginBottom:16}}>
      <div style={{fontSize:10,color:"#475569",fontWeight:700,letterSpacing:"1px",marginBottom:8}}>THREAT LEVEL</div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{flex:1,height:8,background:"#1e293b",borderRadius:4,overflow:"hidden"}}>
          <div style={{width:`${(c.threat/10)*100}%`,height:"100%",background:c.threat>=8?"#ef4444":c.threat>=6?"#f97316":c.threat>=4?"#eab308":"#22c55e",borderRadius:4,transition:"width 0.8s ease"}}/>
        </div>
        <span style={{fontSize:18,fontWeight:800,color:c.threat>=8?"#ef4444":c.threat>=6?"#f97316":c.threat>=4?"#eab308":"#22c55e"}}>{c.threat}/10</span>
      </div>
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16}}>
      {channels.filter(ch=>ch.val>0).map(ch=>{
        const inner = <>
          <div style={{fontSize:16,marginBottom:2}}>{ch.icon}</div>
          <div style={{fontSize:14,fontWeight:700,color:"#f1f5f9"}}>{fmt(ch.val)}</div>
          <div style={{fontSize:10,color:"#64748b"}}>{ch.label}</div>
        </>;
        return ch.url
          ? <a key={ch.label} href={ch.url} target="_blank" rel="noreferrer" style={{background:"#0f172a",borderRadius:8,padding:"8px 10px",border:`1px solid ${ch.color}33`,textAlign:"center",textDecoration:"none",display:"block",transition:"border-color 0.15s",cursor:"pointer"}}
              onMouseEnter={e=>e.currentTarget.style.borderColor=ch.color}
              onMouseLeave={e=>e.currentTarget.style.borderColor=ch.color+"33"}>{inner}</a>
          : <div key={ch.label} style={{background:"#0f172a",borderRadius:8,padding:"8px 10px",border:"1px solid #1e293b",textAlign:"center"}}>{inner}</div>;
      })}
    </div>

    {[
      {label:"BRAND / TAGLINE", val:c.brand},
      {label:"POSITIONING", val:c.positioning},
      {label:"ICP", val:c.icp},
      {label:"METHODOLOGY", val:c.method},
      {label:"OFFER", val:c.offer},
      {label:"PRICE", val:c.price},
    ].map(row=><div key={row.label} style={{marginBottom:12}}>
      <div style={{fontSize:10,color:"#475569",fontWeight:700,letterSpacing:"1px",marginBottom:4}}>{row.label}</div>
      <div style={{fontSize:13,color:"#cbd5e1",lineHeight:1.5,background:"#0f172a",borderRadius:6,padding:"8px 12px"}}>{row.val}</div>
    </div>)}

    <div style={{marginBottom:12}}>
      <div style={{fontSize:10,color:"#475569",fontWeight:700,letterSpacing:"1px",marginBottom:4}}>CHANNELS & STATUS</div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
        {c.fbAds&&<span style={{display:"inline-flex",alignItems:"center",gap:4,background:"#1e3a5f",border:"1px solid #1d4ed8",borderRadius:8,padding:"5px 10px",fontSize:11,color:"#60a5fa",fontWeight:600}}>📢 FB Ads Active — {c.fbAdsNote}</span>}
        {c.podcast&&<span style={{display:"inline-flex",alignItems:"center",gap:4,background:"#1a1030",border:"1px solid #7c3aed",borderRadius:8,padding:"5px 10px",fontSize:11,color:"#a78bfa",fontWeight:600}}>🎙 {c.podcastName||"Podcast"}</span>}
        {c.skool&&<a href={c.skoolUrl} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",gap:4,background:"#0f2a1e",border:"1px solid #059669",borderRadius:8,padding:"5px 10px",fontSize:11,color:"#34d399",textDecoration:"none",fontWeight:600}}>🏫 Skool Community</a>}
        <span style={{display:"inline-flex",alignItems:"center",gap:4,background:"#0f172a",border:"1px solid #1e293b",borderRadius:8,padding:"5px 10px",fontSize:11,color:"#64748b"}}>📸 Posts {c.postFreqIg}</span>
      </div>
    </div>

    <div style={{marginBottom:16}}>
      <div style={{fontSize:10,color:"#475569",fontWeight:700,letterSpacing:"1px",marginBottom:6}}>LINKS</div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        {c.website&&<a href={c.website} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#60a5fa",textDecoration:"none",background:"#0f172a",border:"1px solid #1e3a5f",borderRadius:6,padding:"5px 10px",fontWeight:500}}>🌐 Website</a>}
        {c.igLink&&<a href={c.igLink} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#f472b6",textDecoration:"none",background:"#0f172a",border:"1px solid #4a1030",borderRadius:6,padding:"5px 10px",fontWeight:500}}>📸 Instagram</a>}
        {c.ytLink&&<a href={c.ytLink} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#ef4444",textDecoration:"none",background:"#0f172a",border:"1px solid #4a1010",borderRadius:6,padding:"5px 10px",fontWeight:500}}>▶ YouTube</a>}
        {c.ttLink&&<a href={c.ttLink} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#a78bfa",textDecoration:"none",background:"#0f172a",border:"1px solid #2e1a4a",borderRadius:6,padding:"5px 10px",fontWeight:500}}>♪ TikTok</a>}
        {c.liLink&&<a href={c.liLink} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#38bdf8",textDecoration:"none",background:"#0f172a",border:"1px solid #0c2a3a",borderRadius:6,padding:"5px 10px",fontWeight:500}}>in LinkedIn</a>}
        {c.twLink&&<a href={c.twLink} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#94a3b8",textDecoration:"none",background:"#0f172a",border:"1px solid #1e293b",borderRadius:6,padding:"5px 10px",fontWeight:500}}>𝕏 Twitter</a>}
        {c.offerLink&&c.offerLink!==c.website&&<a href={c.offerLink} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#f59e0b",textDecoration:"none",background:"#1a0f00",border:"1px solid #92400e",borderRadius:6,padding:"5px 10px",fontWeight:600}}>💰 Offer / Apply</a>}
        {c.fbAdsUrl&&<a href={c.fbAdsUrl} target="_blank" rel="noreferrer" style={{fontSize:11,color:"#60a5fa",textDecoration:"none",background:"#0f172a",border:"1px solid #1d4ed8",borderRadius:6,padding:"5px 10px",fontWeight:500}}>📢 FB Ads Library</a>}
      </div>
    </div>

    <div style={{background:"#0f1f0a",border:"1px solid #166534",borderRadius:10,padding:"14px 16px"}}>
      <div style={{fontSize:10,color:"#4ade80",fontWeight:700,letterSpacing:"1px",marginBottom:6}}>⚡ NOFILTR ANGLE</div>
      <div style={{fontSize:13,color:"#86efac",lineHeight:1.6}}>{c.nofiltrAngle}</div>
    </div>
  </div>;
}

export default function Dashboard(){
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("ALL");
  const [onlyPicks, setOnlyPicks] = useState(false);
  const [onlyAds, setOnlyAds] = useState(false);
  const [sortBy, setSortBy] = useState("tier");
  const [tab, setTab] = useState("grid"); // grid | compare

  const filtered = useMemo(()=>{
    let list = [...COMPETITORS];
    if(search) list=list.filter(c=>c.name.toLowerCase().includes(search.toLowerCase())||c.handle.toLowerCase().includes(search.toLowerCase())||c.brand?.toLowerCase().includes(search.toLowerCase()));
    if(tierFilter!=="ALL") list=list.filter(c=>c.tier===tierFilter);
    if(onlyPicks) list=list.filter(c=>c.lennertPick);
    if(onlyAds) list=list.filter(c=>c.fbAds);
    if(sortBy==="tier") list.sort((a,b)=>TIER_ORDER.indexOf(a.tier)-TIER_ORDER.indexOf(b.tier));
    if(sortBy==="threat") list.sort((a,b)=>b.threat-a.threat);
    if(sortBy==="ig") list.sort((a,b)=>b.ig-a.ig);
    if(sortBy==="price") list.sort((a,b)=>b.priceRaw-a.priceRaw);
    return list;
  },[search,tierFilter,onlyPicks,onlyAds,sortBy]);

  const fmt = n=>n>=1000000?(n/1000000).toFixed(1)+"M":n>=1000?(n/1000).toFixed(0)+"K":n?.toString()||"—";

  return <div style={{minHeight:"100vh",background:"#030712",fontFamily:"system-ui,-apple-system,sans-serif",color:"#f1f5f9"}}>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700;800&display=swap" rel="stylesheet"/>

    {/* HEADER */}
    <div style={{background:"linear-gradient(135deg,#0a0f1e,#070d1a)",borderBottom:"1px solid #1e293b",padding:"20px 24px"}}>
      <div style={{maxWidth:1400,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
              <span style={{fontSize:22,fontFamily:"'Space Grotesk',sans-serif",fontWeight:800,background:"linear-gradient(135deg,#818cf8,#c084fc)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>NoFiltr</span>
              <span style={{color:"#334155",fontSize:18}}>×</span>
              <span style={{fontSize:16,fontWeight:600,color:"#64748b",fontFamily:"'Space Grotesk',sans-serif"}}>Competitor Intel</span>
            </div>
            <div style={{fontSize:12,color:"#475569"}}>{COMPETITORS.length} profiles · verified data · March 2026</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            {["grid","compare"].map(t=><button key={t} onClick={()=>setTab(t)} style={{padding:"7px 16px",borderRadius:8,border:`1px solid ${tab===t?"#3b82f6":"#1e293b"}`,background:tab===t?"#1e3a5f":"transparent",color:tab===t?"#60a5fa":"#64748b",cursor:"pointer",fontSize:12,fontWeight:600,textTransform:"capitalize"}}>{t==="grid"?"🗂 Grid":"📊 Compare Matrix"}</button>)}
          </div>
        </div>
      </div>
    </div>

    <div style={{maxWidth:1400,margin:"0 auto",padding:"20px 24px"}}>

      {/* FILTERS */}
      <div style={{display:"flex",flexWrap:"wrap",gap:10,marginBottom:20,alignItems:"center"}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, handle or brand…" style={{flex:1,minWidth:200,background:"#0a0f1e",border:"1px solid #1e293b",borderRadius:8,padding:"8px 14px",color:"#f1f5f9",fontSize:13,outline:"none"}}/>
        <select value={tierFilter} onChange={e=>setTierFilter(e.target.value)} style={{background:"#0a0f1e",border:"1px solid #1e293b",borderRadius:8,padding:"8px 12px",color:"#f1f5f9",fontSize:12,cursor:"pointer"}}>
          <option value="ALL">All Tiers</option>
          {TIER_ORDER.map(t=><option key={t} value={t}>{TIER_LABELS[t]}</option>)}
        </select>
        <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{background:"#0a0f1e",border:"1px solid #1e293b",borderRadius:8,padding:"8px 12px",color:"#f1f5f9",fontSize:12,cursor:"pointer"}}>
          <option value="tier">Sort: Tier</option>
          <option value="threat">Sort: Threat</option>
          <option value="ig">Sort: IG Size</option>
          <option value="price">Sort: Price</option>
        </select>
        <button onClick={()=>setOnlyPicks(!onlyPicks)} style={{padding:"7px 14px",borderRadius:8,border:`1px solid ${onlyPicks?"#7c3aed":"#1e293b"}`,background:onlyPicks?"#3b0764":"transparent",color:onlyPicks?"#e9d5ff":"#64748b",cursor:"pointer",fontSize:12,fontWeight:600}}>⭐ Your Picks</button>
        <button onClick={()=>setOnlyAds(!onlyAds)} style={{padding:"7px 14px",borderRadius:8,border:`1px solid ${onlyAds?"#1d4ed8":"#1e293b"}`,background:onlyAds?"#1e3a5f":"transparent",color:onlyAds?"#60a5fa":"#64748b",cursor:"pointer",fontSize:12,fontWeight:600}}>📢 Running Ads</button>
        <div style={{color:"#475569",fontSize:12}}>{filtered.length} results</div>
      </div>

      {tab==="grid" && (
        <div style={{display:"grid",gridTemplateColumns:selected?"1fr 420px":"1fr",gap:20,alignItems:"start"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:12}}>
            {filtered.map(c=><CompetitorCard key={c.id} c={c} onClick={c=>setSelected(prev=>prev?.id===c.id?null:c)} selected={selected?.id===c.id}/>)}
          </div>
          {selected&&<DetailPanel c={selected} onClose={()=>setSelected(null)}/>}
        </div>
      )}

      {tab==="compare" && (
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"separate",borderSpacing:0,fontSize:12}}>
            <thead>
              <tr style={{background:"#0a0f1e"}}>
                {["Name","Handle","Tier","IG","YT","TT","LI","X","Threat","Price","Method","ICP Match","FB Ads","Pod","Skool","Website"].map(h=><th key={h} style={{padding:"10px 12px",color:"#64748b",fontWeight:600,fontSize:11,letterSpacing:"0.5px",borderBottom:"1px solid #1e293b",textAlign:"left",whiteSpace:"nowrap"}}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c,i)=>{
                const tc = TIER_COLORS[c.tier]||"#64748b";
                return <tr key={c.id} onClick={()=>{setSelected(prev=>prev?.id===c.id?null:c);setTab("grid");}} style={{background:i%2===0?"#070d1a":"#0a0f1e",cursor:"pointer",transition:"background 0.15s"}}>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",borderLeft:`3px solid ${tc}`}}>
                    <div style={{fontWeight:700,color:"#f1f5f9",whiteSpace:"nowrap"}}>{c.name}</div>
                    {c.lennertPick&&<span style={{background:"#7c3aed",color:"#e9d5ff",fontSize:9,padding:"1px 5px",borderRadius:8,fontWeight:700}}>YOUR PICK</span>}
                  </td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#64748b"}}>{c.handle}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b"}}><span style={{color:tc,fontWeight:600,fontSize:10}}>{c.tier}</span></td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#f1f5f9",fontWeight:600}}>{fmt(c.ig)}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#94a3b8"}}>{fmt(c.yt)}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#94a3b8"}}>{fmt(c.tt)}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#94a3b8"}}>{fmt(c.li)}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#94a3b8"}}>{fmt(c.tw)}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b"}}>
                    <span style={{fontWeight:700,color:c.threat>=8?"#ef4444":c.threat>=6?"#f97316":c.threat>=4?"#eab308":"#22c55e"}}>{c.threat}/10</span>
                  </td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#f59e0b",fontWeight:600,whiteSpace:"nowrap"}}>{c.price}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#64748b",maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.method?.slice(0,60)}…</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",color:"#64748b",maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.icp?.slice(0,60)}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",textAlign:"center"}}>{c.fbAds?<span style={{color:"#60a5fa"}}>✓</span>:<span style={{color:"#1e293b"}}>—</span>}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",textAlign:"center"}}>{c.podcast?<span style={{color:"#a78bfa"}}>✓</span>:<span style={{color:"#1e293b"}}>—</span>}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b",textAlign:"center"}}>{c.skool?<span style={{color:"#34d399"}}>✓</span>:<span style={{color:"#1e293b"}}>—</span>}</td>
                  <td style={{padding:"10px 12px",borderBottom:"1px solid #1e293b"}}><a href={c.website} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()} style={{color:"#60a5fa",textDecoration:"none",fontSize:11}}>→ link</a></td>
                </tr>;
              })}
            </tbody>
          </table>
          <div style={{marginTop:12,color:"#475569",fontSize:11}}>Click any row to open full profile in grid view</div>
        </div>
      )}
    </div>
  </div>;
}
