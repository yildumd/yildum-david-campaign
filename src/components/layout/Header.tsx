// components/layout/Header.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Globe, Users } from 'lucide-react'
import Button from '@/components/ui/Button'

const navItems = [
  { name: 'The Movement', href: '#movement' },
  { name: 'Vision', href: '#vision' },
  { name: 'About', href: '#about' },
  { name: 'Donate', href: '#donate' },
  { name: 'Volunteer', href: '#volunteer' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container-padding mx-auto max-w-7xl">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold">
                <span className="text-movement-green">20K</span>
                <span className={scrolled ? 'text-gray-900' : 'text-white'}> Movement</span>
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                scrolled ? 'bg-primary-100 text-primary-600' : 'bg-white/20 text-white'
              }`}>
                National
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  scrolled ? 'text-gray-700 hover:text-primary-600' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* National Stats Badge */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
              scrolled ? 'bg-primary-50' : 'bg-white/10'
            }`}>
              <Globe className={`w-4 h-4 ${scrolled ? 'text-primary-600' : 'text-white'}`} />
              <span className={`text-xs font-medium ${scrolled ? 'text-primary-600' : 'text-white'}`}>
                24+ States
              </span>
            </div>

            <Button 
              href="#donate" 
              variant="primary" 
              size="sm"
              className="bg-movement-green hover:bg-movement-green/90"
            >
              Join 20,000
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden relative z-10 p-2 ${
              scrolled ? 'text-gray-900' : 'text-white'
            }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-20 left-0 right-0 bg-white shadow-xl"
            >
              <div className="flex flex-col p-6 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium text-gray-700 hover:text-primary-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile National Stats */}
                <div className="flex items-center gap-2 py-2 border-t border-gray-100">
                  <Users className="w-4 h-4 text-primary-600" />
                  <span className="text-sm text-gray-600">847 Nigerians have joined</span>
                </div>
                <div className="flex items-center gap-2 pb-2">
                  <Globe className="w-4 h-4 text-primary-600" />
                  <span className="text-sm text-gray-600">Supporters in 24+ states</span>
                </div>

                <Button 
                  href="#donate" 
                  variant="primary" 
                  fullWidth
                  className="bg-movement-green hover:bg-movement-green/90"
                >
                  Join the 20,000
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}