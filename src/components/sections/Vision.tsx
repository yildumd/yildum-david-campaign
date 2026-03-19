// components/sections/Vision.tsx
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Zap, 
  Sprout, 
  Briefcase, 
  Wifi, 
  ArrowRight,
  Target,
  TrendingUp
} from 'lucide-react'
import Button from '@/components/ui/Button'

const pillars = [
  {
    icon: Zap,
    title: 'Youth Empowerment',
    description: 'Skills training, tech hubs, and startup funding for young entrepreneurs. A model that can scale to every constituency.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Sprout,
    title: 'Agriculture & Farmers',
    description: 'Modern farming equipment, cooperative funding, and direct market access. Building food security from the ground up.',
    color: 'text-green-500',
    bgColor: 'bg-green-50',
  },
  {
    icon: Briefcase,
    title: 'Job Creation',
    description: 'Partnerships with businesses and creation of sustainable employment opportunities. Proof that local solutions work.',
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Wifi,
    title: 'Digital Infrastructure',
    description: 'Bringing internet connectivity and digital services to every ward. Creating a template for rural development.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
  },
]

export default function Vision() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="vision" className="section-spacing bg-gray-50" ref={ref}>
      <div className="container-padding mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary-100 px-4 py-2 rounded-full mb-6">
            <Target className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-600">The Blueprint</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Building What Works,
            <span className="text-primary-600"> Scaling What Matters</span>
          </h2>
          <p className="text-xl text-gray-600">
            These four pillars aren't just for Bokkos. They're a tested model for how youth-funded 
            leadership can transform any community in Nigeria.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className={`${pillar.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                <pillar.icon className={`w-8 h-8 ${pillar.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{pillar.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{pillar.description}</p>
              <div className="flex items-center text-sm text-primary-600 font-medium">
                <span>Blueprint component</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* National Scale Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-primary-600 text-white rounded-2xl p-12 text-center"
        >
          <TrendingUp className="w-12 h-12 mx-auto mb-6 text-yellow-300" />
          <h3 className="text-3xl font-bold mb-4">From One Constituency to a Nation</h3>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            When 20,000 Nigerians fund this vision in Bokkos, we prove that every constituency 
            can be transformed by its own youth. This is how we build a new Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              href="#donate" 
              variant="primary" 
              size="lg"
              className="bg-yellow-400 text-gray-900 hover:bg-yellow-300"
            >
              Be Part of the 20,000
            </Button>
            <Button 
              href="#volunteer" 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white/10"
            >
              Build With Us
            </Button>
          </div>
        </motion.div>

        {/* Replication Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center text-gray-500 mt-8 text-sm"
        >
          * This model is designed to be replicated. Every component is documented and measurable.
        </motion.p>
      </div>
    </section>
  )
}