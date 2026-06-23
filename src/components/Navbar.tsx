"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/Icon";
import { checkoutHref, marketingHighlights } from "@/content/marketing";

const links = [
  { href: "#features", label: "Возможности" },
  { href: "#how-it-works", label: "Как работает" },
  { href: "#pricing", label: "Тарифы" },
  { href: "#faq", label: "Вопросы" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/30 backdrop-blur-md border-b border-white/10 shadow-xl">
      <div className="flex justify-between items-center px-6 py-3 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center">
          <Image
            src="/logouzkoe.png"
            alt="Leady"
            width={128}
            height={40}
            className="h-12 sm:h-16 w-auto"
            priority
          />
        </Link>

        <div className="hidden md:flex items-center space-x-8 font-headline text-sm font-bold uppercase tracking-wider">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-text-secondary hover:text-text-primary transition-colors hover:bg-white/5 px-2 py-1 rounded-lg transition-all duration-300"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <a
            href={checkoutHref()}
            className="hidden md:block bg-primary text-white font-headline text-sm font-bold uppercase tracking-wider px-6 py-2.5 rounded-lg hover:scale-105 active:scale-95 transition-transform glow-button"
          >
            {marketingHighlights.heroPrimaryCta}
          </a>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={24} className="text-white" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-surface/95 backdrop-blur-xl"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-text-secondary hover:text-white transition-colors text-sm font-headline uppercase tracking-wider"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={checkoutHref()}
                className="bg-primary text-white text-center px-5 py-2.5 rounded-lg text-sm font-headline font-bold uppercase tracking-wider"
              >
                {marketingHighlights.heroPrimaryCta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
