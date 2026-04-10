import type {
  ColumnistCard,
  NewsArticle,
  ShowScheduleItem,
  VideoClip,
} from "../types/news";

export const allArticles: NewsArticle[] = [
  // HERO / BREAKING
  {
    id: "1",
    title:
      "PM Modi Chairs High-Level Security Meet Amid Heightened Border Tensions With China",
    excerpt:
      "Prime Minister convened an emergency session of the Cabinet Committee on Security to review the situation along the Line of Actual Control following fresh satellite imagery.",
    category: "Politics",
    author: "Rajiv Sharma",
    authorAvatar: "https://i.pravatar.cc/80?img=11",
    timestamp: "2 hours ago",
    readTime: "6 min read",
    imageUrl: "https://picsum.photos/seed/pm-modi-security/1200/700",
    badge: "BREAKING",
    featured: true,
    tags: ["National Security", "India-China", "Cabinet"],
  },
  {
    id: "2",
    title: "Supreme Court Orders Immediate Audit of Electoral Bonds Database",
    excerpt:
      "A five-judge constitutional bench directed the State Bank of India to submit all transaction records within 72 hours, setting a landmark precedent for electoral transparency.",
    category: "Politics",
    author: "Priya Menon",
    authorAvatar: "https://i.pravatar.cc/80?img=5",
    timestamp: "4 hours ago",
    readTime: "5 min read",
    imageUrl: "https://picsum.photos/seed/supreme-court/800/500",
    badge: "EXCLUSIVE",
    featured: true,
    tags: ["Supreme Court", "Election", "Transparency"],
  },
  {
    id: "3",
    title:
      "India Beats Australia by 7 Wickets in Thrilling T20 Final at Wankhede",
    excerpt:
      "Shubman Gill's unbeaten 94 off 52 balls guided India to a comprehensive victory, clinching the five-match series 3-2 in front of a sold-out crowd.",
    category: "Sports",
    author: "Aakash Chopra",
    authorAvatar: "https://i.pravatar.cc/80?img=15",
    timestamp: "6 hours ago",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/seed/cricket-india/800/500",
    featured: true,
    tags: ["Cricket", "T20", "India vs Australia"],
  },
  // TOP STORIES
  {
    id: "4",
    title: "Mumbai Rains: IMD Issues Red Alert for Next 72 Hours, Schools Shut",
    excerpt:
      "The India Meteorological Department issued a red alert for Mumbai and surrounding districts as heavy rainfall lashes the region, waterlogging key arterial roads.",
    category: "India",
    author: "Sunita Rao",
    authorAvatar: "https://i.pravatar.cc/80?img=20",
    timestamp: "1 hour ago",
    readTime: "3 min read",
    imageUrl: "https://picsum.photos/seed/mumbai-rains/800/500",
    badge: "BREAKING",
    tags: ["Mumbai", "Weather", "IMD"],
  },
  {
    id: "5",
    title: "RBI Holds Repo Rate at 6.5%, Upgrades GDP Forecast to 7.4%",
    excerpt:
      "The Monetary Policy Committee voted unanimously to keep interest rates unchanged while revising India's growth outlook upward, citing robust domestic consumption.",
    category: "Business",
    author: "Deepak Nair",
    authorAvatar: "https://i.pravatar.cc/80?img=33",
    timestamp: "3 hours ago",
    readTime: "5 min read",
    imageUrl: "https://picsum.photos/seed/rbi-policy/800/500",
    tags: ["RBI", "Economy", "Interest Rate"],
  },
  {
    id: "6",
    title:
      "ISRO's Gaganyaan Mission Clears Final Review, Launch Window Set for Q3",
    excerpt:
      "India's ambitious human spaceflight programme has cleared its Critical Design Review, with astronaut training entering the final phase ahead of the orbital mission.",
    category: "Tech",
    author: "Kavya Nair",
    authorAvatar: "https://i.pravatar.cc/80?img=44",
    timestamp: "5 hours ago",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/seed/isro-gaganyaan/800/500",
    tags: ["ISRO", "Space", "Gaganyaan"],
  },
  {
    id: "7",
    title: "Delhi Air Quality Drops to 'Severe' as Winter Smog Returns Early",
    excerpt:
      "The Air Quality Index in Delhi NCR breached 400 for the first time this season, prompting the Commission for Air Quality Management to invoke Stage 3 of the GRAP.",
    category: "India",
    author: "Alisha Khan",
    authorAvatar: "https://i.pravatar.cc/80?img=47",
    timestamp: "7 hours ago",
    readTime: "3 min read",
    imageUrl: "https://picsum.photos/seed/delhi-smog/800/500",
    tags: ["Delhi", "Pollution", "Environment"],
  },
  {
    id: "8",
    title: "Sensex Surges 1,200 Points as FII Inflows Hit 3-Month High",
    excerpt:
      "Benchmark indices closed at record highs as foreign institutional investors pumped over ₹8,400 crore into Indian equities, with IT and banking stocks leading the rally.",
    category: "Business",
    author: "Rahul Bose",
    authorAvatar: "https://i.pravatar.cc/80?img=51",
    timestamp: "8 hours ago",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/seed/sensex-rally/800/500",
    tags: ["Sensex", "Markets", "FII"],
  },
  // BUSINESS
  {
    id: "9",
    title:
      "Tata Motors Reports Record Q3 Revenue of ₹1.1 Lakh Crore on EV Boom",
    excerpt:
      "The automotive giant saw EV sales surge 68% year-on-year, with Jaguar Land Rover contributing significant margins amid recovering luxury vehicle demand.",
    category: "Business",
    author: "Preethi Srinivas",
    authorAvatar: "https://i.pravatar.cc/80?img=25",
    timestamp: "10 hours ago",
    readTime: "5 min read",
    imageUrl: "https://picsum.photos/seed/tata-motors/800/500",
    tags: ["Tata", "EV", "Automobile"],
  },
  {
    id: "10",
    title: "Reliance Jio Unveils ₹199 Plan With 5G Unlimited and 150 Channels",
    excerpt:
      "The telecom giant disrupted the market again with an aggressive bundled offering combining high-speed 5G data with an OTT platform aggregation play.",
    category: "Business",
    author: "Vikram Mehta",
    authorAvatar: "https://i.pravatar.cc/80?img=60",
    timestamp: "12 hours ago",
    readTime: "3 min read",
    imageUrl: "https://picsum.photos/seed/jio-5g/800/500",
    tags: ["Jio", "5G", "Telecom"],
  },
  {
    id: "11",
    title: "Zepto Raises $300M Series G, Eyes IPO by Late 2025",
    excerpt:
      "The quick-commerce unicorn secured fresh capital from sovereign wealth funds, valuing the company at $5 billion as it expands to 100 new cities.",
    category: "Business",
    author: "Deepak Nair",
    authorAvatar: "https://i.pravatar.cc/80?img=33",
    timestamp: "14 hours ago",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/seed/zepto-ipo/800/500",
    tags: ["Startup", "IPO", "Quick Commerce"],
  },
  {
    id: "12",
    title: "India Overtakes Germany to Become World's 3rd Largest Economy: IMF",
    excerpt:
      "The International Monetary Fund's latest data confirms India's GDP crossed $4.3 trillion in purchasing power parity terms, a historic milestone.",
    category: "Business",
    author: "Sunita Rao",
    authorAvatar: "https://i.pravatar.cc/80?img=20",
    timestamp: "1 day ago",
    readTime: "5 min read",
    imageUrl: "https://picsum.photos/seed/india-economy/800/500",
    badge: "EXCLUSIVE",
    tags: ["Economy", "IMF", "GDP"],
  },
  // SPORTS
  {
    id: "13",
    title:
      "Neeraj Chopra Throws Season-Best 88.92m, Books Paris Olympics Berth",
    excerpt:
      "The reigning Olympic champion produced a stunning throw at the Diamond League meeting in Doha, silencing doubts over his fitness after a shoulder injury.",
    category: "Sports",
    author: "Aakash Chopra",
    authorAvatar: "https://i.pravatar.cc/80?img=15",
    timestamp: "9 hours ago",
    readTime: "3 min read",
    imageUrl: "https://picsum.photos/seed/neeraj-chopra/800/500",
    tags: ["Athletics", "Olympics", "Neeraj Chopra"],
  },
  {
    id: "14",
    title:
      "Virat Kohli Scores 50th Test Century at Lord's, Receives Standing Ovation",
    excerpt:
      "The batting legend reached the milestone in typically flamboyant fashion, driving through the covers to bring up three figures as England fans rose as one.",
    category: "Sports",
    author: "Harsha Bhogle",
    authorAvatar: "https://i.pravatar.cc/80?img=68",
    timestamp: "15 hours ago",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/seed/kohli-lords/800/500",
    badge: "EXCLUSIVE",
    tags: ["Cricket", "Virat Kohli", "Test"],
  },
  {
    id: "15",
    title:
      "Pro Kabaddi League: Patna Pirates Defeat Bengaluru Bulls in Nail-Biting Final",
    excerpt:
      "A thrilling last-raid leveler by Pardeep Narwal in the 39th minute sealed the championship for Patna, who claim their record 8th PKL title.",
    category: "Sports",
    author: "Aakash Chopra",
    authorAvatar: "https://i.pravatar.cc/80?img=15",
    timestamp: "18 hours ago",
    readTime: "3 min read",
    imageUrl: "https://picsum.photos/seed/kabaddi-final/800/500",
    tags: ["Kabaddi", "PKL", "Sports"],
  },
  {
    id: "16",
    title:
      "Indian Chess Prodigy Praggnanandhaa Defeats Carlsen for Third Straight Time",
    excerpt:
      "The 18-year-old sensation stunned the chess world again, defeating the world's top-ranked player in a 72-move positional masterclass at the Tata Steel Chess Tournament.",
    category: "Sports",
    author: "Harsha Bhogle",
    authorAvatar: "https://i.pravatar.cc/80?img=68",
    timestamp: "20 hours ago",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/seed/chess-india/800/500",
    tags: ["Chess", "Praggnanandhaa", "World Chess"],
  },
  // TECH
  {
    id: "17",
    title:
      "India Launches BharatGPT: Govt-Backed AI Model Trained on 22 Languages",
    excerpt:
      "The Ministry of Electronics unveiled India's first sovereign large language model, supporting all 22 scheduled languages with a focus on agricultural and healthcare applications.",
    category: "Tech",
    author: "Kavya Nair",
    authorAvatar: "https://i.pravatar.cc/80?img=44",
    timestamp: "11 hours ago",
    readTime: "5 min read",
    imageUrl: "https://picsum.photos/seed/bharatgpt/800/500",
    tags: ["AI", "BharatGPT", "Government"],
  },
  {
    id: "18",
    title:
      "PhonePe Surpasses 500 Million Registered Users, Eyes International Expansion",
    excerpt:
      "The fintech giant's milestone comes as UPI transactions crossed ₹20 lakh crore in a single month for the first time, highlighting India's digital payments revolution.",
    category: "Tech",
    author: "Rahul Bose",
    authorAvatar: "https://i.pravatar.cc/80?img=51",
    timestamp: "16 hours ago",
    readTime: "3 min read",
    imageUrl: "https://picsum.photos/seed/phonepe/800/500",
    tags: ["Fintech", "UPI", "PhonePe"],
  },
  {
    id: "19",
    title:
      "Samsung to Build ₹26,000 Crore Semiconductor Plant in Noida Under PLI Scheme",
    excerpt:
      "The South Korean electronics giant signed an MoU with the Uttar Pradesh government for a state-of-the-art chip fabrication facility, creating 10,000 direct jobs.",
    category: "Tech",
    author: "Kavya Nair",
    authorAvatar: "https://i.pravatar.cc/80?img=44",
    timestamp: "22 hours ago",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/seed/samsung-fab/800/500",
    tags: ["Semiconductor", "Samsung", "Manufacturing"],
  },
  {
    id: "20",
    title: "India's Startup Ecosystem Mints 4 New Unicorns in a Single Week",
    excerpt:
      "Edtech, climate-tech, and SaaS startups joined the elite club as investor confidence in the Indian digital economy remains high despite global headwinds.",
    category: "Tech",
    author: "Preethi Srinivas",
    authorAvatar: "https://i.pravatar.cc/80?img=25",
    timestamp: "1 day ago",
    readTime: "4 min read",
    imageUrl: "https://picsum.photos/seed/unicorn-startups/800/500",
    tags: ["Startups", "Unicorn", "Investment"],
  },
];

export const heroBanner: NewsArticle = allArticles[0];

export const featuredStories: NewsArticle[] = [allArticles[1], allArticles[2]];

export const topStories: NewsArticle[] = allArticles.slice(3, 8);

export const businessStories: NewsArticle[] = allArticles
  .filter((a) => a.category === "Business")
  .slice(0, 4);

export const sportsStories: NewsArticle[] = allArticles
  .filter((a) => a.category === "Sports")
  .slice(0, 4);

export const techStories: NewsArticle[] = allArticles
  .filter((a) => a.category === "Tech")
  .slice(0, 4);

export const tickerItems: string[] = [
  "🔴 BREAKING: PM Modi chairs high-level security meet on border situation",
  "Supreme Court orders audit of electoral bonds data",
  "India beats Australia by 7 wickets in T20 thriller",
  "RBI holds repo rate at 6.5%, GDP forecast raised to 7.4%",
  "Mumbai: IMD issues red alert, heavy rainfall expected for 3 days",
  "Sensex surges 1,200 points on FII inflows",
  "ISRO's Gaganyaan clears final design review",
  "India becomes world's 3rd largest economy: IMF report",
  "Neeraj Chopra throws season-best 88.92m at Doha Diamond League",
];

export const columnists: ColumnistCard[] = [
  {
    id: "c1",
    name: "Tavleen Singh",
    avatar: "https://i.pravatar.cc/120?img=32",
    title: "The Idea of India is Under Stress. Here's How to Reclaim It.",
    excerpt:
      "When institutions designed to protect democratic norms begin to bend under political pressure, it is the citizenry — and the press — that must stand firm.",
    category: "Opinion",
  },
  {
    id: "c2",
    name: "Swaminathan Aiyar",
    avatar: "https://i.pravatar.cc/120?img=55",
    title:
      "India's Growth Story is Real, But the Inequality Beneath It is Dangerous",
    excerpt:
      "Seven percent GDP growth is something to celebrate — but not when the gains flow overwhelmingly to the top decile while agricultural distress deepens.",
    category: "Opinion",
  },
];

export const showSchedule: ShowScheduleItem[] = [
  {
    time: "06:00 AM",
    title: "Morning Samachar",
    host: "Anjana Om Kashyap",
    isLive: false,
  },
  {
    time: "08:00 AM",
    title: "India This Morning",
    host: "Sudhir Chaudhary",
    isLive: false,
  },
  {
    time: "10:00 AM",
    title: "Business First",
    host: "Gaurav Sawant",
    isLive: false,
  },
  {
    time: "12:00 PM",
    title: "Dopahar Bulletin",
    host: "Rubika Liyaquat",
    isLive: false,
  },
  {
    time: "02:00 PM",
    title: "Rajneeti Ka Rang",
    host: "Abhisar Sharma",
    isLive: false,
  },
  {
    time: "04:00 PM",
    title: "Desh Puchh Raha Hai",
    host: "Anjana Om Kashyap",
    isLive: true,
  },
  {
    time: "06:00 PM",
    title: "Sham Ki Khabar",
    host: "Sudhir Chaudhary",
    isLive: false,
  },
  {
    time: "09:00 PM",
    title: "Prime Time with Dekho",
    host: "Rubika Liyaquat",
    isLive: false,
  },
  {
    time: "11:00 PM",
    title: "Raat Ki Awaaz",
    host: "Gaurav Sawant",
    isLive: false,
  },
];

export const videoClips: VideoClip[] = [
  {
    id: "v1",
    title: "Full Press Conference: PM Modi on Budget 2025 Highlights",
    thumbnail: "https://picsum.photos/seed/presser-modi/400/225",
    duration: "18:42",
    timestamp: "3 hours ago",
  },
  {
    id: "v2",
    title: "Exclusive: RBI Governor on Inflation Trajectory and Rate Outlook",
    thumbnail: "https://picsum.photos/seed/rbi-governor/400/225",
    duration: "12:15",
    timestamp: "5 hours ago",
  },
  {
    id: "v3",
    title: "India vs Australia T20 Final: Match Highlights & Analysis",
    thumbnail: "https://picsum.photos/seed/t20-highlights/400/225",
    duration: "24:30",
    timestamp: "7 hours ago",
  },
  {
    id: "v4",
    title: "Ground Report: Delhi Pollution Crisis — Residents Speak Out",
    thumbnail: "https://picsum.photos/seed/delhi-ground/400/225",
    duration: "9:55",
    timestamp: "10 hours ago",
  },
];

export const articleBody = {
  id: "1",
  title:
    "PM Modi Chairs High-Level Security Meet Amid Heightened Border Tensions With China",
  category: "Politics" as const,
  author: "Rajiv Sharma",
  authorAvatar: "https://i.pravatar.cc/80?img=11",
  authorBio:
    "Senior Political Correspondent with 18 years covering South Asian geopolitics and national security affairs.",
  timestamp: "April 10, 2026 · 10:45 AM IST",
  readTime: "6 min read",
  mainImage: "https://picsum.photos/seed/pm-modi-security/1200/700",
  pullQuote:
    '"India will not cede a single inch of its sovereign territory. Our forces are fully prepared and our response will be measured but resolute." — Defence Ministry official source',
  paragraphs: [
    "Prime Minister Narendra Modi on Thursday convened an emergency session of the Cabinet Committee on Security (CCS), bringing together the Defence Minister, National Security Advisor Ajit Doval, and the Chiefs of all three armed services. The meeting, which lasted over three hours at South Block, was called in response to fresh satellite imagery showing unusual troop mobilisation along the Line of Actual Control in the Depsang Plains sector of eastern Ladakh.",
    "Sources privy to the deliberations told Dekho TV News that the government has put the Indian Army's Northern Command on heightened readiness, with two additional mountain divisions moved closer to forward positions over the past 10 days. The Indian Air Force has also repositioned several Rafale squadrons to forward operating bases in Leh and Srinagar, while the Indian Navy has been placed on secondary alert in the Arabian Sea.",
    "The diplomatic track is simultaneously active. External Affairs Minister S. Jaishankar spoke to his Chinese counterpart, Wang Yi, for 45 minutes on Wednesday evening in a conversation described by both sides as 'frank and constructive.' India's Ambassador to Beijing has also been called in for a series of briefings at the Ministery of Foreign Affairs.",
    "The development comes against the backdrop of a broader geopolitical shift in the region, with India deepening defence partnerships with the Quad nations — the United States, Japan, and Australia. A joint naval exercise in the Bay of Bengal concluded just last week, and India has fast-tracked procurement of additional artillery systems from South Korea under emergency procurement procedures.",
  ],
  inlineImage: "https://picsum.photos/seed/army-border/900/500",
  inlineCaption:
    "Indian Army personnel on patrol along the Line of Actual Control in eastern Ladakh. (File Photo)",
  relatedStories: [allArticles[1], allArticles[5], allArticles[7]],
};
