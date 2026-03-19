// components/sections/Hero.tsx
'use client'

import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import { ArrowRight, Users, Target, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/hero-portrait.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-movement-dark/95 via-movement-dark/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-padding mx-auto max-w-7xl py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {/* Movement Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-movement-green/20 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-movement-green/30"
          >
            <Users className="w-4 h-4 text-movement-green" />
            <span className="text-sm font-medium text-movement-green">The 20,000 Movement</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight"
          >
            20,000 Nigerians.
            <br />
            <span className="text-movement-green">One Movement.</span>
            <br />
            A New Nigeria.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl sm:text-2xl text-gray-300 mt-8 max-w-2xl"
          >
            We are proving that Nigerian youths can fund leadership, build systems, and create change — starting from Bokkos, spreading across the nation.
          </motion.p>

          {/* Location Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex items-center gap-2 mt-4 text-gray-400"
          >
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Piloting in Bokkos • Scaling nationwide</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mt-12"
          >
            <Button 
              href="#donate" 
              variant="primary" 
              size="lg"
              className="bg-movement-green hover:bg-movement-green/90 text-lg group"
            >
              Donate ₦2,000
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              href="#volunteer" 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white/10 text-lg"
            >
              Join the Movement
            </Button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-8 mt-16"
          >
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-movement-green" />
              <div>
                <div className="text-2xl font-bold text-white">₦1.2M</div>
                <div className="text-sm text-gray-400">Raised of ₦40M</div>
              </div>
            </div>
            <div className="w-px h-10 bg-gray-700" />
            <div>
              <div className="text-2xl font-bold text-white">847</div>
              <div className="text-sm text-gray-400">Movement Members</div>
            </div>
            <div className="w-px h-10 bg-gray-700" />
            <div>
              <div className="text-2xl font-bold text-white">36</div>
              <div className="text-sm text-gray-400">States Represented</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-white rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}