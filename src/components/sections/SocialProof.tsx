// components/sections/SocialProof.tsx
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Users, Star, TrendingUp, MapPin, Globe, Heart } from 'lucide-react'
import { useMovement } from '@/context/MovementContext'

export default function SocialProof() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const { contributors, totalRaised } = useMovement()

  const testimonials = [
    {
      name: 'Daniel Gwom',
      location: 'Lagos',
      state: 'Lagos',
      quote: 'I\'m from Bokkos but based in Lagos. This movement proves that distance doesn\'t matter when you believe in a cause. Proud to be one of the 20,000.',
    },
    {
      name: 'Sarah Yakubu',
      location: 'Abuja',
      state: 'FCT',
      quote: 'Finally, a movement that puts youth at the center. No godfathers, just Nigerians coming together. This is the blueprint we need everywhere.',
    },
    {
      name: 'Mark Dalyop',
      location: 'Port Harcourt',
      state: 'Rivers',
      quote: 'If we can fund and win in Bokkos, we can do this in every constituency. I\'m donating not just for today, but for the future of Nigeria.',
    },
    {
      name: 'Grace Auta',
      location: 'Kano',
      state: 'Kano',
      quote: 'The 20,000 Movement shows what\'s possible when we stop waiting for change and start funding it ourselves.',
    },
    {
      name: 'Peter Choji',
      location: 'Jos',
      state: 'Plateau',
      quote: 'This is home for me. Seeing young people across Nigeria rally behind Bokkos gives me hope for our nation.',
    },
    {
      name: 'Esther Dauda',
      location: 'Uyo',
      state: 'Akwa Ibom',
      quote: 'I\'ve never donated to a political cause before. But this isn\'t politics—it\'s a movement. I\'m all in.',
    },
  ]

  // Calculate approximate states represented (for demo)
  const statesRepresented = 24

  return (
    <section className="section-spacing bg-white" ref={ref}>
      <div className="container-padding mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-full mb-6">
            <Heart className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-600">From Nigerians, For Nigeria</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-primary-600">{contributors.toLocaleString()}+ Nigerians</span>
            <br />Have Joined the Movement
          </h2>
          <p className="text-xl text-gray-600">
            From Lagos to Maiduguri, Calabar to Sokoto — Nigerians are proving that together, 
            we can fund the leadership we deserve.
          </p>
        </motion.div>

        {/* Stats Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          <div className="bg-primary-50 p-6 rounded-xl text-center">
            <Users className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">{contributors.toLocaleString()}+</div>
            <div className="text-sm text-gray-600">Movement Members</div>
          </div>
          <div className="bg-green-50 p-6 rounded-xl text-center">
            <Globe className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">{statesRepresented}+</div>
            <div className="text-sm text-gray-600">States Represented</div>
          </div>
          <div className="bg-yellow-50 p-6 rounded-xl text-center">
            <TrendingUp className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">₦{(totalRaised / 1000000).toFixed(1)}M</div>
            <div className="text-sm text-gray-600">Raised So Far</div>
          </div>
          <div className="bg-purple-50 p-6 rounded-xl text-center">
            <MapPin className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-gray-900">20</div>
            <div className="text-sm text-gray-600">Wards in Bokkos</div>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Voices from Across Nigeria
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-1 text-yellow-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {testimonial.location}, {testimonial.state}
                    </p>
                  </div>
                  <div className="bg-primary-100 text-primary-600 text-xs px-2 py-1 rounded-full">
                    Supporter
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* National Movement Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-2xl p-8 text-center"
        >
          <Globe className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
          <h3 className="text-2xl font-bold mb-3">Your State. Your Voice. Our Movement.</h3>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            We already have supporters in {statesRepresented} states. Be the voice from your state 
            and help us reach all 36 states before election day.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Lagos', 'Abuja', 'Kano', 'Rivers', 'Plateau', 'Kaduna'].map((state) => (
              <span key={state} className="bg-white/20 px-4 py-2 rounded-full text-sm">
                {state}
              </span>
            ))}
            <span className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
              +{statesRepresented - 6} more
            </span>
          </div>
        </motion.div>

        {/* Progress Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          Join {contributors.toLocaleString()} Nigerians who believe in youth-funded leadership
        </motion.p>
      </div>
    </section>
  )
}