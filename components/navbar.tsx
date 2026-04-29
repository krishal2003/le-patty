"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Instagram } from "lucide-react";
import { Sekuya } from "next/font/google";

const sekuya = Sekuya({
  subsets: ["latin"],
  weight: "400",
});

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className={`sticky top-0 z-50 w-full bg-secondary ${sekuya.className}`}
    >
      {" "}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-25">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo1-0cDqRRNOf9QTdTthr3RoxVS48nRvxe.png"
              alt="LE Patty"
              className="h-17 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            <Link
              href="/"
              className="text-primary font-black text-lg tracking-widest hover:opacity-70 transition uppercase"
            >
              HOME
            </Link>
            <Link
              href="/story"
              className="text-primary font-black text-lg tracking-widest hover:opacity-70 transition uppercase"
            >
              OUR STORY
            </Link>
            <Link
              href="/"
              className="text-primary font-black text-lg tracking-widest hover:opacity-70 transition uppercase"
            >
              MENU
            </Link>

            <Link
              href="/"
              className="text-primary font-black text-lg tracking-widest hover:opacity-70 transition uppercase"
            >
              ORDER{" "}
            </Link>
            {/* <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:opacity-70 transition"
            >
              <Instagram size={20} />
            </a> */}
          </div>

          {/* Order Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Link href="/">
              <button className="hidden md:block px-8 py-2 text-primary font-black text-lg tracking-widest border-b-2 border-primary hover:opacity-70 transition uppercase">
                LOCATION{" "}
              </button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-primary p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-primary">
            <Link
              href="/"
              className="block py-3 text-primary font-black text-xs tracking-widest hover:opacity-70 transition uppercase"
            >
              HOME
            </Link>
            <Link
              href="/story"
              className="block py-3 text-primary font-black text-xs tracking-widest hover:opacity-70 transition uppercase"
            >
              OUR STORY
            </Link>
            <Link
              href="/menu"
              className="block py-3 text-primary font-black text-xs tracking-widest hover:opacity-70 transition uppercase"
            >
              MENU
            </Link>
            <Link
              href="/hours"
              className="block py-3 text-primary font-black text-xs tracking-widest hover:opacity-70 transition uppercase"
            >
              HOURS
            </Link>
            <Link
              href="/find-us"
              className="block py-3 text-primary font-black text-xs tracking-widest hover:opacity-70 transition uppercase"
            >
              FIND US
            </Link>
            <Link href="/menu">
              <button className="w-full mt-3 px-6 py-3 text-white bg-primary font-black text-xs tracking-widest hover:opacity-90 transition rounded uppercase">
                ORDER NOW
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
