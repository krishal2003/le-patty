"use client";

import { Quote } from "lucide-react";

const testimonials = [
  {
    text: "LE Patty changed my life. The flavors are insane, the vibe is incredible. I bring all my friends here.",
    author: "Marcus T.",
    role: "Food Blogger",
    rating: 5,
  },
  {
    text: "Best burger experience I've had. Every detail is perfect - from the ingredients to the atmosphere.",
    author: "Sarah Chen",
    role: "Local Food Critic",
    rating: 5,
  },
  {
    text: "The Midnight Patty is my obsession. I literally come here 3 times a week. Worth every penny.",
    author: "James Rodriguez",
    role: "Regular Customer",
    rating: 5,
  },
  {
    text: "Finally, a burger place that respects the craft. This is what burger culture should be.",
    author: "Alex Kim",
    role: "Culinary Student",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="w-full py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2
          className="text-6xl sm:text-7xl font-black text-primary mb-4 tracking-tighter text-center"
          style={{ letterSpacing: "-0.03em" }}
        >
          WHAT PEOPLE SAY
        </h2>
        <p className="text-center text-lg text-foreground/70 mb-16 max-w-2xl mx-auto">
          Join thousands of satisfied customers who have experienced the LE
          Patty difference
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="relative bg-secondary border-2 border-primary/30 rounded-xl p-8 hover:border-primary transition-all duration-300 hover:shadow-xl"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-accent/30" />

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-accent text-lg">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-foreground text-lg leading-relaxed mb-6 font-medium">
                "{testimonial.text}"
              </p>

              <div>
                <p className="font-black text-primary text-lg">
                  {testimonial.author}
                </p>
                <p className="text-foreground/60 text-sm font-semibold">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-10 py-4 bg-primary text-background font-black text-base tracking-widest rounded-lg hover:opacity-85 transition-opacity uppercase">
            Read More Reviews
          </button>
        </div>
      </div>
    </section>
  );
}
