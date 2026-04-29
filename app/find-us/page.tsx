import { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  MapPin,
  Phone,
  Mail,
  Navigation2,
  DollarSign,
  ParkingCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Find Us - LE Patty",
  description: "Visit LE Patty at our locations",
};

const locations = [
  {
    id: 1,
    name: "DOWNTOWN LOCATION",
    address: "123 Main Street",
    city: "Burger City, BC 12345",
    phone: "+1 (234) 567-890",
    email: "downtown@lePatty.com",
    mapUrl: "https://maps.google.com/?q=123+Main+Street",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
    details: [
      { icon: ParkingCircle, text: "Free Parking Available" },
      { icon: DollarSign, text: "Wallet Friendly Prices" },
      { icon: Navigation2, text: "Easy Access & Wheelchair Friendly" },
    ],
  },
  {
    id: 2,
    name: "UPTOWN LOCATION",
    address: "456 Park Avenue",
    city: "Burger City, BC 54321",
    phone: "+1 (234) 567-891",
    email: "uptown@lePatty.com",
    mapUrl: "https://maps.google.com/?q=456+Park+Avenue",
    image:
      "https://images.unsplash.com/photo-1585238341710-4913d3f76aea?w=800&h=600&fit=crop",
    details: [
      { icon: ParkingCircle, text: "Premium Parking Garage" },
      { icon: DollarSign, text: "Exclusive VIP Area" },
      { icon: Navigation2, text: "Public Transit Nearby" },
    ],
  },
];

export default function FindUsPage() {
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
            FIND US
          </h1>
          <p className="text-lg sm:text-2xl text-foreground/75 max-w-2xl mx-auto leading-relaxed font-medium">
            We're ready to serve you. Come find your favorite LE Patty location.
          </p>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="w-full py-24 px-4 bg-secondary border-t-4 border-primary">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {locations.map((location, idx) => (
              <div
                key={location.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                {/* Image */}
                <div
                  className={`relative h-96 rounded-2xl overflow-hidden border-4 border-primary group ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
                    <div>
                      <p className="text-accent font-black text-sm tracking-widest uppercase mb-2">
                        Location {location.id}
                      </p>
                      <h2 className="text-3xl sm:text-4xl font-black text-primary tracking-tight">
                        {location.name}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                  {/* Address */}
                  <div className="mb-8">
                    <div className="flex gap-4 items-start mb-6">
                      <MapPin className="text-primary flex-shrink-0 mt-1 w-6 h-6" />
                      <div>
                        <p className="text-2xl font-black text-primary mb-2">
                          ADDRESS
                        </p>
                        <p className="text-lg text-foreground font-bold mb-1">
                          {location.address}
                        </p>
                        <p className="text-foreground/70 font-medium">
                          {location.city}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="mb-8 space-y-4">
                    <a
                      href={`tel:${location.phone}`}
                      className="flex gap-4 items-center group hover:opacity-70 transition"
                    >
                      <Phone className="text-primary flex-shrink-0 w-6 h-6" />
                      <span className="text-lg font-black text-primary">
                        {location.phone}
                      </span>
                    </a>
                    <a
                      href={`mailto:${location.email}`}
                      className="flex gap-4 items-center group hover:opacity-70 transition"
                    >
                      <Mail className="text-primary flex-shrink-0 w-6 h-6" />
                      <span className="text-lg font-black text-primary">
                        {location.email}
                      </span>
                    </a>
                  </div>

                  {/* Details */}
                  <div className="mb-8 space-y-3">
                    <p className="text-sm font-black text-primary/70 tracking-widest uppercase mb-4">
                      WHAT TO EXPECT
                    </p>
                    {location.details.map((detail, i) => {
                      const Icon = detail.icon;
                      return (
                        <div key={i} className="flex gap-3 items-center">
                          <Icon className="text-accent flex-shrink-0 w-5 h-5" />
                          <span className="text-foreground font-bold">
                            {detail.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="w-full px-8 py-4 bg-primary text-background font-black text-base tracking-widest rounded-xl hover:opacity-90 transition-opacity uppercase flex items-center justify-center gap-2">
                        <Navigation2 size={20} />
                        GET DIRECTIONS
                      </button>
                    </a>
                    <a href="/hours">
                      <button className="w-full px-8 py-4 border-2 border-primary text-primary font-black text-base tracking-widest rounded-xl hover:bg-primary/10 transition uppercase">
                        VIEW HOURS
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery & Services */}
      <section className="w-full py-24 px-4 bg-background border-t-4 border-primary">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-6xl font-black text-primary mb-16 tracking-tighter text-center"
            style={{ letterSpacing: "-0.03em" }}
          >
            HOW TO ENJOY LE Patty
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "DINE IN",
                description:
                  "Experience the full LE Patty vibe. Sit down, enjoy the atmosphere, meet fellow food lovers.",
                icon: "🍽️",
              },
              {
                title: "TAKEOUT",
                description:
                  "Grab and go. Perfect burgers ready for you. No compromise on quality or taste.",
                icon: "🛍️",
              },
              {
                title: "DELIVERY",
                description:
                  "We bring LE Patty to your door. Hot, fresh, and delicious. Always on time.",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-secondary border-2 border-primary rounded-xl p-8 text-center hover:shadow-xl transition-shadow"
              >
                {service.icon && (
                  <div className="text-5xl mb-4">{service.icon}</div>
                )}
                <h3 className="text-2xl font-black text-primary mb-4 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl sm:text-6xl font-black text-background mb-6 tracking-tighter">
            WHAT ARE YOU WAITING FOR?
          </h2>
          <p className="text-lg text-background/80 mb-10 font-medium max-w-2xl mx-auto">
            The perfect burger is waiting for you. Come make it happen.
          </p>
          <a href="/menu">
            <button className="px-10 py-4 bg-background text-primary font-black text-lg tracking-widest rounded-xl hover:opacity-90 transition-opacity uppercase">
              EXPLORE MENU
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
