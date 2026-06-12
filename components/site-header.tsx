"use client";

import { motion } from "framer-motion";
import { ArrowDownToLine, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { navItems, siteConfig } from "@/lib/site-data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/70 bg-black/55 backdrop-blur-xl"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <nav className="section-shell flex h-16 items-center justify-between" aria-label="Primary navigation">
        <a href="#home" className="font-semibold tracking-tight text-zinc-50">
          {siteConfig.name}
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-zinc-50"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="secondary" size="sm">
            <a href="/resumefinal2.pdf" download="Harshit-Deora-Resume.pdf">
              <ArrowDownToLine className="h-4 w-4" />
              Resume
            </a>
          </Button>
        </div>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 text-zinc-200 md:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>
      {open ? (
        <div className="section-shell grid gap-2 border-t border-zinc-800 py-4 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 flex items-center gap-2">
            <Button asChild variant="secondary" size="sm">
              <a href="/resumefinal2.pdf" download="Harshit-Deora-Resume.pdf">
                <ArrowDownToLine className="h-4 w-4" />
                Resume
              </a>
            </Button>
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
