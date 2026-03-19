// components/sections/About.tsx
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Briefcase, Target, Users, Globe } from 'lucide-react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const storyPoints = [
    {
      icon: Briefcase,
      title: 'Tech Entrepreneur',
      description: 'Built systems that created jobs and empowered youth across Plateau State',
    },
    {
      icon: Target,
      title: 'Systems Thinker',
      description: 'Believes in sustainable infrastructure over temporary solutions',
    },
    {
      icon: Users,
      title: 'Movement Builder',
      description: 'Proving that Nigerian youths can fund and own their leadership',
    },
  ]

  return (
    <section id="about" className="section-spacing bg-white" ref={ref}>
      <div className="container-padding mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/yildum-about.jpg"
                alt="Yildum David Jonah"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Quote Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-6 rounded-2xl max-w-xs"
            >
              <p className="text-lg font-display">
                "Leadership is not about titles. It's about building systems that outlast us."
              </p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-full mb-6">
              <Globe className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-600">National Movement, Local Impact</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              From Building Tech to 
              <span className="text-primary-600"> Building Movements</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Yildum David Jonah represents a new generation of Nigerian leadership. A tech entrepreneur who built 
              systems that created real opportunities, he now brings that same system-building approach to governance.
            </p>

            {/* Story Points */}
            <div className="space-y-6 mb-8">
              {storyPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <point.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">{point.title}</h3>
                    <p className="text-gray-600">{point.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* National Vision Note */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-start gap-4">
                <div className="bg-primary-600 text-white p-2 rounded-lg">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">The Bigger Picture</h4>
                  <p className="text-gray-600">
                    The 20,000 Movement starts in Bokkos, but it's a blueprint for the nation. 
                    If we can fund and win here, we prove that Nigerian youths can take ownership 
                    of leadership anywhere.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}