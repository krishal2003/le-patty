"use client";

import { Star } from "lucide-react";

const featuredItems = [
  {
    name: "THE Patty DELUXE",
    description:
      "Aged beef patty, crispy Patty chips, caramelized onions, ghost pepper mayo",
    price: "$18.99",
    badge: "BESTSELLER",
  },
  {
    name: "MIDNIGHT Patty",
    description:
      "Double patty, aged cheddar, charred jalapeños, smoky BBQ drizzle",
    price: "$16.99",
    badge: "CHEF'S PICK",
  },
  {
    name: "THE INFERNO",
    description:
      "Spicy beef blend, fire-roasted peppers, habanero cheese, crispy onion strings",
    price: "$17.99",
    badge: "LIMITED EDITION",
  },
];

export function FeaturedItems() {
  return (
    <section className="w-full py-24 px-4 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-6xl sm:text-7xl font-black text-primary mb-4 tracking-tighter"
            style={{ letterSpacing: "-0.03em" }}
          >
            SIGNATURE BURGERS
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Hand-crafted with premium ingredients and bold flavors that define
            LE Patty
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredItems.map((item, idx) => (
            <div
              key={idx}
              className="group bg-background/80 backdrop-blur border-2 border-primary rounded-2xl p-8 hover:bg-background/95 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl sm:text-3xl font-black text-primary tracking-tight mb-2">
                    {item.name}
                  </h3>
                </div>
                <span className="ml-4 px-3 py-1 bg-accent text-background text-xs font-black tracking-widest rounded-full whitespace-nowrap">
                  {item.badge}
                </span>
              </div>

              <p className="text-foreground/75 text-base leading-relaxed mb-8">
                {item.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-accent tracking-tight">
                  {item.price}
                </span>
                <button className="px-6 py-2 bg-primary text-background font-black text-sm tracking-widest rounded-lg hover:opacity-80 transition-opacity uppercase">
                  Add Now
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-primary/30 flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
                <span className="ml-2 text-xs font-bold text-foreground/60">
                  (142 reviews)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
