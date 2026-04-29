import { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MenuContent } from "@/components/menu-content";

export const metadata: Metadata = {
  title: "Menu - LE Patty",
  description: "Explore our signature burgers and more",
};

export default function MenuPage() {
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
            THE MENU
          </h1>
          <p className="text-lg sm:text-2xl text-foreground/75 max-w-2xl mx-auto leading-relaxed font-medium">
            Bold flavors. Carefully crafted. Ready to blow your mind.
          </p>
        </div>
      </section>

      <MenuContent />

      {/* Allergen Info */}
      <section className="w-full py-12 px-4 bg-background">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm text-foreground/60 font-bold tracking-wide">
            Always inform staff of allergies. Prices may vary by location. Items
            subject to availability.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl sm:text-6xl font-black text-background mb-6 tracking-tighter">
            READY TO ORDER?
          </h2>
          <a href="/find-us">
            <button className="px-10 py-4 bg-background text-primary font-black text-lg tracking-widest rounded-xl hover:opacity-90 transition-opacity uppercase">
              FIND YOUR NEAREST LOCATION
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
