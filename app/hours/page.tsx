import { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Clock, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Hours & Info - LE Patty",
  description: "Opening hours and important information",
};

const locations = [
  {
    name: "DOWNTOWN LOCATION",
    address: "123 Main Street",
    city: "Burger City, BC 12345",
    phone: "+1 (234) 567-890",
    email: "downtown@lePatty.com",
    hours: [
      { day: "Monday - Thursday", hours: "11:00 AM - 10:00 PM" },
      { day: "Friday - Saturday", hours: "11:00 AM - 12:00 AM" },
      { day: "Sunday", hours: "12:00 PM - 9:00 PM" },
    ],
    features: ["Dine-in", "Takeout", "Delivery", "Catering"],
  },
  {
    name: "UPTOWN LOCATION",
    address: "456 Park Avenue",
    city: "Burger City, BC 54321",
    phone: "+1 (234) 567-891",
    email: "uptown@lePatty.com",
    hours: [
      { day: "Monday - Thursday", hours: "12:00 PM - 11:00 PM" },
      { day: "Friday - Saturday", hours: "12:00 PM - 1:00 AM" },
      { day: "Sunday", hours: "12:00 PM - 10:00 PM" },
    ],
    features: ["Dine-in", "Takeout", "Delivery", "Private Events"],
  },
];

const specialEvents = [
  {
    date: "Every Monday",
    event: "Patty MONDAY",
    description: "Buy one burger, get Patty fries FREE",
  },
  {
    date: "Every Wednesday",
    event: "WING WEDNESDAY",
    description: "20% off all appetizers from 4-6 PM",
  },
  {
    date: "Friday Nights",
    event: "NIGHT ENERGY",
    description: "Special late-night menu and craft drinks",
  },
  {
    date: "Weekends",
    event: "BRUNCH VIBES",
    description: "Breakfast burgers and signature brunches 10 AM - 2 PM",
  },
];

export default function HoursPage() {
  return (
    <main className="min-h-screen bg-secondary">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full py-20 px-4 bg-background text-center">
        <div className="max-w-4xl mx-auto">
          <h1
            className="text-6xl sm:text-8xl font-black text-primary mb-6 tracking-tighter"
            style={{ letterSpacing: "-0.03em" }}
          >
            OPENING HOURS
          </h1>
          <p className="text-lg sm:text-2xl text-foreground/75 max-w-2xl mx-auto leading-relaxed font-medium">
            Always ready to serve amazing burgers
          </p>
        </div>
      </section>

      {/* Locations */}
      <section className="w-full py-24 px-4 bg-secondary border-t-4 border-primary">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-6xl font-black text-primary mb-16 tracking-tighter"
            style={{ letterSpacing: "-0.03em" }}
          >
            OUR LOCATIONS
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {locations.map((location, idx) => (
              <div
                key={idx}
                className="bg-background rounded-2xl border-2 border-primary p-8 sm:p-10 hover:shadow-2xl transition-shadow duration-300"
              >
                {/* Location Header */}
                <h3 className="text-3xl font-black text-primary mb-6 tracking-tight">
                  {location.name}
                </h3>

                {/* Address */}
                <div className="mb-8">
                  <p className="text-foreground font-bold text-lg mb-1">
                    {location.address}
                  </p>
                  <p className="text-foreground/70 font-medium">
                    {location.city}
                  </p>
                </div>

                {/* Contact */}
                <div className="mb-8 space-y-3">
                  <a
                    href={`tel:${location.phone}`}
                    className="block text-primary font-black hover:opacity-70 transition text-lg"
                  >
                    {location.phone}
                  </a>
                  <a
                    href={`mailto:${location.email}`}
                    className="block text-primary font-black hover:opacity-70 transition"
                  >
                    {location.email}
                  </a>
                </div>

                {/* Hours */}
                <div className="mb-8 p-6 bg-secondary rounded-lg border border-primary/30">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="text-accent" size={20} />
                    <h4 className="text-lg font-black text-primary">HOURS</h4>
                  </div>
                  <div className="space-y-3">
                    {location.hours.map((h, i) => (
                      <div key={i} className="flex justify-between">
                        <span className="font-bold text-foreground">
                          {h.day}
                        </span>
                        <span className="text-primary font-black">
                          {h.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-sm font-black text-primary uppercase tracking-widest mb-3">
                    AVAILABLE SERVICES
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {location.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-primary text-background font-bold text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Get Directions */}
                <a href="/find-us">
                  <button className="w-full mt-8 py-3 bg-accent text-background font-black text-base tracking-widest rounded-lg hover:opacity-90 transition uppercase">
                    GET DIRECTIONS
                  </button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Events */}
      <section className="w-full py-24 px-4 bg-background border-t-4 border-primary">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-6xl font-black text-primary mb-16 tracking-tighter"
            style={{ letterSpacing: "-0.03em" }}
          >
            SPECIAL EVENTS & PROMOTIONS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specialEvents.map((event, idx) => (
              <div
                key={idx}
                className="bg-secondary border-2 border-primary rounded-xl p-8 hover:bg-secondary/80 transition-colors"
              >
                <p className="text-accent font-black text-sm tracking-widest uppercase mb-2">
                  {event.date}
                </p>
                <h3 className="text-2xl font-black text-primary mb-4 tracking-tight">
                  {event.event}
                </h3>
                <p className="text-foreground/75 leading-relaxed">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Info */}
      <section className="w-full py-16 px-4 bg-secondary">
        <div className="max-w-4xl mx-auto bg-accent/20 border-2 border-accent rounded-xl p-8 flex gap-4">
          <AlertCircle className="text-accent flex-shrink-0 w-6 h-6 mt-1" />
          <div>
            <h3 className="text-xl font-black text-primary mb-3">
              IMPORTANT INFORMATION
            </h3>
            <ul className="space-y-2 text-foreground/80 text-base leading-relaxed">
              <li>• Large orders may require advance notice</li>
              <li>• Catering available for groups of 10+</li>
              <li>• Private event space available upon request</li>
              <li>• We accept cash, card, and digital payments</li>
              <li>• Outdoor seating available (weather dependent)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl sm:text-6xl font-black text-background mb-6 tracking-tighter">
            HAVE A QUESTION?
          </h2>
          <p className="text-lg text-background/80 mb-10 font-medium">
            Reach out to us anytime. We love hearing from our customers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:hello@lePatty.com">
              <button className="px-10 py-4 bg-background text-primary font-black text-lg tracking-widest rounded-xl hover:opacity-90 transition-opacity uppercase">
                EMAIL US
              </button>
            </a>
            <a href="tel:+1234567890">
              <button className="px-10 py-4 border-3 border-background text-background font-black text-lg tracking-widest rounded-xl hover:bg-background/10 transition uppercase">
                CALL US
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
