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

/* ── Communes (mock — Group 1 handles real data) ── */
export const COMMUNES_TIARET = [
  { id: 1, name: "Tiaret" }, { id: 2, name: "Sougueur" }, { id: 3, name: "Frenda" },
  { id: 4, name: "Mahdia" }, { id: 5, name: "Ksar Chellala" }, { id: 6, name: "Dahmouni" },
  { id: 7, name: "Rahouia" }, { id: 8, name: "Mechraa Safa" },
];

/* ── Providers (mock — Group 2 handles real data) ── */
export const MOCK_PROVIDERS = [
  {
    id: 1, name: "Karim Boudiaf", first_name: "Karim", last_name: "Boudiaf", profession: "Master Plumber", location: "Tiaret",
    email: "provider@TiaretHub.dz", joined: "2021-03-10", account_status: "ACTIVE", trust_score: 94.5,
    rating: 4.9, reviews: 87, phone: "+213 555 01 23 45", available: true, initials: "KB", color: "#e8590c",
    yearsExperience: 10, memberSince: "2021", verified: true, identityVerified: true,
    badges: ["Top Rated", "Verified", "Fast Response"], responseRate: 98, avgResponseTime: "< 1 hour",
    categories: [{ id: 1, name: "Plumbing" }],
    completedJobs: 312, satisfactionRate: 99, hourlyRate: "1500 DA",
    services: [
      { 
        id: 1, title: "Plumbing", price: "1500", currency: "DA", status: "PUBLISHED", is_active: true, 
        description: "Professional plumbing services for your home.",
        tasks: [
          { id: 101, name: "Tap Leak Repair", price: 800, duration: 1, description: "Fixing dripping faucets", mandatory: true },
          { id: 102, name: "Toilet Flush Fix", price: 1500, duration: 2, description: "Repairing flush mechanism", mandatory: false },
          { id: 103, name: "Drain Unclogging", price: 2000, duration: 1, description: "Clearing blocked drains", mandatory: false },
          { id: 104, name: "Heater Installation", price: 4000, duration: 3, description: "Mounting new heater", mandatory: false }
        ]
      }
    ],
    serviceArea: ["Tiaret", "Ksar Chellala"],
    maxDistance: "50 km",
    workingHours: { Mon: "08:00 - 18:00", Tue: "08:00 - 18:00", Wed: "08:00 - 18:00", Thu: "08:00 - 18:00", Fri: "08:00 - 12:00", Sat: "09:00 - 16:00", Sun: "Closed" },
    bio: "10+ years of experience in residential and commercial plumbing in Tiaret.",
    skills: ["Leak Repair", "Drain Unclogging", "Heater Installation", "Pipe Fitting"],
    photos: [
      "https://images.unsplash.com/photo-1585704032915-c3400305e979?w=600&q=80",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    ],
  },
  {
    id: 2, name: "Youcef Belhadj", first_name: "Youcef", last_name: "Belhadj", profession: "Electrician", location: "Tiaret",
    email: "youcef.bh@email.com", joined: "2023-11-02", account_status: "ACTIVE", trust_score: 78.0,
    rating: 4.7, reviews: 54, phone: "+213 555 98 76 54", available: true, initials: "YB", color: "#1971c2",
    yearsExperience: 7, memberSince: "2022", verified: true, identityVerified: true,
    badges: ["Verified", "Popular"], responseRate: 94, avgResponseTime: "< 2 hours",
    categories: [{ id: 2, name: "Electrical" }],
    completedJobs: 178, satisfactionRate: 96, hourlyRate: "1800 DA",
    services: [
      { 
        id: 2, title: "Electrical", price: "1800", currency: "DA", status: "PUBLISHED", is_active: true,
        description: "Certified electrical repairs and installations.",
        tasks: [
          { id: 201, name: "New Socket Install", price: 800, duration: 1, description: "Adding wall power socket", mandatory: true },
          { id: 202, name: "Circuit Breaker Fix", price: 1500, duration: 2, description: "Repairing faulty breakers", mandatory: false },
          { id: 203, name: "Short Circuit Check", price: 2000, duration: 1, description: "Detecting electrical issues", mandatory: false },
          { id: 204, name: "Chandelier Mount", price: 3000, duration: 2, description: "Secure heavy light mounting", mandatory: false }
        ]
      }
    ],
    serviceArea: ["Tiaret", "Sougueur"],
    maxDistance: "30 km",
    workingHours: { Mon: "08:00 - 17:00", Tue: "08:00 - 17:00", Wed: "08:00 - 17:00", Thu: "08:00 - 17:00", Fri: "Closed", Sat: "09:00 - 14:00", Sun: "Closed" },
    bio: "Certified electrician serving Tiaret and surrounding areas.",
    skills: ["Wiring", "Safety Inspection", "Smart Home", "Lighting"],
    photos: ["https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80"],
  },
  {
    id: 3, name: "Samira K.", profession: "Professional Cleaning", location: "Tiaret",
    rating: 5.0, reviews: 112, phone: "+213 555 44 33 22", available: false, initials: "AB", color: "#2f9e44",
    yearsExperience: 8, memberSince: "2020", verified: true, identityVerified: true,
    badges: ["Top Rated", "Verified", "Popular"], responseRate: 99, avgResponseTime: "< 30 min",
    categories: [{ id: 6, name: "Cleaning" }],
    completedJobs: 245, satisfactionRate: 100, hourlyRate: "1200 DA",
    services: [
      { 
        id: 3, title: "Cleaning", price: "2000", currency: "DA", status: "PUBLISHED", is_active: true,
        description: "Professional cleaning for homes and offices.",
        tasks: [
          { id: 301, name: "Apartment Scrub", price: 2000, duration: 3, description: "Full floor cleaning", mandatory: true },
          { id: 302, name: "Window Washing", price: 1000, duration: 1, description: "Glass cleaning", mandatory: false }
        ]
      }
    ],
    serviceArea: ["Tiaret"],
    maxDistance: "40 km",
    workingHours: { Mon: "07:00 - 17:00", Tue: "07:00 - 17:00", Wed: "07:00 - 17:00", Thu: "07:00 - 17:00", Fri: "Closed", Sat: "08:00 - 15:00", Sun: "Closed" },
    bio: "Professional cleaner based in central Tiaret.",
    skills: ["Home Cleaning", "Office Cleaning", "Deep Cleaning", "Post-Construction"],
    photos: ["https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&q=80"],
  },
  {
    id: 4, name: "Sofiane Merabet", profession: "Carpenter", location: "Tiaret",
    rating: 4.8, reviews: 39, phone: "+213 555 77 11 88", available: true, initials: "SM", color: "#7048e8",
    yearsExperience: 12, memberSince: "2021", verified: true, identityVerified: false,
    badges: ["Top Rated", "Verified"], responseRate: 90, avgResponseTime: "< 3 hours",
    categories: [{ id: 4, name: "Carpentry" }],
    completedJobs: 134, satisfactionRate: 97, hourlyRate: "2000 DA",
    services: [
      { 
        id: 4, title: "Carpentry", price: "2000", currency: "DA", status: "PUBLISHED", is_active: true,
        description: "Bespoke woodwork and furniture repair.",
        tasks: [
          { id: 401, name: "Hinge Repair", price: 500, duration: 1, description: "Fixing sagging doors", mandatory: true },
          { id: 402, name: "Lock Install", price: 2500, duration: 2, description: "New door lock alignment", mandatory: false },
          { id: 403, name: "Custom Dresser", price: 12000, duration: 8, description: "Built from scratch", mandatory: false }
        ]
      }
    ],
    serviceArea: ["Tiaret", "Sougueur"],
    maxDistance: "60 km",
    workingHours: { Mon: "08:00 - 18:00", Tue: "08:00 - 18:00", Wed: "08:00 - 18:00", Thu: "08:00 - 18:00", Fri: "08:00 - 11:30", Sat: "09:00 - 17:00", Sun: "Closed" },
    bio: "Custom furniture, door frames, kitchen cabinets, and general woodwork.",
    skills: ["Custom Furniture", "Kitchen Cabinets", "Door Frames", "Woodwork"],
    photos: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80"],
  },
  {
    id: 5, name: "Hassan B.", profession: "Painter & Decorator", location: "Tiaret",
    rating: 4.6, reviews: 61, phone: "+213 555 22 44 66", available: true, initials: "OK", color: "#0ca678",
    yearsExperience: 6, memberSince: "2022", verified: true, identityVerified: true,
    badges: ["Verified", "Fast Response"], responseRate: 96, avgResponseTime: "< 1 hour",
    categories: [{ id: 3, name: "Painting" }],
    completedJobs: 198, satisfactionRate: 95, hourlyRate: "2000 DA",
    services: [
      { 
        id: 5, title: "Painting", price: "4000", currency: "DA", status: "PUBLISHED", is_active: true,
        description: "High-quality interior and exterior painting.",
        tasks: [
          { id: 501, name: "Wall Accent Paint", price: 3000, duration: 2, description: "Decorative wall treatment", mandatory: true },
          { id: 502, name: "Humidity Primer", price: 2000, duration: 1, description: "Anti-humidity coating", mandatory: false }
        ]
      }
    ],
    serviceArea: ["Tiaret", "Mahdia"],
    maxDistance: "45 km",
    workingHours: { Mon: "08:00 - 19:00", Tue: "08:00 - 19:00", Wed: "08:00 - 19:00", Thu: "08:00 - 19:00", Fri: "08:00 - 12:00", Sat: "09:00 - 17:00", Sun: "10:00 - 15:00" },
    bio: "Experienced painter specializing in modern decorative finishes and humidity treatments.",
    skills: ["Wall Painting", "Texture Walls", "Plastering", "Facade Paint", "Anti-Humidity"],
    photos: ["https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80"],
  },
  {
    id: 6, name: "Fatima Zerrouki", first_name: "Fatima", last_name: "Zerrouki", profession: "AC Specialist", location: "Tiaret",
    email: "fatima.z@email.com", joined: "2021-03-10", account_status: "ACTIVE", trust_score: 98.0,
    rating: 4.9, reviews: 93, phone: "+213 555 33 55 77", available: true, initials: "FZ", color: "#e64980",
    yearsExperience: 5, memberSince: "2021", verified: true, identityVerified: true,
    badges: ["Top Rated", "Verified", "Popular"], responseRate: 97, avgResponseTime: "< 1 hour",
    categories: [{ id: 5, name: "AC & HVAC" }],
    completedJobs: 287, satisfactionRate: 98, hourlyRate: "800 DA",
    services: [
      { 
        id: 6, title: "AC & HVAC", price: "2500", currency: "DA", status: "PUBLISHED", is_active: true,
        description: "Complete AC maintenance and repair.",
        tasks: [
          { id: 601, name: "Filter Deep Clean", price: 1000, duration: 1, description: "Professional filter wash", mandatory: true },
          { id: 602, name: "Gas Refill", price: 4000, duration: 1, description: "Standard gas recharge", mandatory: false }
        ]
      }
    ],
    serviceArea: ["Tiaret", "Frenda"],
    maxDistance: "25 km",
    workingHours: { Mon: "07:00 - 18:00", Tue: "07:00 - 18:00", Wed: "07:00 - 18:00", Thu: "07:00 - 18:00", Fri: "07:00 - 11:00", Sat: "08:00 - 16:00", Sun: "09:00 - 14:00" },
    bio: "HVAC specialist focused on efficiency and quick repairs for all AC brands.",
    skills: ["AC Repair", "Installation", "Ventilation", "Heating Systems", "Gas Recharge"],
    photos: ["https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80"],
  },
  {
    id: 7, name: "Ahmed Garden", profession: "Landscape Gardener", location: "Tiaret",
    rating: 4.5, reviews: 28, phone: "+213 555 66 77 88", available: true, initials: "AG", color: "#f76707",
    yearsExperience: 4, memberSince: "2023", verified: false, identityVerified: true,
    badges: ["Local Expert"], responseRate: 85, avgResponseTime: "< 4 hours",
    categories: [{ id: 7, name: "Gardening" }],
    completedJobs: 45, satisfactionRate: 92, hourlyRate: "1000 DA",
    services: [
      { 
        id: 10, title: "Garden Maintenance", price: "2000", currency: "DA", status: "PUBLISHED", is_active: true,
        description: "Routine care for your green spaces.",
        tasks: [
          { id: 701, name: "Lawn Mowing", price: 1000, duration: 1, description: "Precision grass cutting", mandatory: true },
          { id: 702, name: "Tree Pruning", price: 3000, duration: 2, description: "Safe branch removal", mandatory: false }
        ]
      }
    ],
    serviceArea: ["Tiaret", "Rahouia"],
    maxDistance: "40 km",
    workingHours: { Mon: "08:00 - 17:00", Tue: "08:00 - 17:00", Wed: "08:00 - 17:00", Thu: "08:00 - 17:00", Fri: "Closed", Sat: "07:00 - 14:00", Sun: "Closed" },
    bio: "Passionate gardener specializing in Tiaret's local climate plants.",
    skills: ["Lawn Care", "Pruning", "Irrigation Setup", "Plant Selection"],
    photos: ["https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80"],
  },
];

/* ── Users (mock — Group 1 auth handles real data) ── */
export const MOCK_USERS = [
  { id: 1, name: "Rachid Bensaid", first_name: "Rachid", last_name: "Bensaid", email: "client@TiaretHub.dz", phone: "+213 555 12 34 56", user_type: "client", is_active: true, is_email_verified: true, joined: "2024-03-15", city: "Tiaret" },
  { id: 2, name: "Karim Boudiaf", first_name: "Karim", last_name: "Boudiaf", email: "provider@TiaretHub.dz", phone: "+213 555 01 23 45", user_type: "provider", is_active: true, is_email_verified: true, joined: "2021-03-10", city: "Tiaret" },
  { id: 3, name: "Sara Mansouri", first_name: "Sara", last_name: "Mansouri", email: "sara.m@gmail.com", phone: "+213 555 98 76 54", user_type: "client", is_active: true, is_email_verified: true, joined: "2024-05-20", city: "Frenda" },
  { id: 4, name: "Youcef Belhadj", first_name: "Youcef", last_name: "Belhadj", email: "youcef.bh@email.com", phone: "+213 555 44 55 66", user_type: "provider", is_active: true, is_email_verified: false, joined: "2023-11-02", city: "Sougueur" },
  { id: 5, name: "Amira Bensalem", first_name: "Amira", last_name: "Bensalem", email: "amira.bs@email.com", phone: "+213 555 77 88 99", user_type: "provider", is_active: false, is_email_verified: true, joined: "2022-08-14", city: "Tiaret" },
  { id: 6, name: "Omar Khelifa", first_name: "Omar", last_name: "Khelifa", email: "omar.kh@email.com", phone: "+213 555 11 22 33", user_type: "client", is_active: true, is_email_verified: true, joined: "2025-01-05", city: "Tiaret" },
  { id: 7, name: "Nadia Touati", first_name: "Nadia", last_name: "Touati", email: "nadia.t@email.com", phone: "+213 555 66 77 88", user_type: "client", is_active: true, is_email_verified: false, joined: "2025-01-18", city: "Mahdia" },
  { id: 8, name: "Sofiane Merabet", first_name: "Sofiane", last_name: "Merabet", email: "sofiane.m@email.com", phone: "+213 555 55 44 33", user_type: "provider", is_active: true, is_email_verified: true, joined: "2023-04-22", city: "Tiaret" },
];

/* ── Admin: provider details (Merged into main list) ── */

/* ── Services (Mock list deleted, now derived from providers) ── */


/* ── Requests / Demandes (mock — Group 3 handles real data) ── */
/* ── Requests / Demandes (Standardized Schema) ── */
export const MOCK_REQUESTS = [
  { 
    id: 1, reference: "REQ-001A92B", titre: "Fix kitchen sink leak", client: "Rachid B.", provider: "Karim Boudiaf", 
    status: "COMPLETED", date: "2024-12-01", total_amount: 2300, category: "Plumbing", 
    description: "Water dripping under the sink cabinet for 2 days. Urgent repair needed.", 
    address: "Rue 1, Centre Ville, Tiaret", desired_date: "2024-12-03", service_id: 1,
    tasks: [
      { id: 101, name: "Tap Leak Repair", price: 800, qty: 1 },
      { id: 102, name: "Toilet Flush Fix", price: 1500, qty: 1 }
    ]
  },
  { 
    id: 2, reference: "REQ-002B45C", titre: "Install light fixtures", client: "Sara M.", provider: "Youcef Belhadj", 
    status: "IN_PROGRESS", date: "2025-01-10", total_amount: 3800, category: "Electrical", 
    description: "Need 4 ceiling lights installed in the lounge.", 
    address: "Cité 100 logts, Sougueur", desired_date: "2025-01-15", service_id: 2,
    tasks: [
      { id: 204, name: "Chandelier Mount", price: 3000, qty: 1 },
      { id: 201, name: "New Socket Install", price: 800, qty: 1 }
    ]
  },
  { 
    id: 3, reference: "REQ-003C12D", titre: "Paint bedroom walls", client: "Rachid B.", provider: "Hassan B.", 
    status: "ACCEPTED", date: "2025-01-18", total_amount: 5000, category: "Painting", 
    description: "Full bedroom repaint, single wall accent included.", 
    address: "Rue Ali Khodja, Tiaret", desired_date: "2025-01-25", service_id: 5,
    tasks: [
      { id: 501, name: "Wall Accent Paint", price: 3000, qty: 1 },
      { id: 502, name: "Humidity Primer", price: 2000, qty: 1 }
    ]
  },
  { 
    id: 4, reference: "REQ-004D88E", titre: "AC maintenance check", client: "Omar K.", provider: "Fatima Zerrouki", 
    status: "PENDING", date: "2025-01-22", total_amount: 5000, category: "AC & HVAC", 
    description: "Annual check + gas recharge before summer.", 
    address: "Route de Frenda, Tiaret", desired_date: "2025-01-30", service_id: 6,
    tasks: [
      { id: 601, name: "Filter Deep Clean", price: 1000, qty: 1 },
      { id: 602, name: "Gas Refill", price: 4000, qty: 1 }
    ]
  },
  { 
    id: 5, reference: "REQ-005E32F", titre: "Build wooden shelf", client: "Nadia T.", provider: "Sofiane Merabet", 
    status: "CANCELLED", date: "2024-11-15", total_amount: 4500, category: "Carpentry", 
    description: "Wall-mounted shelf 2m wide above TV.", 
    address: "Hai Touffah, Tiaret", desired_date: "2024-11-20", service_id: 4,
    tasks: [
      { id: 403, name: "Custom Dresser", price: 12000, qty: 1 } // Note: mismatched total for demo
    ]
  },
];

/* ── Reviews (mock — Group 4 handles real data) ── */
export const MOCK_REVIEWS = [
  { id: 1, client: "Rachid B.", provider: "Karim Boudiaf", service: "Plumbing", note: 5, commentaire: "Excellent work! Fast and clean. Highly recommend.", date: "2025-01-14", helpful: 8, flagged: false },
  { id: 2, client: "Sara M.", provider: "Youcef Belhadj", service: "Electrical", note: 4, commentaire: "Good job overall, a bit late but great results.", date: "2025-01-02", helpful: 3, flagged: false },
  { id: 3, client: "Nadia T.", provider: "Sofiane Merabet", service: "Carpentry", note: 5, commentaire: "Perfect! Finished in 2 hours. Will call again.", date: "2024-12-28", helpful: 12, flagged: false },
  { id: 4, client: "Hamid Z.", provider: "Hassan B.", service: "Painting", note: 2, commentaire: "Very slow, left the job unfinished. Disappointed.", date: "2024-12-10", helpful: 5, flagged: true },
  { id: 5, client: "Omar K.", provider: "Karim Boudiaf", service: "Plumbing", note: 5, commentaire: "Best plumber in Tiaret! Super professional.", date: "2025-01-20", helpful: 15, flagged: false },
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



/* ── Demo auth users (for template login) ── */
export const DEMO_USERS = [
  { email: "client@TiaretHub.dz", password: "client123", role: "client", name: "Rachid Bensaid" },
  { email: "provider@TiaretHub.dz", password: "provider123", role: "provider", name: "Karim Boudiaf" },
  { email: "admin@TiaretHub.dz", password: "admin123", role: "admin", name: "Admin TiaretHub" },
];
