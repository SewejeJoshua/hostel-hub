import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";
import room4 from "@/assets/room-4.jpg";

export type Property = {
  id: string;
  title: string;
  image: string;
  gallery: string[];
  price: number;
  campus: string;
  distanceKm: number;
  roomType: "Self-contain" | "Single Room" | "Shared Apt" | "1 Bedroom" | "2 Bedroom";
  rating: number;
  reviews: number;
  verified: boolean;
  available: boolean;
  agent: { name: string; rating: number; verified: boolean; avatarColor: string };
  amenities: string[];
  description: string;
};

const allImages = [room1, room2, room3, room4];

export const properties: Property[] = [
  {
    id: "p1",
    title: "Sunrise Lodge — Off-campus Studio",
    image: room1,
    gallery: allImages,
    price: 450000,
    campus: "University of Lagos",
    distanceKm: 0.8,
    roomType: "Self-contain",
    rating: 4.8,
    reviews: 124,
    verified: true,
    available: true,
    agent: { name: "Adaeze Okeke", rating: 4.9, verified: true, avatarColor: "bg-primary" },
    amenities: ["24/7 Power", "WiFi", "Water", "Security", "Parking", "Furnished"],
    description: "A bright, fully furnished self-contained studio just 800m from the main campus gate. Perfect for focused study with reliable power and water.",
  },
  {
    id: "p2",
    title: "Palm Court Residences",
    image: room4,
    gallery: [room4, room2, room1, room3],
    price: 320000,
    campus: "Covenant University",
    distanceKm: 1.2,
    roomType: "Shared Apt",
    rating: 4.6,
    reviews: 88,
    verified: true,
    available: true,
    agent: { name: "Tunde Bakare", rating: 4.7, verified: true, avatarColor: "bg-accent" },
    amenities: ["WiFi", "Water", "Security", "Common Area"],
    description: "Modern shared apartment with two spacious sofas, communal living area and friendly neighbours. Walking distance to lecture halls.",
  },
  {
    id: "p3",
    title: "Maple Hostel — Single Room",
    image: room3,
    gallery: [room3, room1, room2, room4],
    price: 180000,
    campus: "University of Ibadan",
    distanceKm: 0.5,
    roomType: "Single Room",
    rating: 4.4,
    reviews: 56,
    verified: true,
    available: false,
    agent: { name: "Chioma Eze", rating: 4.5, verified: true, avatarColor: "bg-primary-deep" },
    amenities: ["WiFi", "Water", "Study Desk"],
    description: "Quiet single room in a well-managed hostel. Excellent for students who value privacy and proximity to the library.",
  },
  {
    id: "p4",
    title: "Greenfield 2-Bedroom Flat",
    image: room2,
    gallery: [room2, room1, room4, room3],
    price: 850000,
    campus: "Babcock University",
    distanceKm: 2.0,
    roomType: "2 Bedroom",
    rating: 4.9,
    reviews: 211,
    verified: true,
    available: true,
    agent: { name: "Femi Adelaja", rating: 5.0, verified: true, avatarColor: "bg-accent" },
    amenities: ["24/7 Power", "WiFi", "Water", "Security", "Parking", "Furnished", "Kitchen"],
    description: "Spacious 2-bedroom flat ideal for sharing. Premium finishing, fully serviced compound with 24/7 power backup.",
  },
  {
    id: "p5",
    title: "Riverside 1-Bedroom",
    image: room1,
    gallery: [room1, room3, room2, room4],
    price: 600000,
    campus: "University of Lagos",
    distanceKm: 1.5,
    roomType: "1 Bedroom",
    rating: 4.7,
    reviews: 92,
    verified: true,
    available: true,
    agent: { name: "Adaeze Okeke", rating: 4.9, verified: true, avatarColor: "bg-primary" },
    amenities: ["WiFi", "Water", "Security", "Furnished"],
    description: "Charming 1-bedroom apartment with natural light all day. Perfect for postgraduate students.",
  },
  {
    id: "p6",
    title: "Crystal Hostel Block B",
    image: room4,
    gallery: [room4, room1, room3, room2],
    price: 220000,
    campus: "Obafemi Awolowo University",
    distanceKm: 0.3,
    roomType: "Shared Apt",
    rating: 4.5,
    reviews: 67,
    verified: true,
    available: true,
    agent: { name: "Bisi Ade", rating: 4.6, verified: true, avatarColor: "bg-primary" },
    amenities: ["WiFi", "Water", "Security"],
    description: "Right at the campus gate. Vibrant student community with regular events and 24/7 security presence.",
  },
];

export const campuses = [
  { name: "University of Lagos", city: "Lagos", listings: 234 },
  { name: "Covenant University", city: "Ota", listings: 142 },
  { name: "University of Ibadan", city: "Ibadan", listings: 189 },
  { name: "Obafemi Awolowo University", city: "Ile-Ife", listings: 156 },
  { name: "Babcock University", city: "Ilishan", listings: 98 },
  { name: "Ahmadu Bello University", city: "Zaria", listings: 174 },
];

export function formatPrice(n: number) {
  return "₦" + n.toLocaleString();
}
