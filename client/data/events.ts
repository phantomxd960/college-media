import type { EventItem } from "@/components/EventCard";

export const EVENTS: EventItem[] = [
  {
    id: "1",
    title: "AI & ML Hackathon 2025",
    description: "A 24-hour hackathon focused on building real-world AI/ML solutions with mentorship, workshops, and prizes.",
    dateTime: new Date().toISOString(),
    college: "Tech Institute of Delhi",
    location: "Delhi, IN",
    type: "Tech",
    fee: { kind: "Paid", amount: 499 },
    image:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1600&auto=format&fit=crop",
    ],
    registrationUrl: "https://example.com/register/ai-ml-hackathon",
  },
  {
    id: "2",
    title: "Cultural Night: Music & Dance Fiesta",
    description: "An evening of music, dance, and performances celebrating diversity across campuses.",
    dateTime: new Date(Date.now() + 86400000).toISOString(),
    college: "National Arts College",
    location: "Mumbai, IN",
    type: "Cultural",
    fee: { kind: "Free" },
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1515165562835-c3b8c59c5f2b?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1481988535861-271139e06469?q=80&w=1600&auto=format&fit=crop",
    ],
  },
  {
    id: "3",
    title: "Sports Meet: Inter-College Athletics",
    description: "Track and field events with inter-college participation. Cheer your teams and compete for medals.",
    dateTime: new Date(Date.now() + 3 * 86400000).toISOString(),
    college: "Greenfield University",
    location: "Bengaluru, IN",
    type: "Sports",
    fee: { kind: "Free" },
    image:
      "https://images.unsplash.com/photo-1577223625816-8c09d29f6f06?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1600&auto=format&fit=crop",
    ],
  },
  {
    id: "4",
    title: "Hands-on Workshop: Robotics 101",
    description: "Build and program your first robot. Components and kits provided, limited seats only.",
    dateTime: new Date(Date.now() + 5 * 86400000).toISOString(),
    college: "SV Engineering College",
    location: "Hyderabad, IN",
    type: "Workshops",
    fee: { kind: "Paid", amount: 299 },
    image:
      "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1600&auto=format&fit=crop",
    ],
    registrationUrl: "https://example.com/register/robotics-101",
  },
  {
    id: "5",
    title: "Hack the Future: Blockchain Bootcamp",
    description: "Deep-dive into blockchain fundamentals, smart contracts, and hands-on project building.",
    dateTime: new Date(Date.now() + 9 * 86400000).toISOString(),
    college: "IIT Bombay",
    location: "Mumbai, IN",
    type: "Tech",
    fee: { kind: "Paid", amount: 799 },
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop",
    ],
  },
  {
    id: "6",
    title: "College Fest: Carnival of Cultures",
    description: "A day-long festival of food, art, and performances featuring student clubs and societies.",
    dateTime: new Date(Date.now() + 12 * 86400000).toISOString(),
    college: "St. Joseph's College",
    location: "Chennai, IN",
    type: "Cultural",
    fee: { kind: "Free" },
    image:
      "https://images.unsplash.com/photo-1508606572321-901ea443707f?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop",
    ],
  },
  {
    id: "7",
    title: "Workshop: UI/UX Design Sprint",
    description: "Learn user-centered design by running a mini design sprint with mentors from industry.",
    dateTime: new Date(Date.now() + 2 * 86400000).toISOString(),
    college: "Design School of Pune",
    location: "Pune, IN",
    type: "Workshops",
    fee: { kind: "Paid", amount: 199 },
    image:
      "https://images.unsplash.com/photo-1587613451745-0665e6bd436e?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1522071901873-411886a10004?q=80&w=1600&auto=format&fit=crop",
    ],
  },
  {
    id: "8",
    title: "Football Championship Finals",
    description: "Witness the thrilling finale as the top two college teams battle for the cup.",
    dateTime: new Date(Date.now() + 7 * 86400000).toISOString(),
    college: "South City University",
    location: "Kolkata, IN",
    type: "Sports",
    fee: { kind: "Free" },
    image:
      "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1600&auto=format&fit=crop",
    ],
  },
];
