/* ═══════════════════════════════════════════════════════════
   TiaretHub — Consolidated Mock Data
   Centralized mock data for platform-wide demo consistency.
═══════════════════════════════════════════════════════════ */

/* ── Categories (fallback — normally from DB) ── */
export const MOCK_CATEGORIES = [
  { id: 1, name: "Plumbing", icon: "🔧", color: "#1a1a2e", image_url: "https://images.unsplash.com/photo-1676210134188-4c05dd172f89?q=80" },
  { id: 2, name: "Electrical", icon: "⚡", color: "#1971c2", image_url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
  { id: 3, name: "Painting", icon: "🎨", color: "#2f9e44", image_url: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=400&q=80" },
  { id: 4, name: "Carpentry", icon: "🪚", color: "#7048e8", image_url: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80" },
  { id: 5, name: "AC & HVAC", icon: "❄️", color: "#0ca678", image_url: "https://images.unsplash.com/photo-1737012197886-7d5a52ded45b?q=80" },
  { id: 6, name: "Cleaning", icon: "🧹", color: "#e64980", image_url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80" },
  { id: 7, name: "Gardening", icon: "🌿", color: "#f76707", image_url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80" },
  { id: 8, name: "Construction", icon: "🏗️", color: "#1a1a2e", image_url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" },
];

/* ── Providers (mock — Group 2 handles real data) ── */
export const MOCK_PROVIDERS = [
  {
    id: 1, name: "Karim Boudiaf", profession: "Master Plumber", location: "Tiaret, Hay Salam",
    rating: 4.9, reviews: 87, phone: "+213 555 01 23 45", available: true, initials: "KB", color: "#e8590c",
    yearsExperience: 10, memberSince: "2021", verified: true, identityVerified: true,
    badges: ["Top Rated", "Verified", "Fast Response"], responseRate: 98, avgResponseTime: "< 1 hour",
    category: "Plumbing",
    completedJobs: 312, satisfactionRate: 99, hourlyRate: "1500 DA",
    fixedPrices: [
      { service: "Leak Repair", price: "2000 DA", duration: "1-2 hrs" },
      { service: "Pipe Installation", price: "5000 DA", duration: "3-5 hrs" },
      { service: "Bathroom Fitting", price: "12000 DA", duration: "1-2 days" },
      { service: "Water Heater", price: "3500 DA", duration: "2-3 hrs" },
    ],
    serviceArea: ["Tiaret Centre", "Hay Salam", "Hay Khaled", "Hay Douar", "Hay Bamaarouf", "Ksar Chellala"],
    maxDistance: "50 km",
    workingHours: { Mon: "08:00 - 18:00", Tue: "08:00 - 18:00", Wed: "08:00 - 18:00", Thu: "08:00 - 18:00", Fri: "08:00 - 12:00", Sat: "09:00 - 16:00", Sun: "Closed" },
    bio: "10+ years of experience in residential and commercial plumbing in Tiaret.",
    skills: ["Leak Repair", "Pipe Installation", "Bathroom Fitting", "Water Heaters"],
    photos: [
      "https://images.unsplash.com/photo-1585704032915-c3400305e979?w=600&q=80",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    ],
  },
  {
    id: 2, name: "Youcef Belhadj", profession: "Electrician", location: "Tiaret, Hay Khaled",
    rating: 4.7, reviews: 54, phone: "+213 555 98 76 54", available: true, initials: "YB", color: "#1971c2",
    yearsExperience: 7, memberSince: "2022", verified: true, identityVerified: true,
    badges: ["Verified", "Popular"], responseRate: 94, avgResponseTime: "< 2 hours",
    category: "Electrical",
    completedJobs: 178, satisfactionRate: 96, hourlyRate: "1800 DA",
    fixedPrices: [
      { service: "Basic Wiring", price: "3000 DA", duration: "2-3 hrs" },
      { service: "Panel Upgrade", price: "8000 DA", duration: "4-6 hrs" },
    ],
    serviceArea: ["Tiaret Centre", "Hay Khaled", "Hay Salam"],
    maxDistance: "30 km",
    workingHours: { Mon: "08:00 - 17:00", Tue: "08:00 - 17:00", Wed: "08:00 - 17:00", Thu: "08:00 - 17:00", Fri: "Closed", Sat: "09:00 - 14:00", Sun: "Closed" },
    bio: "Certified electrician serving Tiaret and surrounding areas.",
    skills: ["Wiring", "Panel Upgrades", "Safety Inspections", "Lighting"],
    photos: ["https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80"],
  },
  {
    id: 3, name: "Amira Bensalem", profession: "Interior Painter", location: "Tiaret, Centre Ville",
    rating: 5.0, reviews: 112, phone: "+213 555 44 33 22", available: false, initials: "AB", color: "#2f9e44",
    yearsExperience: 8, memberSince: "2020", verified: true, identityVerified: true,
    badges: ["Top Rated", "Verified", "Popular"], responseRate: 99, avgResponseTime: "< 30 min",
    category: "Painting",
    completedJobs: 245, satisfactionRate: 100, hourlyRate: "1200 DA",
    fixedPrices: [
      { service: "Room Painting", price: "4000 DA", duration: "1 day" },
      { service: "Full Apartment", price: "18000 DA", duration: "3-5 days" },
    ],
    serviceArea: ["Centre Ville", "Hay Salam", "Hay Khaled", "Tiaret Wilaya"],
    maxDistance: "40 km",
    workingHours: { Mon: "07:00 - 17:00", Tue: "07:00 - 17:00", Wed: "07:00 - 17:00", Thu: "07:00 - 17:00", Fri: "Closed", Sat: "08:00 - 15:00", Sun: "Closed" },
    bio: "Professional painter based in central Tiaret.",
    skills: ["Interior Painting", "Exterior Painting", "Wallpaper", "Decorative Finish"],
    photos: ["https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80"],
  },
  {
    id: 4, name: "Sofiane Merabet", profession: "Carpenter", location: "Tiaret, Hay Douar",
    rating: 4.8, reviews: 39, phone: "+213 555 77 11 88", available: true, initials: "SM", color: "#7048e8",
    yearsExperience: 12, memberSince: "2021", verified: true, identityVerified: false,
    badges: ["Top Rated", "Verified"], responseRate: 90, avgResponseTime: "< 3 hours",
    category: "Carpentry",
    completedJobs: 134, satisfactionRate: 97, hourlyRate: "2000 DA",
    fixedPrices: [
      { service: "Custom Wardrobe", price: "25000 DA", duration: "3-5 days" },
      { service: "Kitchen Cabinet", price: "35000 DA", duration: "5-7 days" },
    ],
    serviceArea: ["Hay Douar", "Tiaret Centre", "Hay Salam", "Sougueur"],
    maxDistance: "60 km",
    workingHours: { Mon: "08:00 - 18:00", Tue: "08:00 - 18:00", Wed: "08:00 - 18:00", Thu: "08:00 - 18:00", Fri: "08:00 - 11:30", Sat: "09:00 - 17:00", Sun: "Closed" },
    bio: "Custom furniture, door frames, kitchen cabinets, and general woodwork.",
    skills: ["Custom Furniture", "Kitchen Cabinets", "Door Frames", "Woodwork"],
    photos: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80"],
  },
  {
    id: 5, name: "Omar Khelifa", profession: "AC & HVAC Technician", location: "Tiaret, Hay Bamaarouf",
    rating: 4.6, reviews: 61, phone: "+213 555 22 44 66", available: true, initials: "OK", color: "#0ca678",
    yearsExperience: 6, memberSince: "2022", verified: true, identityVerified: true,
    badges: ["Verified", "Fast Response"], responseRate: 96, avgResponseTime: "< 1 hour",
    category: "AC & HVAC",
    completedJobs: 198, satisfactionRate: 95, hourlyRate: "2000 DA",
    fixedPrices: [
      { service: "AC Installation", price: "6000 DA", duration: "2-3 hrs" },
      { service: "AC Repair", price: "3000 DA", duration: "1-2 hrs" },
    ],
    serviceArea: ["Hay Bamaarouf", "Tiaret Centre", "Hay Salam", "Hay Khaled", "Mahdia"],
    maxDistance: "45 km",
    workingHours: { Mon: "08:00 - 19:00", Tue: "08:00 - 19:00", Wed: "08:00 - 19:00", Thu: "08:00 - 19:00", Fri: "08:00 - 12:00", Sat: "09:00 - 17:00", Sun: "10:00 - 15:00" },
    bio: "Specialist in air conditioning installation, maintenance, and repair.",
    skills: ["AC Installation", "AC Repair", "Maintenance", "Gas Recharge"],
    photos: ["https://images.unsplash.com/photo-1631545806609-e1cf7b07e5e9?w=600&q=80"],
  },
  {
    id: 6, name: "Fatima Zerrouki", profession: "Cleaning Service", location: "Tiaret, Hay Salam",
    rating: 4.9, reviews: 93, phone: "+213 555 33 55 77", available: true, initials: "FZ", color: "#e64980",
    yearsExperience: 5, memberSince: "2021", verified: true, identityVerified: true,
    badges: ["Top Rated", "Verified", "Popular"], responseRate: 97, avgResponseTime: "< 1 hour",
    category: "Cleaning",
    completedJobs: 287, satisfactionRate: 98, hourlyRate: "800 DA",
    fixedPrices: [
      { service: "Home Cleaning", price: "3000 DA", duration: "3-4 hrs" },
      { service: "Deep Cleaning", price: "7000 DA", duration: "1 day" },
    ],
    serviceArea: ["Hay Salam", "Tiaret Centre", "Hay Khaled", "Hay Douar"],
    maxDistance: "25 km",
    workingHours: { Mon: "07:00 - 18:00", Tue: "07:00 - 18:00", Wed: "07:00 - 18:00", Thu: "07:00 - 18:00", Fri: "07:00 - 11:00", Sat: "08:00 - 16:00", Sun: "09:00 - 14:00" },
    bio: "Professional home and office cleaning service in Tiaret.",
    skills: ["Home Cleaning", "Office Cleaning", "Deep Cleaning", "Post-Construction"],
    photos: ["https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80"],
  },
];

/* ── Users (mock — Group 1 auth handles real data) ── */
export const MOCK_USERS = [
  { id: 1, first_name: "Rachid", last_name: "Bensaid", email: "client@TiaretHub.dz", phone: "+213 555 12 34 56", user_type: "client", is_active: true, is_email_verified: true, joined: "2024-03-15", city: "Tiaret" },
  { id: 2, first_name: "Karim", last_name: "Boudiaf", email: "provider@TiaretHub.dz", phone: "+213 555 01 23 45", user_type: "provider", is_active: true, is_email_verified: true, joined: "2021-03-10", city: "Tiaret" },
  { id: 3, first_name: "Sara", last_name: "Mansouri", email: "sara.m@gmail.com", phone: "+213 555 98 76 54", user_type: "client", is_active: true, is_email_verified: true, joined: "2024-05-20", city: "Frenda" },
  { id: 4, first_name: "Youcef", last_name: "Belhadj", email: "youcef.bh@email.com", phone: "+213 555 44 55 66", user_type: "provider", is_active: true, is_email_verified: false, joined: "2023-11-02", city: "Sougueur" },
  { id: 5, first_name: "Amira", last_name: "Bensalem", email: "amira.bs@email.com", phone: "+213 555 77 88 99", user_type: "provider", is_active: false, is_email_verified: true, joined: "2022-08-14", city: "Tiaret" },
  { id: 6, first_name: "Omar", last_name: "Khelifa", email: "omar.kh@email.com", phone: "+213 555 11 22 33", user_type: "client", is_active: true, is_email_verified: true, joined: "2025-01-05", city: "Tiaret" },
  { id: 7, first_name: "Nadia", last_name: "Touati", email: "nadia.t@email.com", phone: "+213 555 66 77 88", user_type: "client", is_active: true, is_email_verified: false, joined: "2025-01-18", city: "Mahdia" },
  { id: 8, first_name: "Sofiane", last_name: "Merabet", email: "sofiane.m@email.com", phone: "+213 555 55 44 33", user_type: "provider", is_active: true, is_email_verified: true, joined: "2023-04-22", city: "Tiaret" },
];

/* ── Admin: provider details ── */
export const MOCK_ADMIN_PROVIDERS = [
  { id: 2, name: "Karim Boudiaf", email: "provider@TiaretHub.dz", city: "Tiaret", category: "Plumbing", account_status: "ACTIVE", is_verified: true, rating: 4.9, reviews: 87, services: 3, trust_score: 94.5, joined: "2021-03-10" },
  { id: 4, name: "Youcef Belhadj", email: "youcef.bh@email.com", city: "Sougueur", category: "Electrical", account_status: "ACTIVE", is_verified: false, rating: 4.6, reviews: 34, services: 2, trust_score: 78.0, joined: "2023-11-02" },
  { id: 5, name: "Amira Bensalem", email: "amira.bs@email.com", city: "Tiaret", category: "Painting", account_status: "SUSPENDED", is_verified: true, rating: 4.3, reviews: 21, services: 1, trust_score: 62.0, joined: "2022-08-14" },
  { id: 8, name: "Sofiane Merabet", email: "sofiane.m@email.com", city: "Tiaret", category: "Carpentry", account_status: "ACTIVE", is_verified: true, rating: 4.7, reviews: 56, services: 4, trust_score: 88.5, joined: "2023-04-22" },
  { id: 10, name: "Lina Rahmani", email: "lina.r@email.com", city: "Tiaret", category: "Cleaning", account_status: "PENDING", is_verified: false, rating: 0, reviews: 0, services: 1, trust_score: 0, joined: "2022-12-01" },
];

/* ── Services (mock — Group 2 handles real data) ── */
export const MOCK_SERVICES = [
  { id: 1, title: "Plumbing Repairs", provider: "Karim Boudiaf", category: "Plumbing", status: "PUBLISHED", price: 1500, rating: 4.9, reviews: 52, created: "2021-04-01" },
  { id: 2, title: "Bathroom Fitting", provider: "Karim Boudiaf", category: "Plumbing", status: "PUBLISHED", price: 5000, rating: 4.8, reviews: 21, created: "2021-06-10" },
  { id: 3, title: "Electrical Wiring", provider: "Youcef Belhadj", category: "Electrical", status: "PUBLISHED", price: 2500, rating: 4.6, reviews: 34, created: "2023-12-01" },
  { id: 4, title: "Interior Painting", provider: "Amira Bensalem", category: "Painting", status: "ARCHIVED", price: 3000, rating: 4.3, reviews: 21, created: "2022-09-05" },
  { id: 5, title: "Custom Furniture", provider: "Sofiane Merabet", category: "Carpentry", status: "PUBLISHED", price: 8000, rating: 4.7, reviews: 40, created: "2023-05-15" },
  { id: 6, title: "Deep Home Cleaning", provider: "Lina Rahmani", category: "Cleaning", status: "DRAFT", price: 2000, rating: 0, reviews: 0, created: "2022-12-10" },
  { id: 7, title: "AC Installation", provider: "Youcef Belhadj", category: "AC & HVAC", status: "PUBLISHED", price: 6000, rating: 4.5, reviews: 15, created: "2024-01-20" },
  { id: 8, title: "Wooden Shelf Install", provider: "Sofiane Merabet", category: "Carpentry", status: "PUBLISHED", price: 2500, rating: 4.8, reviews: 16, created: "2023-07-01" },
];

/* ── Requests / Demandes (mock — Group 3 handles real data) ── */
export const MOCK_REQUESTS = [
  { id: 1, titre: "Fix kitchen sink leak", client: "Rachid B.", provider: "Karim Boudiaf", statut: "terminee", date: "2024-12-01", price: "2000 DA", category: "Plumbing", description: "Water dripping under the sink cabinet for 2 days.", localisation: "Tiaret, Hay Salam", date_prevue: "2024-12-03" },
  { id: 2, titre: "Install light fixtures", client: "Sara M.", provider: "Youcef Belhadj", statut: "en_cours", date: "2025-01-10", price: "3000 DA", category: "Electrical", description: "Need 4 ceiling lights installed.", localisation: "Tiaret, Centre", date_prevue: "2025-01-15" },
  { id: 3, titre: "Paint bedroom walls", client: "Rachid B.", provider: "Amira Bensalem", statut: "acceptee", date: "2025-01-18", price: "4000 DA", category: "Painting", description: "Full bedroom repaint, 2 coats.", localisation: "Tiaret, Hay Douar", date_prevue: "2025-01-25" },
  { id: 4, titre: "AC maintenance check", client: "Omar K.", provider: null, statut: "en_attente", date: "2025-01-22", price: "2500 DA", category: "AC & HVAC", description: "Annual check + gas recharge.", localisation: "Tiaret, Hay Bamaarouf", date_prevue: "2025-01-30" },
  { id: 5, titre: "Build wooden shelf", client: "Nadia T.", provider: "Sofiane Merabet", statut: "annulee", date: "2024-11-15", price: "2500 DA", category: "Carpentry", description: "Wall-mounted shelf 2m wide above TV.", localisation: "Tiaret, Hay Salam", date_prevue: "2024-11-20" },
  { id: 6, titre: "Pipe replacement", client: "Sara M.", provider: "Karim Boudiaf", statut: "en_cours", date: "2025-01-18", price: "5000 DA", category: "Plumbing", description: "All kitchen pipes need replacement.", localisation: "Tiaret, Centre Ville", date_prevue: "2025-01-24" },
  { id: 7, titre: "Water heater repair", client: "Hamid Z.", provider: "Karim Boudiaf", statut: "terminee", date: "2025-01-15", price: "3500 DA", category: "Plumbing", description: "Water heater not working.", localisation: "Tiaret, Hay Douar", date_prevue: "2025-01-20" },
  { id: 8, titre: "Home deep clean", client: "Omar K.", provider: "Lina Rahmani", statut: "en_attente", date: "2025-01-25", price: "2000 DA", category: "Cleaning", description: "Full home deep cleaning.", localisation: "Tiaret, Hay Salam", date_prevue: "2025-01-28" },
];

/* ── Reviews (mock — Group 4 handles real data) ── */
export const MOCK_REVIEWS = [
  { id: 1, client: "Rachid B.", provider: "Karim Boudiaf", service: "Plumbing Repairs", note: 5, commentaire: "Excellent work! Fast and clean. Highly recommend.", date: "2025-01-14", helpful: 8, flagged: false },
  { id: 2, client: "Sara M.", provider: "Youcef Belhadj", service: "Electrical Wiring", note: 4, commentaire: "Good job overall, a bit late but great results.", date: "2025-01-02", helpful: 3, flagged: false },
  { id: 3, client: "Nadia T.", provider: "Sofiane Merabet", service: "Wooden Shelf", note: 5, commentaire: "Perfect! Finished in 2 hours. Will call again.", date: "2024-12-28", helpful: 12, flagged: false },
  { id: 4, client: "Hamid Z.", provider: "Amira Bensalem", service: "Interior Painting", note: 2, commentaire: "Very slow, left the job unfinished. Disappointed.", date: "2024-12-10", helpful: 5, flagged: true },
  { id: 5, client: "Omar K.", provider: "Karim Boudiaf", service: "Pipe Replacement", note: 5, commentaire: "Best plumber in Tiaret! Super professional.", date: "2025-01-20", helpful: 15, flagged: false },
];

/* ── Messages (mock — Group 7 handles real data) ── */
export const MOCK_MESSAGES = [
  {
    id: 1, from: "Karim Boudiaf", avatar: "KB", color: "#e8590c", preview: "Hello! I'm on my way, be there in 20 min.", time: "10:32", unread: 0,
    messages: [
      { from: "them", text: "Hello! I received your request.", time: "10:20" },
      { from: "them", text: "Hello! I'm on my way, be there in 20 min.", time: "10:32" },
    ]
  },
  {
    id: 2, from: "Amira Bensalem", avatar: "AB", color: "#2f9e44", preview: "What shade of grey do you prefer for the walls?", time: "Yesterday", unread: 2,
    messages: [
      { from: "them", text: "Hi Rachid, I checked the request.", time: "Yesterday" },
      { from: "them", text: "What shade of grey do you prefer for the walls?", time: "Yesterday" },
    ]
  },
  {
    id: 3, from: "Omar Khelifa", avatar: "OK", color: "#0ca678", preview: "I can come Thursday morning, is that OK?", time: "Mon", unread: 1,
    messages: [
      { from: "me", text: "Can you come this week for the AC check?", time: "Mon" },
      { from: "them", text: "I can come Thursday morning, is that OK?", time: "Mon" },
    ]
  },
];

/* ── Homepage content ── */
export const MOCK_STEPS = [
  { n: "01", title: "Search a Service", desc: "Browse by category or search for the specific skill you need in Tiaret." },
  { n: "02", title: "View Profiles & CVs", desc: "Check experience, skills, and read real reviews from people in Tiaret." },
  { n: "03", title: "Contact Directly", desc: "Reach out via phone or WhatsApp — no middleman, no platform fees." },
  { n: "04", title: "Leave a Review", desc: "After the job, come back and rate your experience to help the community." },
];

export const MOCK_TESTIMONIALS = [
  { name: "Sara M.", text: "Found an amazing electrician in Hay Khaled in under 5 minutes.", service: "Hired an Electrician — Tiaret" },
  { name: "Rachid B.", text: "As a plumber in Tiaret, this platform helped me get 3 new clients in my first week.", service: "Plumber — Hay Salam, Tiaret" },
  { name: "Nadia K.", text: "The reviews are genuine and helpful. Hired a painter in Centre Ville.", service: "Hired a Painter — Tiaret" },
];

/* ── Demo auth users (for template login) ── */
export const DEMO_USERS = [
  { email: "client@TiaretHub.dz", password: "client123", role: "client", name: "Rachid Bensaid" },
  { email: "provider@TiaretHub.dz", password: "provider123", role: "provider", name: "Karim Boudiaf" },
  { email: "admin@TiaretHub.dz", password: "admin123", role: "admin", name: "Admin TiaretHub" },
];
