/**
 * Single source of truth for Crest Academy's details.
 * Edit this file to change phone numbers, WhatsApp, timings, faculty, reviews, etc.
 */

export const site = {
  name: "Crest Academy",
  tagline: "Physics · Chemistry · Maths · Biology coaching for Class 9–12, JEE & NEET",
  url: "https://crestacademy.in", // TODO: replace with the real domain once bought

  /** WhatsApp number in international format, digits only (91 = India). */
  whatsapp: "918929234678",
  phones: ["+91 89292 34678", "011 4167 9698"],
  email: "crestiitpmt@gmail.com",

  address: {
    line1: "D-211, Laxman Singh Complex-I (Basement)",
    line2: "Baba Gangnath Market, Munirka",
    city: "New Delhi",
    pin: "110067",
    landmark: "A short walk from Munirka Metro Station (Magenta Line)",
  },
  hours: "Open daily · 10 AM – 9 PM", // TODO: confirm weekly timings
  geo: { lat: 28.5568294, lng: 77.1727701 },
  mapsLink: "https://maps.app.goo.gl/rvpXP3Vdypiwyy679",
  mapsEmbed:
    "https://www.google.com/maps?q=Crest+Academy,+Baba+Gangnath+Market,+Munirka,+New+Delhi&output=embed",
  reviewsLink:
    "https://www.google.com/maps/place/Crest+Academy/@28.5568294,77.1727701,17z/data=!4m8!3m7!1s0x390d1d6da6d43d01:0x5ebb2b923d900a45!8m2!3d28.5568294!4d77.1727701!9m1!1b1",

  rating: { value: 5.0, count: 259 },
} as const;

export type Branch = {
  id: string;
  name: string;
  /** Short tag shown on the card, e.g. "Main centre". */
  tag: string;
  /** Full street address. Leave undefined until it is confirmed: the site then asks visitors to WhatsApp for it. */
  address?: string;
  landmark?: string;
  mapsLink?: string;
  geo?: { lat: number; lng: number };
};

export const branches: Branch[] = [
  {
    id: "munirka",
    name: "Munirka",
    tag: "Main centre",
    address: `${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.pin}`,
    landmark: site.address.landmark,
    mapsLink: site.mapsLink,
    geo: site.geo,
  },
  {
    id: "vasant-kunj",
    name: "Vasant Kunj",
    tag: "Second branch",
    address: "Flat No. 6102/2, Ground Floor, D-6, Shantushti Apartment, Vasant Kunj, New Delhi 110070",
    landmark: undefined,
    // Dropped pin; swap for the Google Maps listing link once it is live.
    mapsLink: "https://www.google.com/maps?q=28.52689552307129,77.14897918701172&z=17&hl=en",
    geo: { lat: 28.52689552307129, lng: 77.14897918701172 },
  },
];

/** "Munirka & Vasant Kunj" */
export const branchNames = branches.map((b) => b.name).join(" & ");

export type Program = {
  id: string;
  title: string;
  classes: string;
  blurb: string;
  points: string[];
  image: "foundation" | "senior" | "neet" | "jee";
};

export const programs: Program[] = [
  {
    id: "foundation",
    title: "Foundation",
    classes: "Class 9 & 10",
    blurb:
      "Maths & Science for Class 9 and 10 — rock-solid basics now, so Class 11 feels easy instead of overwhelming.",
    points: [
      "NCERT + board-pattern practice",
      "Maths and Science (Physics, Chemistry, Biology)",
      "Early exposure to Olympiad / NTSE-style thinking",
    ],
    image: "foundation",
  },
  {
    id: "boards",
    title: "Boards + Competitive",
    classes: "Class 11 & 12",
    blurb:
      "Physics, Chemistry, Maths & Biology — the CBSE syllabus covered thoroughly, then taken to JEE/NEET level.",
    points: [
      "Full NCERT coverage, chapter by chapter",
      "JEE & NEET-level problem solving in every topic",
      "Test after every chapter + timely assignments",
    ],
    image: "senior",
  },
  {
    id: "neet",
    title: "NEET Focus",
    classes: "Class 11, 12 & droppers",
    blurb:
      "Physics, Chemistry & Biology for medical aspirants — speed, accuracy and NCERT mastery.",
    points: [
      "NCERT line-by-line for Biology & Chemistry",
      "Physics made simple for medical aspirants",
      "Regular tests with doubt-clearing",
    ],
    image: "neet",
  },
  {
    id: "jee",
    title: "JEE Focus",
    classes: "Class 11, 12 & droppers",
    blurb:
      "Physics, Chemistry & Maths for JEE Main / Advanced, with Physics taught by an IIT Delhi alumnus.",
    points: [
      "Concept → problem-solving → speed",
      "Advanced-level numericals",
      "Personal attention on doubts",
    ],
    image: "jee",
  },
];

export type Faculty = {
  name: string;
  subject: string;
  /** Short credential line shown under the name. */
  credential: string;
  experience: string;
  /** Qualification chips. */
  tags: string[];
  quote?: string;
  quoteBy?: string;
  photo: "abhimanyu" | "neeraj" | "mishra";
};

export const faculty: Faculty[] = [
  {
    name: "Abhimanyu Singh",
    subject: "Physics",
    credential: "IIT Delhi alumnus · Founder & lead faculty",
    experience: "10+ years",
    tags: ["IIT Delhi", "Boards · JEE · NEET"],
    quote:
      "He is ready to explain the same answer in a thousand different ways if a student can't understand it.",
    quoteBy: "Joysmita Biswas, Class 12",
    photo: "abhimanyu",
  },
  {
    name: "Neeraj Kumar",
    subject: "Chemistry",
    credential: "B.Sc (NIMS University)",
    experience: "6 years",
    tags: ["Boards · JEE · NEET"],
    quote: "Neeraj Sir is the complete solution to the riddle called Chemistry.",
    quoteBy: "Manasvi Sharma, Google review",
    photo: "neeraj",
  },
  {
    name: "Uma Shankar Mishra",
    subject: "Biology",
    credential: "M.Sc · B.Ed · D.Pharm",
    experience: "20+ years",
    tags: ["Boards · NEET"],
    photo: "mishra",
  },
];

/** Video testimonials (files in /public/videos). */
export const videoTestimonials = [
  {
    name: "Ashi Jain",
    school: "Bloom Public School",
    detail: "Class 12 · Physics",
    quote: "Studying under him was truly one of the best decisions I made.",
    file: "testimonial-ashi",
    portrait: true,
  },
  {
    name: "Joysmita Biswas",
    school: "St. Paul's School, Hauz Khas",
    detail: "Class 12 · Physics",
    quote: "Never once did we feel bored or confused in his classes.",
    file: "testimonial-joysmita",
    portrait: false,
  },
  {
    name: "Adya Sharma",
    school: "DPS Vasant Kunj",
    detail: "Class 12 · Physics",
    quote: "As a student who really struggled with Physics, Sir made it approachable.",
    file: "testimonial-adya",
    portrait: true,
  },
];

/** Achievers, from the Crest Academy results banner. CBSE board marks, out of 100. */
export const achievers = {
  physics: [
    { name: "Akshaan Singh", school: "DPS Vasant Kunj", score: 95 },
    { name: "Shresth", school: "DPS RK Puram", score: 95 },
    { name: "Aadya Gupta", school: "Modern School, Vasant Vihar", score: 95 },
    { name: "Sakshi Sharma", school: "KV Sector-2", score: 95 },
    { name: "Arnav Jain", school: "DPS Vasant Kunj", score: 95 },
    { name: "Chaitanya", school: "Modern School, Barakhamba", score: 95 },
    { name: "Yash", school: "DPPS", score: 95 },
    { name: "Pranjal", school: "DPS RK Puram", score: 95 },
    { name: "Aditya Rawat", school: "Ramjas", score: 95 },
    { name: "Indu Jain", school: "Vidhan Chandra", score: 95 },
    { name: "Simran Bhandari", school: "KV Sector-2", score: 95 },
  ],
  chemistry: [
    { name: "Wamika", school: "Convent of Jesus & Mary", score: 95 },
    { name: "Vatsal", school: "Green Field", score: 94 },
    { name: "Avni", school: "Convent of Jesus & Mary", score: 94 },
    { name: "Aditya Rawat", school: "Ramjas", score: 87 },
    { name: "Pooja Sharma", school: "Convent of Jesus & Mary", score: 86 },
  ],
};

export type Review = { name: string; text: string; tag: string };

/** Real Google reviews (trimmed). Source: Google Maps listing. */
export const reviews: Review[] = [
  {
    name: "Daksh",
    tag: "Class 11 student",
    text: "Sir is very friendly and his way of teaching Physics is fantastic. He not only covers NCERT thoroughly but also makes us solve NEET and JEE level questions.",
  },
  {
    name: "Aastha Jha",
    tag: "Student",
    text: "I literally feared physics so much. But after joining Crest and taking classes from Abhimanyu Sir, I love physics. He is extremely patient when students ask their doubts.",
  },
  {
    name: "Aditya Rawat",
    tag: "Student",
    text: "Neeraj sir makes chemistry look so easy. Tests are regularly held after each chapter gets finished and assignments are also provided on time.",
  },
  {
    name: "Joysmita Biswas",
    tag: "Class 12 student",
    text: "I studied Physics here in my grade 12 and Abhimanyu sir is absolutely fantastic! I started enjoying physics under his guidance. I'll forever be grateful.",
  },
  {
    name: "Seema Rani",
    tag: "JEE / NEET aspirant",
    text: "Best coaching for preparing JEE/NEET. After studying here, my Physics and Chemistry became stronger than I could have imagined.",
  },
  {
    name: "Manasvi Sharma",
    tag: "Student",
    text: "His notes are just enough, even for entrances. I never felt lost or confused. Neeraj Sir is the complete solution to the riddle called Chemistry.",
  },
  {
    name: "Jayshree Ghosh",
    tag: "Student",
    text: "His way of explaining concepts is very clear and easy to understand. Because of his teaching, my interest and confidence in physics have increased a lot.",
  },
  {
    name: "Navodita Sharma",
    tag: "Student",
    text: "Abhimanyu sir might be the best physics teacher I have ever met. He teaches both the school portion and the competitive exam level wonderfully.",
  },
];

export const faqs = [
  {
    q: "Which classes and subjects do you teach?",
    a: "Class 11 & 12: Physics, Chemistry, Maths and Biology — for CBSE boards as well as JEE and NEET. Class 9 & 10: Maths and Science.",
  },
  {
    q: "Can my child attend a demo class first?",
    a: "Yes. Send us your class and goal on WhatsApp and we'll book a free demo class in the right batch so you can judge the teaching yourself.",
  },
  {
    q: "What are the fees?",
    a: "Fees depend on the class, subjects and batch. Message us on WhatsApp with these details and we'll send you the exact fee structure within the day.",
  },
  {
    q: "How do you track progress?",
    a: "There is a test after every chapter, regular assignments, and doubts are cleared personally. Parents can ask for progress updates anytime.",
  },
  {
    q: "Where are your branches?",
    a: "We have two branches. Our main centre is at D-211, Laxman Singh Complex-I (Basement), Baba Gangnath Market, Munirka, New Delhi 110067, a short walk from Munirka Metro Station. Our second branch is at Flat No. 6102/2, Ground Floor, D-6, Shantushti Apartment, Vasant Kunj, New Delhi 110070.",
  },
  {
    q: "Do you cover NCERT and school exams too, or only JEE/NEET?",
    a: "Both. NCERT is covered thoroughly for boards, and every topic is extended to JEE and NEET-level questions.",
  },
];
