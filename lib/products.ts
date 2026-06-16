export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  category: string;
  sustainability: number;
  image: string;
  badge: string;
  desc: string;
  seller: string;
};

export const allProducts: Product[] = [
  // Bagasse Meal Trays
  { id: 1, name: "3-Compartment Bagasse Meal Tray with Lid", price: 299, originalPrice: 450, rating: 4.9, reviews: 312, category: "Bagasse Trays", sustainability: 98, image: "/products/bagasse_meal_trays.png", badge: "bestseller", seller: "Earth Centric", desc: "Microwave safe, hot & cold food friendly" },
  { id: 2, name: "2-Compartment Bagasse Meal Tray", price: 249, originalPrice: 380, rating: 4.8, reviews: 210, category: "Bagasse Trays", sustainability: 97, image: "/products/bagasse_meal_trays.png", badge: "verified", seller: "Earth Centric", desc: "Sturdy, leak-proof sugarcane pulp tray" },
  { id: 3, name: "Single Compartment Bagasse Tray (Pack of 25)", price: 199, originalPrice: 320, rating: 4.7, reviews: 178, category: "Bagasse Trays", sustainability: 96, image: "/products/bagasse_meal_trays.png", badge: "eco", seller: "Earth Centric", desc: "Biodegradable & compostable" },

  // Delivery Containers
  { id: 4, name: "Bagasse Delivery Container with Lid - Large", price: 349, originalPrice: 520, rating: 4.9, reviews: 289, category: "Delivery Containers", sustainability: 98, image: "/products/bagasse_delivery_containers.png", badge: "bestseller", seller: "Earth Centric", desc: "Perfect for restaurant deliveries" },
  { id: 5, name: "Bagasse Delivery Container - Medium", price: 279, originalPrice: 420, rating: 4.8, reviews: 195, category: "Delivery Containers", sustainability: 97, image: "/products/bagasse_delivery_containers.png", badge: "verified", seller: "Earth Centric", desc: "Stackable, leak-proof design" },
  { id: 6, name: "Bagasse Delivery Container - Small (Pack of 50)", price: 399, originalPrice: 590, rating: 4.7, reviews: 143, category: "Delivery Containers", sustainability: 96, image: "/products/bagasse_delivery_containers.png", badge: "eco", seller: "Earth Centric", desc: "Ideal for snacks and sides" },

  // Clamshells
  { id: 7, name: "Large Bagasse Clamshell Container", price: 319, originalPrice: 480, rating: 4.9, reviews: 267, category: "Clamshells", sustainability: 98, image: "/products/bagasse_clamshells.png", badge: "bestseller", seller: "Earth Centric", desc: "Hinged design, hot & cold food safe" },
  { id: 8, name: "Medium Bagasse Clamshell (Pack of 25)", price: 269, originalPrice: 400, rating: 4.8, reviews: 198, category: "Clamshells", sustainability: 97, image: "/products/bagasse_clamshells.png", badge: "verified", seller: "Earth Centric", desc: "Microwave safe, 100% compostable" },
  { id: 9, name: "Small Bagasse Clamshell - Burger Box", price: 229, originalPrice: 350, rating: 4.7, reviews: 156, category: "Clamshells", sustainability: 96, image: "/products/bagasse_clamshells.png", badge: "eco", seller: "Earth Centric", desc: "Perfect for burgers and sandwiches" },

  // Tableware
  { id: 10, name: "Eco-Friendly Tableware Set - 50 pieces", price: 599, originalPrice: 899, rating: 4.9, reviews: 345, category: "Tableware", sustainability: 99, image: "/products/eco_tableware_set.png", badge: "bestseller", seller: "Earth Centric", desc: "Plates, bowls & cups in one set" },
  { id: 11, name: "Bagasse Round Plates Pack of 25", price: 349, originalPrice: 520, rating: 4.8, reviews: 221, category: "Tableware", sustainability: 97, image: "/products/eco_tableware_set.png", badge: "verified", seller: "Earth Centric", desc: "Sturdy, microwave-safe plates" },
  { id: 12, name: "Bagasse Bowl Set - Deep & Shallow", price: 289, originalPrice: 430, rating: 4.7, reviews: 167, category: "Tableware", sustainability: 96, image: "/products/eco_tableware_set.png", badge: "eco", seller: "Earth Centric", desc: "Ideal for curries and soups" },

  // Paper Products
  { id: 13, name: "Ripple Wall Paper Coffee Cups (Pack of 50)", price: 449, originalPrice: 680, rating: 4.8, reviews: 298, category: "Paper Products", sustainability: 95, image: "/products/paper_cups_products.png", badge: "bestseller", seller: "Earth Centric", desc: "Double-wall insulated, leak-proof lids" },
  { id: 14, name: "Kraft Paper Cups with Lids - 250ml", price: 329, originalPrice: 490, rating: 4.7, reviews: 187, category: "Paper Products", sustainability: 94, image: "/products/paper_cups_products.png", badge: "verified", seller: "Earth Centric", desc: "Great for hot beverages" },
  { id: 15, name: "White Disposable Paper Cups - 100pc", price: 249, originalPrice: 370, rating: 4.6, reviews: 134, category: "Paper Products", sustainability: 93, image: "/products/paper_cups_products.png", badge: "eco", seller: "Earth Centric", desc: "Compostable & water-resistant" },

  // Cutlery
  { id: 16, name: "Wooden Cutlery Set - Fork, Spoon & Knife (100 sets)", price: 499, originalPrice: 750, rating: 4.9, reviews: 376, category: "Cutlery", sustainability: 99, image: "/products/eco_cutlery_set.png", badge: "bestseller", seller: "Earth Centric", desc: "Natural birchwood, fully biodegradable" },
  { id: 17, name: "Plant-Starch Spoon Pack of 50", price: 199, originalPrice: 299, rating: 4.8, reviews: 212, category: "Cutlery", sustainability: 98, image: "/products/eco_cutlery_set.png", badge: "verified", seller: "Earth Centric", desc: "Stronger than plastic, compostable" },
  { id: 18, name: "Eco Wooden Fork Pack of 50", price: 179, originalPrice: 270, rating: 4.7, reviews: 145, category: "Cutlery", sustainability: 97, image: "/products/eco_cutlery_set.png", badge: "eco", seller: "Earth Centric", desc: "Smooth finish, heat resistant" },

  // Housekeeping
  { id: 19, name: "Professional Housekeeping Starter Kit", price: 1999, originalPrice: 2999, rating: 4.8, reviews: 124, category: "Housekeeping", sustainability: 90, image: "/products/housekeeping_products.png", badge: "bestseller", seller: "Earth Centric", desc: "Complete janitorial setup for hotels" },
  { id: 20, name: "Commercial Cleaning Trolley with Accessories", price: 2499, originalPrice: 3500, rating: 4.7, reviews: 98, category: "Housekeeping", sustainability: 88, image: "/products/housekeeping_products.png", badge: "verified", seller: "Earth Centric", desc: "Heavy-duty, professional grade" },
  { id: 21, name: "Eco Mop & Bucket Set", price: 799, originalPrice: 1199, rating: 4.6, reviews: 167, category: "Housekeeping", sustainability: 89, image: "/products/housekeeping_products.png", badge: "eco", seller: "Earth Centric", desc: "Reusable, durable construction" },

  // Disposable
  { id: 22, name: "Tissue Paper Rolls (Pack of 12)", price: 399, originalPrice: 599, rating: 4.8, reviews: 289, category: "Disposable", sustainability: 92, image: "/products/disposable_products.png", badge: "bestseller", seller: "Earth Centric", desc: "Soft, strong & eco-certified" },
  { id: 23, name: "Recycled Paper Napkins (Pack of 200)", price: 199, originalPrice: 299, rating: 4.7, reviews: 234, category: "Disposable", sustainability: 94, image: "/products/disposable_products.png", badge: "verified", seller: "Earth Centric", desc: "Biodegradable, restaurant quality" },
  { id: 24, name: "Paper Hand Towels Dispenser Pack", price: 299, originalPrice: 450, rating: 4.6, reviews: 156, category: "Disposable", sustainability: 91, image: "/products/disposable_products.png", badge: "eco", seller: "Earth Centric", desc: "Ideal for washrooms and kitchens" },
];

export const productDetails: Record<number, {
  highlights: string[];
  specs: { label: string; value: string }[];
  reviewList: { name: string; rating: number; date: string; comment: string; helpful: number }[];
}> = {
  1: {
    highlights: ["3 compartments — separates sides from main course", "100% sugarcane bagasse — byproduct of sugar production", "Microwave & oven safe up to 220°C", "Leak-proof, grease-resistant design", "Certified compostable — decomposes in 90 days", "Hot & cold food friendly"],
    specs: [{ label: "Material", value: "Sugarcane Bagasse" }, { label: "Pack Size", value: "25 units" }, { label: "Compartments", value: "3" }, { label: "Microwave Safe", value: "Yes (up to 220°C)" }, { label: "Compostable", value: "Yes — 90 days" }, { label: "Dimensions", value: "27cm × 20cm × 4cm" }, { label: "Weight", value: "900g per pack" }],
    reviewList: [{ name: "Ravi Kumar", rating: 5, date: "2 weeks ago", comment: "Excellent quality! We use these daily in our restaurant. Very sturdy and the compartments prevent mixing of food. Customers love that we care about the environment.", helpful: 34 }, { name: "Priya Mehta", rating: 5, date: "1 month ago", comment: "Switched from plastic trays and haven't looked back. These are just as good if not better. Earth Centric's quality is consistently high.", helpful: 21 }, { name: "Suresh Nair", rating: 4, date: "3 weeks ago", comment: "Great product. Microwave safe which is a big plus. Only minor thing is they can warp slightly with extremely hot gravies but still perfectly usable.", helpful: 12 }, { name: "Ganga Singh", rating: 5, date: "5 days ago", comment: "Perfect for our canteen. Ordered bulk and delivery was fast. Will definitely reorder.", helpful: 8 }],
  },
  16: {
    highlights: ["Natural birchwood — 100% food-safe", "Smooth splinter-free finish", "Set includes fork, spoon & knife", "Heat resistant up to 80°C", "Fully biodegradable and compostable", "Perfect for restaurants, events, and home use"],
    specs: [{ label: "Material", value: "Birchwood" }, { label: "Pack Size", value: "100 sets" }, { label: "Includes", value: "Fork, Spoon, Knife" }, { label: "Length", value: "140mm" }, { label: "Heat Resistant", value: "Yes (up to 80°C)" }, { label: "Biodegradable", value: "Yes" }, { label: "Weight", value: "600g per pack" }],
    reviewList: [{ name: "Arjun Nair", rating: 5, date: "1 week ago", comment: "Best eco cutlery I've used. Very sturdy — doesn't break even with thick gravies. Guests at our event loved the wooden aesthetic too.", helpful: 47 }, { name: "Meera Patel", rating: 5, date: "3 weeks ago", comment: "Switched from plastic and these are actually better. No weird taste, very smooth, and feels premium. Earth Centric never disappoints.", helpful: 29 }, { name: "John D.", rating: 4, date: "2 months ago", comment: "Good quality wooden cutlery. The finish is very smooth. Slightly pricier than plastic alternatives but absolutely worth it for the eco factor.", helpful: 15 }],
  },
};

// Generic fallback for products without custom details
export function getProductDetails(id: number) {
  return productDetails[id] ?? {
    highlights: [
      "100% made from sugarcane bagasse — a renewable resource",
      "Biodegradable — decomposes naturally within 90 days",
      "Microwave and oven safe up to 200°C",
      "Leak-proof and grease-resistant design",
      "Hot & cold food friendly",
      "Certified compostable by international standards",
    ],
    specs: [
      { label: "Material", value: "Sugarcane Bagasse / Plant-based" },
      { label: "Microwave Safe", value: "Yes" },
      { label: "Compostable", value: "Yes — 90 days" },
      { label: "Food Safe", value: "Yes — BPA free" },
      { label: "Sold by", value: "Earth Centric" },
      { label: "Ships from", value: "Earth Centric Warehouse, India" },
    ],
    reviewList: [
      { name: "Sanjay Kumar", rating: 5, date: "1 week ago", comment: "Excellent quality product! Fast delivery and well-packaged. Will definitely order again.", helpful: 18 },
      { name: "Anjali Sharma", rating: 5, date: "2 weeks ago", comment: "Very happy with this purchase. Great eco-friendly alternative. Earth Centric's packaging quality is top-notch.", helpful: 11 },
      { name: "Rohit Verma", rating: 4, date: "1 month ago", comment: "Good product, does exactly what it says. Slightly pricier than plastic but the eco benefit is worth it.", helpful: 7 },
    ],
  };
}
