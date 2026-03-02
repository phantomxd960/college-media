export interface College {
  slug: string;
  name: string;
  description: string;
  location: string;
  image: string;
}

export const collegeSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

export const COLLEGES: Record<string, College> = {
  [collegeSlug("Tech Institute of Delhi")]: {
    slug: collegeSlug("Tech Institute of Delhi"),
    name: "Tech Institute of Delhi",
    description:
      "A leading institute fostering innovation across computer science, AI/ML, and engineering disciplines.",
    location: "Delhi, IN",
    image:
      "https://images.unsplash.com/photo-1537202108838-e7072bad1927?q=80&w=1600&auto=format&fit=crop",
  },
  [collegeSlug("National Arts College")]: {
    slug: collegeSlug("National Arts College"),
    name: "National Arts College",
    description:
      "Celebrated for performing arts, design, and cultural festivals with vibrant student communities.",
    location: "Mumbai, IN",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
  },
  [collegeSlug("Greenfield University")]: {
    slug: collegeSlug("Greenfield University"),
    name: "Greenfield University",
    description:
      "Known for athletics and research, with expansive grounds and a thriving sports culture.",
    location: "Bengaluru, IN",
    image:
      "https://images.unsplash.com/photo-1496302662116-35cc4f36df92?q=80&w=1600&auto=format&fit=crop",
  },
  [collegeSlug("SV Engineering College")]: {
    slug: collegeSlug("SV Engineering College"),
    name: "SV Engineering College",
    description:
      "Hands-on engineering programs with strong robotics and electronics labs.",
    location: "Hyderabad, IN",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
  },
  [collegeSlug("IIT Bombay")]: {
    slug: collegeSlug("IIT Bombay"),
    name: "IIT Bombay",
    description:
      "Premier institute driving cutting-edge research and entrepreneurship across India.",
    location: "Mumbai, IN",
    image:
      "https://images.unsplash.com/photo-1531266752426-6b156c9f3c53?q=80&w=1600&auto=format&fit=crop",
  },
  [collegeSlug("St. Joseph's College")]: {
    slug: collegeSlug("St. Joseph's College"),
    name: "St. Joseph's College",
    description:
      "Historic campus with rich tradition in arts and community engagement.",
    location: "Chennai, IN",
    image:
      "https://images.unsplash.com/photo-1558522195-e1201b090344?q=80&w=1600&auto=format&fit=crop",
  },
  [collegeSlug("Design School of Pune")]: {
    slug: collegeSlug("Design School of Pune"),
    name: "Design School of Pune",
    description:
      "Design-forward institution focused on product, graphic, and UX disciplines.",
    location: "Pune, IN",
    image:
      "https://images.unsplash.com/photo-1516302350523-4c1f1b1d9907?q=80&w=1600&auto=format&fit=crop",
  },
  [collegeSlug("South City University")]: {
    slug: collegeSlug("South City University"),
    name: "South City University",
    description:
      "Comprehensive university with active sports leagues and student societies.",
    location: "Kolkata, IN",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop",
  },
};

export const getCollegeBySlug = (slug: string): College | undefined => COLLEGES[slug];
export const getCollegeByName = (name: string): College | undefined => COLLEGES[collegeSlug(name)];
