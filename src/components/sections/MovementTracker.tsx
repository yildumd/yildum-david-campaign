// components/sections/MovementTracker.tsx
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Users, Target, TrendingUp, Zap, Globe, MapPin } from 'lucide-react'
import ProgressBar from '@/components/ui/ProgressBar'
import Counter from '@/components/ui/Counter'
import Button from '@/components/ui/Button'
import { useMovement } from '@/context/MovementContext'

export default function MovementTracker() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const { totalRaised, contributors, targetAmount, targetContributors, percentageComplete } = useMovement()

  const stats = [
    {
      label: 'Total Raised',
      value: totalRaised,
      prefix: '₦',
      icon: TrendingUp,
      color: 'text-movement-green',
    },
    {
      label: 'Movement Members',
      value: contributors,
      target: targetContributors,
      icon: Users,
      color: 'text-primary-500',
    },
    {
      label: 'States Reached',
      value: 36,
      icon: Globe,
      color: 'text-movement-gold',
    },
  ]

  return (
    <section id="movement" className="section-spacing bg-movement-dark" ref={ref}>
      <div className="container-padding mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-movement-green/20 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4 text-movement-green" />
            <span className="text-sm font-medium text-movement-green">The 20,000 Movement</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
            A National Movement,
            <span className="text-movement-green"> A Local Impact</span>
          </h2>
          <p className="text-xl text-gray-300">
            We are raising ₦40,000,000 from 20,000 young Nigerians. Not from godfathers. 
            Not from political elites. This is proof that we can fund our own future.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="stats-card"
            >
              <div className="flex items-start justify-between mb-4">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <span className="text-sm text-gray-400">{stat.label}</span>
              </div>
              <div className="text-4xl font-bold text-white mb-2">
                {stat.prefix}
                <Counter 
                  end={stat.value} 
                  duration={2} 
                  delay={index * 0.2}
                />
              </div>
              {stat.target && (
                <div className="text-sm text-gray-400">
                  of {stat.target.toLocaleString()} target
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10"
        >
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-white">Movement Progress</span>
            <span className="text-2xl font-bold text-movement-green">
              {percentageComplete.toFixed(1)}%
            </span>
          </div>
          <ProgressBar 
            percentage={percentageComplete} 
            color="bg-movement-green"
            height="h-4"
          />
          <div className="flex justify-between mt-4 text-sm text-gray-400">
            <span>₦{totalRaised.toLocaleString()} raised</span>
            <span>₦{targetAmount.toLocaleString()} target</span>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <p className="text-gray-300 mb-6">
              <span className="text-movement-green font-bold">{targetContributors - contributors}</span> more Nigerians needed to reach 20,000
            </p>
            <Button 
              href="#donate" 
              variant="primary" 
              size="lg"
              className="bg-movement-green hover:bg-movement-green/90 text-lg"
            >
              Be One of the 20,000
            </Button>
          </div>
        </motion.div>

        {/* Simple Math & National Vision */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center md:text-left bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10"
          >
            <h3 className="text-2xl font-bold text-white mb-4">The Formula</h3>
            <div className="inline-flex items-center gap-4 bg-white/10 rounded-full px-6 py-3">
              <span className="text-2xl font-bold text-movement-green">₦2,000</span>
              <span className="text-gray-400">×</span>
              <span className="text-2xl font-bold text-white">20,000</span>
              <span className="text-gray-400">=</span>
              <span className="text-2xl font-bold text-movement-green">₦40M</span>
            </div>
            <p className="text-gray-400 mt-4">
              Simple math. Powerful impact. Every contribution counts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-primary-600/10 rounded-2xl p-8 backdrop-blur-sm border border-primary-500/20"
          >
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-primary-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Starting Point: Bokkos</h3>
                <p className="text-gray-300">
                  We're piloting this model in Bokkos Constituency. If we succeed here, 
                  this becomes the blueprint for youth-funded leadership across Nigeria.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}