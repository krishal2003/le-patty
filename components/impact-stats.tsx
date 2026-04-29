'use client';

import { TrendingUp } from 'lucide-react';

const stats = [
  {
    number: '50K+',
    label: 'HAPPY CUSTOMERS',
    icon: '🎉'
  },
  {
    number: '1.2M',
    label: 'BURGERS SERVED',
    icon: '🍔'
  },
  {
    number: '4.9★',
    label: 'AVERAGE RATING',
    icon: '⭐'
  },
  {
    number: '24/7',
    label: 'FLAVOR DELIVERY',
    icon: '🔥'
  }
];

export function ImpactStats() {
  return (
    <section className="w-full py-20 px-4 bg-secondary border-y-4 border-primary">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className="text-center group"
            >
              <div className="text-5xl sm:text-6xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <p className="text-4xl sm:text-5xl font-black text-primary tracking-tight mb-2" style={{ letterSpacing: '-0.02em' }}>
                {stat.number}
              </p>
              <p className="text-xs sm:text-sm font-black text-foreground/70 tracking-widest uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
