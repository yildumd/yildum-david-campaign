// components/sections/Wards.tsx
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Users, Award, Globe, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'

const wardGroups = [
  {
    region: 'Central',
    wards: ['Bokkos Central', 'Mbar', 'Kamwai', 'Mushu'],
  },
  {
    region: 'North',
    wards: ['Mushere North', 'Mushere West', 'Mushere Central', 'Richa', 'Mangor'],
  },
  {
    region: 'South',
    wards: ['Kwatas', 'Tangur', 'Butura', 'Daffo', 'Shat'],
  },
  {
    region: 'East',
    wards: ['Tabor', 'Hurum', 'Maiyanga', 'Bwall', 'Chitumu', 'Mabel'],
  },
]

export default function Wards() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section className="section-spacing bg-primary-600 text-white" ref={ref}>
      <div className="container-padding mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
            <Globe className="w-4 h-4" />
            <span className="text-sm font-medium">Local Impact • National Vision</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
            Starting Here, 
            <span className="text-yellow-300"> Scaling Everywhere</span>
          </h2>
          <p className="text-xl text-primary-100">
            We're building the blueprint in all 20 wards of Bokkos. When we win here, 
            this model becomes proof that Nigerian youths can fund and win anywhere.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-yellow-300" />
            </div>
            <div className="text-4xl font-bold mb-2">20</div>
            <div className="text-primary-200">Wards in Bokkos</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-yellow-300" />
            </div>
            <div className="text-4xl font-bold mb-2">200K+</div>
            <div className="text-primary-200">Constituents</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-yellow-300" />
            </div>
            <div className="text-4xl font-bold mb-2">1</div>
            <div className="text-primary-200">Blueprint Constituency</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-yellow-300" />
            </div>
            <div className="text-4xl font-bold mb-2">36</div>
            <div className="text-primary-200">States to Scale</div>
          </motion.div>
        </div>

        {/* Wards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-center mb-8">The 20 Wards of Bokkos Constituency</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {wardGroups.map((group, groupIndex) => (
              <motion.div
                key={group.region}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + groupIndex * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <h3 className="text-xl font-bold mb-4 text-yellow-300">{group.region} Region</h3>
                <ul className="space-y-2">
                  {group.wards.map(ward => (
                    <li key={ward} className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-yellow-300" />
                      <span>{ward}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* National Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center bg-white/10 rounded-2xl p-8 backdrop-blur-sm border border-white/20"
        >
          <h3 className="text-2xl font-bold mb-4">This is Just the Beginning</h3>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            What we build in these 20 wards will become the template for youth-funded leadership 
            across Nigeria. Every donation, every volunteer hour, every voice matters.
          </p>
          <Button 
            href="#donate" 
            variant="primary" 
            size="lg"
            className="bg-yellow-400 text-gray-900 hover:bg-yellow-300"
          >
            Fund the Blueprint
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}