"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const navLinks = [
  {
    title: "Home",
    href: "#",
  },
  {
    title: "About",
    href: "#about",
  },
  {
    title: "Projects",
    href: "#projects",
  },
  {
    title: "Services",
    href: "#services",
  },
  {
    title: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handle = () => setScroll(window.scrollY > 30);

    window.addEventListener("scroll", handle);

    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          scroll
            ? "backdrop-blur-xl bg-black/60 border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-8">

          <Link
            href="/"
            className="text-2xl font-bold tracking-[0.25em]"
          >
            BATNKITTY
          </Link>

          <nav className="hidden items-center gap-12 md:flex">

            {navLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative text-sm uppercase tracking-[0.3em]"
              >
                {item.title}

                <span className="absolute -bottom-2 left-0 h-[1px] w-0 bg-white transition-all duration-500 group-hover:w-full" />

              </Link>
            ))}

          </nav>

          <button
            onClick={() => setOpen(true)}
            className="md:hidden"
          >
            <Menu />
          </button>

        </div>
      </motion.header>

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{
              x: "100%",
            }}
            animate={{
              x: 0,
            }}
            exit={{
              x: "100%",
            }}
            transition={{
              duration: .5,
            }}
            className="fixed right-0 top-0 z-[100] flex h-screen w-80 flex-col bg-neutral-950 p-10"
          >

            <button
              onClick={() => setOpen(false)}
              className="self-end"
            >
              <X />
            </button>

            <div className="mt-20 flex flex-col gap-10">

              {navLinks.map((item) => (

                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-3xl font-semibold"
                >
                  {item.title}
                </Link>

              ))}

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </>
  );
}