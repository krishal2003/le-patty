import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="location"
      className="w-full bg-secondary border-t-2 border-primary"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column - Logo & Links */}
          <div>
            <Link href="/">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo1-0cDqRRNOf9QTdTthr3RoxVS48nRvxe.png"
                alt="LE Patty"
                className="h-12 w-auto mb-6 cursor-pointer hover:opacity-80 transition"
              />
            </Link>
            <div className="space-y-3 mb-8">
              <Link
                href="/"
                className="block text-primary font-bold text-sm hover:opacity-70 transition"
              >
                HOME
              </Link>
              <Link
                href="/story"
                className="block text-primary font-bold text-sm hover:opacity-70 transition"
              >
                OUR STORY
              </Link>
              <Link
                href="/menu"
                className="block text-primary font-bold text-sm hover:opacity-70 transition"
              >
                MENU
              </Link>
              <Link
                href="/hours"
                className="block text-primary font-bold text-sm hover:opacity-70 transition"
              >
                HOURS
              </Link>
              <Link
                href="/find-us"
                className="block text-primary font-bold text-sm hover:opacity-70 transition"
              >
                FIND US
              </Link>
            </div>
            <p className="text-gray-200 text-xs">
              © 2026 LE Patty. <br /> All rights reserved.
            </p>
          </div>

          {/* Center Column - Find Us */}
          <div id="hours">
            <h3 className="text-primary font-black text-sm mb-8 tracking-widest uppercase">
              Find Us
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div>
                  <p className="font-black text-primary tracking-wide mb-1">
                    OUR LOCATION
                  </p>
                  <p className="text-gray-200 text-sm leading-relaxed">
                    123 Main Street
                    <br />
                    Burger City, BC 12345
                  </p>
                </div>
              </div>
              <div>
                <p className="font-black text-primary tracking-wide mb-3">
                  OPENING HOURS
                </p>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Mon - Thu: 11am - 10pm
                  <br />
                  Fri - Sat: 11am - 11pm
                  <br />
                  Sun: 12pm - 9pm
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Contact */}
          <div>
            <h3 className="text-primary font-black text-sm mb-8 tracking-widest uppercase">
              Contact Us
            </h3>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-center gap-4">
                <Phone
                  size={16}
                  className="text-gray-200 flex-shrink-0 text-sm"
                />
                <a
                  href="tel:+1234567890"
                  className="text-gray-200 hover:opacity-70 transition text-sm"
                >
                  +1 (234) 567-890
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <Mail size={16} className="text-gray-200 flex-shrink-0" />
                <a
                  href="mailto:hello@lePatty.com"
                  className="text-gray-200 hover:opacity-70 transition  tracking-wide text-sm"
                >
                  hello@lePatty.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <a
          href="https://www.instagram.com/advera.inc/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="border-t border-primary mt-12 pt-8">
            <p className="text-center text-primary text-xs font-bold tracking-widest">
              Made by advera.inc
            </p>
          </div>
        </a>
      </div>
    </footer>
  );
}
