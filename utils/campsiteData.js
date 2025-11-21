const CAMPSITES_DATA = [
  {
    id: 1,
    name: "Anawangin Cove",
    location: "Zambales",
    region: "Luzon",
    price: 500,
    rating: 4.8,
    reviews: 324,
    type: "beach",
    description: "A stunning white sand cove surrounded by pine trees, perfect for beach camping and water activities.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    amenities: ["tent", "wifi", "zap"],
    capacity: 50
  },
  {
    id: 2,
    name: "Mt. Pulag Base Camp",
    location: "Benguet",
    region: "Luzon",
    price: 400,
    rating: 4.9,
    reviews: 567,
    type: "mountain",
    description: "Experience the sea of clouds at the Philippines' third highest peak with breathtaking sunrise views.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    amenities: ["mountain", "sunrise", "thermometer"],
    capacity: 100
  },
  {
    id: 3,
    name: "Calaguas Island",
    location: "Camarines Norte",
    region: "Luzon",
    price: 600,
    rating: 4.7,
    reviews: 412,
    type: "beach",
    description: "Pristine white sand beaches and crystal clear waters make this a tropical paradise.",
    image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80",
    amenities: ["waves", "sun", "palmtree"],
    capacity: 80
  },
  {
    id: 4,
    name: "Taal Vista Camp",
    location: "Batangas",
    region: "Luzon",
    price: 450,
    rating: 4.6,
    reviews: 289,
    type: "mountain",
    description: "Camp with panoramic views of Taal Volcano and lake, perfect for photography enthusiasts.",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
    amenities: ["camera", "mountain", "eye"],
    capacity: 60
  },
  {
    id: 5,
    name: "Masasa Beach Camp",
    location: "Batangas",
    region: "Luzon",
    price: 550,
    rating: 4.8,
    reviews: 378,
    type: "beach",
    description: "Powdery white sand beach with calm waters, ideal for swimming and snorkeling.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    amenities: ["waves", "fish", "sun"],
    capacity: 70
  },
  {
    id: 6,
    name: "Sagada Echo Valley",
    location: "Mountain Province",
    region: "Luzon",
    price: 380,
    rating: 4.9,
    reviews: 445,
    type: "mountain",
    description: "Camp among pine forests with stunning mountain views and cool climate.",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
    amenities: ["tree-pine", "mountain", "cloud"],
    capacity: 45
  },
  {
    id: 7,
    name: "Batanes Lighthouse Camp",
    location: "Batanes",
    region: "Luzon",
    price: 700,
    rating: 4.8,
    reviews: 298,
    type: "beach",
    description: "Dramatic coastal cliffs and rolling hills with panoramic ocean views.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    amenities: ["lighthouse", "wind", "camera"],
    capacity: 35
  },
  {
    id: 8,
    name: "Coron Island Camp",
    location: "Palawan",
    region: "Luzon",
    price: 650,
    rating: 4.9,
    reviews: 523,
    type: "beach",
    description: "Crystal clear lagoons and limestone cliffs perfect for island camping adventure.",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
    amenities: ["anchor", "waves", "fish"],
    capacity: 60
  },
  {
    id: 9,
    name: "Lake Sebu Camp",
    location: "South Cotabato",
    region: "Mindanao",
    price: 420,
    rating: 4.7,
    reviews: 367,
    type: "lake",
    description: "Serene lakeside camping with waterfall views and indigenous cultural experiences.",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
    amenities: ["droplets", "fish", "tent"],
    capacity: 55
  },
  {
    id: 10,
    name: "Camiguin Forest Camp",
    location: "Camiguin",
    region: "Mindanao",
    price: 480,
    rating: 4.8,
    reviews: 412,
    type: "forest",
    description: "Lush tropical forest camping near waterfalls and natural hot springs.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    amenities: ["tree-deciduous", "droplets", "thermometer"],
    capacity: 40
  }
];

// Generate more campsites to reach 200+
const regions = ["Luzon", "Visayas", "Mindanao"];
const types = ["beach", "mountain", "forest", "lake", "river"];
const locations = [
  "Palawan", "Cebu", "Bohol", "Siargao", "Boracay", "Davao", "Ilocos", "La Union",
  "Baguio", "Sagada", "Batanes", "Camiguin", "Dumaguete", "Coron", "El Nido",
  "Tagaytay", "Subic", "Pangasinan", "Albay", "Sorsogon", "Leyte", "Samar",
  "Negros", "Panay", "Mindoro", "Marinduque", "Romblon", "Catanduanes", "Masbate"
];

const imageUrls = [
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
  "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
  "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
  "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80",
  "https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=800&q=80"
];

for (let i = 11; i <= 200; i++) {
  const location = locations[Math.floor(Math.random() * locations.length)];
  const type = types[Math.floor(Math.random() * types.length)];
  const region = regions[Math.floor(Math.random() * regions.length)];
  
  CAMPSITES_DATA.push({
    id: i,
    name: `${location} ${type.charAt(0).toUpperCase() + type.slice(1)} Camp`,
    location: location,
    region: region,
    price: Math.floor(Math.random() * 800) + 300,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    reviews: Math.floor(Math.random() * 500) + 50,
    type: type,
    description: `Experience the natural beauty of ${location} at this ${type} campsite. Perfect for families and adventurers seeking outdoor adventure.`,
    image: imageUrls[Math.floor(Math.random() * imageUrls.length)],
    amenities: ["tent", "wifi", "zap"].sort(() => Math.random() - 0.5).slice(0, 3),
    capacity: Math.floor(Math.random() * 100) + 30
  });
}
