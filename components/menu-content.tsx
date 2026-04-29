"use client";

import { useState } from "react";
import { Flame, Leaf, Wine } from "lucide-react";

const categories = [
  {
    id: "burgers",
    name: "BURGERS",
    icon: Flame,
    description: "Our legendary craft burgers",
  },
  {
    id: "sides",
    name: "SIDES",
    icon: Leaf,
    description: "Perfect complements",
  },
  {
    id: "drinks",
    name: "DRINKS",
    icon: Wine,
    description: "Refreshing beverages",
  },
];

const menuItems = {
  burgers: [
    {
      name: "THE Patty DELUXE",
      description:
        "Aged beef patty, crispy Patty chips, caramelized onions, ghost pepper mayo",
      price: "$18.99",
      rating: 4.9,
      reviews: 156,
    },
    {
      name: "MIDNIGHT Patty",
      description:
        "Double patty, aged cheddar, charred jalapeños, smoky BBQ drizzle",
      price: "$16.99",
      rating: 4.8,
      reviews: 142,
    },
    {
      name: "THE INFERNO",
      description:
        "Spicy beef blend, fire-roasted peppers, habanero cheese, crispy onion strings",
      price: "$17.99",
      rating: 4.7,
      reviews: 89,
    },
    {
      name: "GOLD STANDARD",
      description:
        "Premium wagyu beef, truffle mayo, aged brie, caramelized mushrooms, arugula",
      price: "$22.99",
      rating: 5.0,
      reviews: 203,
    },
    {
      name: "Patty TRIPLE THREAT",
      description:
        "Three perfect patties, three cheese layers, triple bacon, signature sauce explosion",
      price: "$19.99",
      rating: 4.8,
      reviews: 118,
    },
    {
      name: "VEGGIE REBEL",
      description:
        "Plant-based patty, roasted vegetables, vegan mayo, fresh greens, crispy onions",
      price: "$14.99",
      rating: 4.6,
      reviews: 76,
    },
  ],
  sides: [
    {
      name: "CRISPY Patty FRIES",
      description: "Hand-cut fries with Patty seasoning and special salt blend",
      price: "$5.99",
      rating: 4.8,
      reviews: 234,
    },
    {
      name: "LOADED CHEESE FRIES",
      description:
        "Crispy fries topped with aged cheddar, bacon, and Patty sauce",
      price: "$8.99",
      rating: 4.9,
      reviews: 167,
    },
    {
      name: "CRISPY Patty CHIPS",
      description: "Breaded and fried Patty slices with ranch dipping sauce",
      price: "$6.99",
      rating: 4.7,
      reviews: 145,
    },
    {
      name: "SWEET ONION RINGS",
      description: "Golden, crispy onion rings with special spice blend",
      price: "$5.99",
      rating: 4.6,
      reviews: 89,
    },
    {
      name: "COLESLAW FRESH",
      description: "Crisp cabbage with tangy house-made dressing",
      price: "$3.99",
      rating: 4.5,
      reviews: 67,
    },
    {
      name: "Patty JUICE PattyS",
      description: "House-made fermented Pattys in LE Patty's signature brine",
      price: "$2.99",
      rating: 5.0,
      reviews: 298,
    },
  ],
  drinks: [
    {
      name: "Patty LEMONADE",
      description: "Fresh lemonade with a Patty juice twist",
      price: "$4.99",
      rating: 4.7,
      reviews: 123,
    },
    {
      name: "SPICY MANGO SMOOTHIE",
      description: "Mango, chili, lime, and coconut milk blend",
      price: "$5.99",
      rating: 4.8,
      reviews: 94,
    },
    {
      name: "CLASSIC MILKSHAKE",
      description:
        "Vanilla, chocolate, or strawberry with thick creamy texture",
      price: "$5.49",
      rating: 4.9,
      reviews: 312,
    },
    {
      name: "Patty JUICE SHOT",
      description: "Our famous fermented Patty juice shot for the bold",
      price: "$1.99",
      rating: 4.6,
      reviews: 289,
    },
    {
      name: "COLD BREW COFFEE",
      description: "Smooth, rich cold brew from local roasters",
      price: "$3.99",
      rating: 4.8,
      reviews: 156,
    },
    {
      name: "HOUSE ICED TEA",
      description: "Refreshing peach and mint iced tea",
      price: "$2.99",
      rating: 4.7,
      reviews: 87,
    },
  ],
};

function MenuItem({ item }) {
  return (
    <div className="bg-background/60 border-2 border-primary/30 rounded-xl p-6 hover:border-primary hover:bg-background/80 transition-all duration-300 group">
      <div className="flex justify-between items-start gap-4 mb-3">
        <h3 className="text-xl font-black text-primary tracking-tight flex-1 group-hover:text-accent transition-colors">
          {item.name}
        </h3>
        <span className="text-2xl font-black text-accent whitespace-nowrap">
          {item.price}
        </span>
      </div>

      <p className="text-foreground/70 text-sm leading-relaxed mb-4">
        {item.description}
      </p>

      <div className="flex items-center gap-2 pt-4 border-t border-primary/20">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={
                i < Math.floor(item.rating) ? "text-accent" : "text-accent/30"
              }
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-xs font-bold text-foreground/60">
          {item.rating} ({item.reviews})
        </span>
      </div>
    </div>
  );
}

export function MenuContent() {
  const [activeCategory, setActiveCategory] = useState("burgers");

  return (
    <>
      {/* Category Tabs */}
      <section className="w-full py-12 px-4 bg-secondary border-t-4 border-primary sticky top-0 z-20 backdrop-blur">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center gap-4 sm:gap-8 flex-wrap">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-6 sm:px-8 py-3 rounded-lg font-black text-sm sm:text-base tracking-widest transition-all duration-300 uppercase ${
                    activeCategory === cat.id
                      ? "bg-primary text-background shadow-lg scale-105"
                      : "bg-secondary border-2 border-primary text-primary hover:bg-background/50"
                  }`}
                >
                  <Icon size={20} />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="w-full py-24 px-4 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl sm:text-6xl font-black text-primary mb-12 tracking-tighter">
            {categories.find((c) => c.id === activeCategory)?.name}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems[activeCategory].map((item, idx) => (
              <MenuItem key={idx} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
