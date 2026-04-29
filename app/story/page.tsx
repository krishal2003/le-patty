import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ChefHat, Users, Zap } from "lucide-react";
import { CTASection } from "@/components/cta-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story - LE Patty",
  description: "Explore our signature burgers and more",
};

export default function StoryClient() {
  return (
    <main className="relative min-h-screen bg-secondary overflow-hidden">
      {/* 🌍 FULL PAGE MAP BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="w-full h-full bg-center bg-no-repeat bg-cover opacity-[0.05] blur-[1px]"
          style={{
            backgroundImage:
              "url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')",
          }}
        />
      </div>

      {/* 🌑 FADE OUT NEAR FOOTER */}
      <div className="fixed bottom-0 left-0 w-full h-40 bg-gradient-to-t from-secondary to-transparent z-0 pointer-events-none" />

      {/* ACTUAL CONTENT */}
      <div className="relative z-10">
        <Navbar />

        {/* HERO */}
        <section className="py-20 text-center bg-background/90 backdrop-blur-sm">
          <h1 className="text-6xl sm:text-8xl font-black text-primary mb-6">
            NO BORDERS
          </h1>
          <p className="text-lg text-foreground/70">
            Different places. Different flavors. One obsession.
          </p>
        </section>

        {/* STORY */}
        <section className="py-24 px-4 border-t-4 border-primary">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-black text-primary mb-8">
              WHERE FLAVORS COLLIDE
            </h2>

            <p className="mb-6 text-foreground/75">
              From <span className="font-bold">Nepal </span> to{" "}
              <span className="font-bold">Peru </span>,{" "}
              <span className="font-bold">India </span> to{" "}
              <span className="font-bold">Texas </span>,{" "}
              <span className="font-bold">Singapore </span> to{" "}
              <span className="font-bold">New York </span>—this crew didn’t just
              land here.
            </p>
            <p className="mb-6 text-foreground/75">
              It’s not fusion. It’s collision.
            </p>
            <p className="text-foreground/75">
              Real ingredients. Real flavor. No safe plays.
            </p>
          </div>
        </section>

        {/* VALUES */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
            {[
              {
                icon: ChefHat,
                title: "BOLD BY DESIGN",
                desc: "Layered flavors, real ingredients, zero compromise.",
              },
              {
                icon: Users,
                title: "GLOBAL CREW",
                desc: "Built from everywhere we’ve been.",
              },
              {
                icon: Zap,
                title: "NO RULES ENERGY",
                desc: "Food that refuses to play it safe.",
              },
            ].map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="text-center">
                  <Icon className="w-10 h-10 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-black mb-2">{v.title}</h3>
                  <p className="text-foreground/70">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <CTASection />

        <Footer />
      </div>
    </main>
  );
}
