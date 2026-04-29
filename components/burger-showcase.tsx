"use client";

import { useState, useEffect } from "react";
import { Flame, Zap } from "lucide-react";

export function BurgerShowcase() {
  const [heatLevel, setHeatLevel] = useState(0);
  const [activeIngredient, setActiveIngredient] = useState(0);

  useEffect(() => {
    const heatInterval = setInterval(() => {
      setHeatLevel((prev) => (prev < 100 ? prev + 2 : 100));
    }, 30);
    return () => clearInterval(heatInterval);
  }, []);

  const ingredients = [
    { name: "Prime Wagyu Beef", icon: "🍖", delay: 0 },
    { name: "Crispy Patty Chips", icon: "🥒", delay: 100 },
    { name: "Aged Cheddar", icon: "🧀", delay: 200 },
    { name: "Caramelized Onions", icon: "🧅", delay: 300 },
    { name: "Ghost Pepper Mayo", icon: "🔥", delay: 400 },
    { name: "Golden Bun", icon: "🥐", delay: 500 },
  ];

  return (
    <section className="w-full py-32 px-4 bg-gradient-to-b from-secondary via-background to-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-20">
          <span className="inline-block px-6 py-2 bg-primary/20 border-2 border-primary rounded-full mb-6">
            <span className="text-primary font-black text-sm tracking-widest uppercase">
              ⭐ FEATURED THIS MONTH ⭐
            </span>
          </span>
          <h2
            className="text-6xl sm:text-8xl font-black text-primary mb-4 tracking-tighter"
            style={{ letterSpacing: "-0.03em" }}
          >
            THE GOLD STANDARD
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Our most coveted burger. Hand-crafted daily. 5,000+ perfect reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Animated Burger Stack */}
          <div className="flex justify-center lg:justify-end items-center h-96 lg:h-full relative">
            {/* Burger layers with staggered animation */}
            <div className="relative w-64 h-80">
              {/* Bottom Bun */}
              <div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-56 h-12 bg-gradient-to-b from-accent to-accent/80 rounded-full shadow-2xl animate-bounce"
                style={{ animationDelay: "0s", animationDuration: "4s" }}
              />

              {/* Lettuce */}
              <div
                className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-56 h-8 bg-gradient-to-r from-green-600 to-green-500 rounded-full shadow-lg"
                style={
                  {
                    animation: "slideIn 0.8s ease-out forwards",
                    "--delay": "0.1s",
                  } as any
                }
              />

              {/* First Patty */}
              <div
                className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-52 h-6 bg-gradient-to-br from-amber-700 to-amber-900 rounded-full shadow-lg"
                style={
                  {
                    animation: "slideIn 0.8s ease-out forwards",
                    "--delay": "0.2s",
                  } as any
                }
              />

              {/* Cheese */}
              <div
                className="absolute bottom-26 left-1/2 transform -translate-x-1/2 w-52 h-4 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full shadow-md"
                style={
                  {
                    animation: "slideIn 0.8s ease-out forwards",
                    "--delay": "0.3s",
                  } as any
                }
              />

              {/* Pattys */}
              <div
                className="absolute bottom-32 left-1/2 transform -translate-x-1/2 w-52 h-3 bg-gradient-to-r from-green-700 to-green-600 rounded-full shadow-md"
                style={
                  {
                    animation: "slideIn 0.8s ease-out forwards",
                    "--delay": "0.4s",
                  } as any
                }
              />

              {/* Caramelized Onions */}
              <div
                className="absolute bottom-36 left-1/2 transform -translate-x-1/2 w-52 h-4 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full shadow-md"
                style={
                  {
                    animation: "slideIn 0.8s ease-out forwards",
                    "--delay": "0.5s",
                  } as any
                }
              />

              {/* Top Bun */}
              <div
                className="absolute bottom-40 left-1/2 transform -translate-x-1/2 w-56 h-14 bg-gradient-to-b from-accent/90 to-accent rounded-full shadow-2xl transform"
                style={
                  {
                    animation: "slideIn 0.8s ease-out forwards",
                    "--delay": "0.6s",
                  } as any
                }
              >
                <div className="absolute inset-0 flex items-center justify-center text-2xl">
                  <span>✨</span>
                </div>
              </div>

              {/* Floating sparkles */}
              <div
                className="absolute top-0 left-10 w-4 h-4 bg-primary rounded-full animate-pulse"
                style={{ animation: "float 3s ease-in-out infinite" }}
              />
              <div
                className="absolute top-10 right-5 w-3 h-3 bg-accent rounded-full animate-pulse"
                style={{ animation: "float 3s ease-in-out infinite 0.5s" }}
              />
              <div
                className="absolute bottom-20 right-8 w-4 h-4 bg-primary rounded-full animate-pulse"
                style={{ animation: "float 3s ease-in-out infinite 1s" }}
              />
            </div>

            <style>{`
              @keyframes slideIn {
                from {
                  opacity: 0;
                  transform: translateX(-50%) translateY(20px);
                }
                to {
                  opacity: 1;
                  transform: translateX(-50%) translateY(0);
                }
              }
              @keyframes float {
                0%, 100% {
                  transform: translateY(0px);
                  opacity: 0.5;
                }
                50% {
                  transform: translateY(-20px);
                  opacity: 1;
                }
              }
            `}</style>
          </div>

          {/* Right Side - Details */}
          <div className="space-y-8">
            {/* Description */}
            <div>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                Our magnum opus. Premium wagyu beef, hand-aged cheddar, crispy
                Patty chips, caramelized onions, and our legendary ghost pepper
                mayo. Each burger is a masterpiece of flavor engineering.
              </p>
              <div className="flex gap-8 mb-8">
                <div>
                  <p className="text-4xl font-black text-primary">$22.99</p>
                  <p className="text-sm text-foreground/60 font-bold tracking-widest">
                    PREMIUM PRICE
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-black text-accent">5.0★</p>
                  <p className="text-sm text-foreground/60 font-bold tracking-widest">
                    203 REVIEWS
                  </p>
                </div>
              </div>
            </div>

            {/* Ingredients Showcase */}
            <div>
              <h3 className="text-xl font-black text-primary mb-6 tracking-widest uppercase">
                PERFECT INGREDIENTS
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {ingredients.map((ing, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-background border-2 border-primary/30 rounded-lg hover:border-primary hover:bg-background/80 transition-all duration-300 cursor-pointer transform hover:scale-105"
                    onMouseEnter={() => setActiveIngredient(idx)}
                    style={
                      {
                        animation: `slideIn 0.6s ease-out forwards`,
                        "--delay": `${ing.delay}ms`,
                      } as any
                    }
                  >
                    <p className="text-3xl mb-2">{ing.icon}</p>
                    <p className="font-black text-primary text-sm tracking-wide">
                      {ing.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Heat Level */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black text-primary tracking-widest uppercase">
                  SPICE LEVEL
                </h3>
                <div className="flex items-center gap-2">
                  <Flame size={20} className="text-primary animate-bounce" />
                  <span className="text-2xl font-black text-primary">
                    {heatLevel}%
                  </span>
                </div>
              </div>
              <div className="w-full h-6 bg-background border-2 border-primary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary via-accent to-orange-600 transition-all duration-300"
                  style={{ width: `${heatLevel}%` }}
                />
              </div>
              <p className="text-xs text-foreground/60 font-bold mt-3">
                GHOST PEPPER INFUSED • EXTREME HEAT
              </p>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <button className="w-full py-4 px-8 bg-primary text-background font-black text-lg tracking-widest rounded-xl hover:opacity-90 transition-opacity uppercase group relative overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <Zap size={24} />
                  TRY THE GOLD STANDARD
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <p className="text-xs text-center text-foreground/60 font-bold mt-4 tracking-wide">
                LIMITED AVAILABILITY • ORDER NOW
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
