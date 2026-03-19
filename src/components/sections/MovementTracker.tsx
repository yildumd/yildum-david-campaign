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
  const isInView = useInView(ref, { once: true, amount: 0.2 }) // Reduced threshold for mobile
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
      <div className="container-padding mx-auto w-full">
        {/* Header - Mobile optimized */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-movement-green/20 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-movement-green" />
            <span className="text-xs sm:text-sm font-medium text-movement-green">The 20,000 Movement</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 px-2">
            A National Movement,
            <br className="hidden sm:block" />
            <span className="text-movement-green"> A Local Impact</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 px-4 sm:px-0">
            We are raising ₦40,000,000 from 20,000 young Nigerians. Not from godfathers. 
            Not from political elites. This is proof that we can fund our own future.
          </p>
        </motion.div>

        {/* Stats Grid - Better mobile grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="stats-card"
            >
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <stat.icon className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 ${stat.color}`} />
                <span className="text-xs sm:text-sm text-gray-400">{stat.label}</span>
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2">
                {stat.prefix}
                <Counter 
                  end={stat.value} 
                  duration={2} 
                  delay={index * 0.2}
                />
              </div>
              {stat.target && (
                <div className="text-xs sm:text-sm text-gray-400">
                  of {stat.target.toLocaleString()} target
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress Bar - Mobile optimized */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 backdrop-blur-sm border border-white/10"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 mb-3 sm:mb-4">
            <span className="text-base sm:text-lg font-semibold text-white">Movement Progress</span>
            <span className="text-xl sm:text-2xl font-bold text-movement-green">
              {percentageComplete.toFixed(1)}%
            </span>
          </div>
          <ProgressBar 
            percentage={percentageComplete} 
            color="bg-movement-green"
            height="h-3 sm:h-4"
          />
          <div className="flex flex-col sm:flex-row justify-between gap-1 sm:gap-0 mt-3 sm:mt-4 text-xs sm:text-sm text-gray-400">
            <span>₦{totalRaised.toLocaleString()} raised</span>
            <span>₦{targetAmount.toLocaleString()} target</span>
          </div>

          {/* CTA - Mobile optimized */}
          <div className="mt-6 sm:mt-8 text-center">
            <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6">
              <span className="text-movement-green font-bold text-lg sm:text-xl">{targetContributors - contributors}</span>{' '}
              <span className="block sm:inline">more Nigerians needed to reach 20,000</span>
            </p>
            <Button 
              href="#donate" 
              variant="primary" 
              size="lg"
              className="bg-movement-green hover:bg-movement-green/90 text-base sm:text-lg w-full sm:w-auto"
            >
              Be One of the 20,000
            </Button>
          </div>
        </motion.div>

        {/* Simple Math & National Vision - Stack on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-10 md:mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 backdrop-blur-sm border border-white/10"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">The Formula</h3>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 bg-white/10 rounded-full px-4 sm:px-6 py-2 sm:py-3">
              <span className="text-lg sm:text-xl md:text-2xl font-bold text-movement-green">₦2,000</span>
              <span className="text-gray-400 text-sm sm:text-base">×</span>
              <span className="text-lg sm:text-xl md:text-2xl font-bold text-white">20,000</span>
              <span className="text-gray-400 text-sm sm:text-base">=</span>
              <span className="text-lg sm:text-xl md:text-2xl font-bold text-movement-green">₦40M</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 mt-3 sm:mt-4">
              Simple math. Powerful impact. Every contribution counts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-primary-600/10 rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 backdrop-blur-sm border border-primary-500/20"
          >
            <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-primary-400 flex-shrink-0" />
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2">Starting Point: Bokkos</h3>
                <p className="text-sm sm:text-base text-gray-300">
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