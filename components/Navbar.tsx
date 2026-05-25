'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }

  }, [])

  return (
    <>
      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
          ? 'bg-white/85 backdrop-blur-2xl border-b border-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] py-4'
          : 'bg-transparent py-6'
          }`}
      >

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8">

          {/* LOGO */}
          <Link href="/">
            <h1 className={`text-3xl md:text-4xl font-black transition-all duration-300 ${scrolled
              ? 'gradient-text'
              : 'text-white'
              }`}>
              WoodCraft
            </h1>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-10">

            {navLinks.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className={`relative font-medium text-lg transition-all group ${scrolled
                  ? 'text-[#111] hover:text-orange-500'
                  : 'text-white hover:text-orange-300'
                  }`}
              >

                {item.name}

                <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-orange-500 transition-all duration-300 group-hover:w-full" />

              </Link>
            ))}

          </div>

          {/* DESKTOP BUTTON */}
          <div className="hidden lg:block">

            <button className={`px-7 py-3 rounded-full font-semibold transition-all duration-300 ${scrolled
              ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-[0_10px_30px_rgba(249,115,22,0.35)]'
              : 'bg-white text-[#111] hover:bg-orange-500 hover:text-white'
              }`}>
              Get Quote
            </button>

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden transition-all ${scrolled
              ? 'text-[#111]'
              : 'text-white'
              }`}
          >

            {menuOpen ? (
              <X size={32} />
            ) : (
              <Menu size={32} />
            )}

          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>

        {menuOpen && (

          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[55] lg:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* MENU PANEL */}
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.4 }}
              className="fixed top-0 right-0 w-[85%] sm:w-[60%] h-screen bg-white z-[60] shadow-2xl p-8 lg:hidden"
            >

              {/* CLOSE */}
              <div className="flex justify-end">

                <button onClick={() => setMenuOpen(false)}>
                  <X size={34} className="text-[#111]" />
                </button>

              </div>

              {/* LINKS */}
              <div className="flex flex-col gap-8 mt-20">

                {navLinks.map((item, i) => (
                  <Link
                    key={i}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-2xl font-semibold text-[#111] hover:text-orange-500 transition"
                  >
                    {item.name}
                  </Link>
                ))}

                {/* MOBILE BUTTON */}
                <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg">
                  Get Quote
                </button>

              </div>
            </motion.div>
          </>
        )}

      </AnimatePresence>
    </>
  )
}