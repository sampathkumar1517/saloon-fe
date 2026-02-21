export const salons = [
  {
    id: 1,
    name: "SK Men's Saloon",
    rating: 4.8,
    reviews: 245,
    location: { lat: 12.9716, lng: 77.5946, address: "Kanchipuram, Tamil Nadu" },
    phone: "+91 98765 43210",
    email: "sk.saloon@example.com",
    experience: "30+ Years",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800",
    services: [
      { id: 1, name: "Haircut", price: 100, duration: "30 min" },
      { id: 2, name: "Shave", price: 50, duration: "20 min" },
      { id: 3, name: "Color dye", price: 100, duration: "45 min" },
      { id: 4, name: "Head Massage", price: 300, duration: "60 min" }
    ],
    employees: [
      { id: 1, name: "Rajesh Kumar", experience: "15 years", specialty: "Hair Styling", rating: 4.9, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" },
      { id: 2, name: "Suresh M", experience: "12 years", specialty: "Shaving Expert", rating: 4.7, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200" },
      { id: 3, name: "Vijay S", experience: "10 years", specialty: "Hair Coloring", rating: 4.8, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200" }
    ]
  },
  {
    id: 2,
    name: "Elite Men's Studio",
    rating: 4.6,
    reviews: 189,
    location: { lat: 13.0827, lng: 80.2707, address: "Chennai, Tamil Nadu" },
    phone: "+91 98765 12345",
    email: "elite.studio@example.com",
    experience: "20+ Years",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800",
    services: [
      { id: 1, name: "Haircut", price: 150, duration: "40 min" },
      { id: 2, name: "Beard Trim", price: 75, duration: "25 min" },
      { id: 3, name: "Hair Spa", price: 400, duration: "90 min" }
    ],
    employees: [
      { id: 1, name: "Arun P", experience: "18 years", specialty: "Premium Styling", rating: 4.9, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200" },
      { id: 2, name: "Kumar R", experience: "14 years", specialty: "Beard Specialist", rating: 4.6, image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200" }
    ]
  }
];

export type Salon = typeof salons[number];
