// components/sections/DonationSection.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Users, Shield, Gift, Globe, TrendingUp } from 'lucide-react'
import Button from '@/components/ui/Button'
import { usePaystack } from '@/hooks/usePaystack'
import DonationModal from '@/components/ui/DonationModal'

const donationAmounts = [1000, 2000, 5000, 10000]

export default function DonationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [selectedAmount, setSelectedAmount] = useState<number | null>(2000)
  const [customAmount, setCustomAmount] = useState<string>('')
  const [showModal, setShowModal] = useState(false)
  const [donationAmount, setDonationAmount] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
  const [statesCount, setStatesCount] = useState(30) // Default value for server render
  const { initializePayment } = usePaystack()

  // Log the Paystack key for debugging (remove in production)
  console.log('Paystack Public Key:', process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY)

  // Fix hydration error by setting random number only on client
  useEffect(() => {
    setStatesCount(Math.floor(Math.random() * 10) + 25)
  }, [])

  const handleDonation = async () => {
    const amount = selectedAmount || parseInt(customAmount) || 2000
    
    // Validation
    if (amount < 100) {
      alert('Minimum donation is ₦100')
      return
    }

    if (!process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY) {
      alert('Payment system not configured. Please try again later.')
      console.error('Paystack public key is missing')
      return
    }

    setIsProcessing(true)
    setDonationAmount(amount)

    try {
      // Generate a unique email for test payments
      // In production, you'd collect this from the user
      const testEmail = `donor${Math.floor(Math.random() * 1000)}@test.com`
      
      // Initialize Paystack payment
      await initializePayment(amount, testEmail, 'Movement Supporter')
      
      // Note: The modal will show after successful payment callback
      // We don't setShowModal(true) here because it's handled in the Paystack callback
    } catch (error) {
      console.error('Payment initialization error:', error)
      alert('Failed to initialize payment. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const benefits = [
    {
      icon: Users,
      title: 'Join 20,000 Nigerians',
      description: 'Become part of a national movement proving youth power',
    },
    {
      icon: Shield,
      title: 'No Godfathers',
      description: 'Your support ensures true independence in leadership',
    },
    {
      icon: Globe,
      title: 'National Blueprint',
      description: 'Help create a model that can scale across Nigeria',
    },
  ]

  return (
    <section id="donate" className="section-spacing bg-gradient-to-b from-white to-gray-50" ref={ref}>
      <div className="container-padding mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Value Proposition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-full mb-6">
              <Heart className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-600">Fuel the Movement</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              This is bigger than one election.
              <span className="text-primary-600"> This is proof</span> that we can fund our own future.
            </h2>

            <p className="text-xl text-gray-600 mb-8">
              Every contribution makes you a founder of The 20,000 Movement. You're not just supporting a candidate 
              in Bokkos – you're proving that Nigerian youths everywhere can take ownership of leadership.
            </p>

            {/* Benefits */}
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <benefit.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Impact Meter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 bg-primary-50 p-6 rounded-xl"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-900">Your impact</span>
                <span className="text-sm text-gray-600">×20,000 Nigerians</span>
              </div>
              <div className="flex items-center gap-4">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                <span className="text-lg font-bold text-primary-600">₦2,000 from you = ₦40M movement</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Donation Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-2xl p-8"
          >
            <div className="text-center mb-8">
              <div className="text-3xl font-bold text-gray-900 mb-2">Join the 20,000</div>
              <p className="text-gray-600">Nigerians from every state are contributing</p>
            </div>

            {/* Preset Amounts */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {donationAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount)
                    setCustomAmount('')
                  }}
                  className={`p-4 text-lg font-semibold rounded-xl border-2 transition-all ${
                    selectedAmount === amount
                      ? 'border-movement-green bg-movement-green/5 text-movement-green'
                      : 'border-gray-200 hover:border-primary-300 text-gray-700'
                  }`}
                  disabled={isProcessing}
                >
                  ₦{amount.toLocaleString()}
                  {amount === 2000 && (
                    <span className="block text-xs font-normal text-gray-500">Recommended</span>
                  )}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Amount (₦)
              </label>
              <input
                type="number"
                min="100"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value)
                  setSelectedAmount(null)
                }}
                placeholder="Enter amount"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                disabled={isProcessing}
              />
            </div>

            {/* Donate Button */}
            <Button
              onClick={handleDonation}
              variant="primary"
              size="lg"
              fullWidth
              className="bg-movement-green hover:bg-movement-green/90 text-lg mb-4"
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Donate ${selectedAmount ? `₦${selectedAmount.toLocaleString()}` : ''}`}
            </Button>

            {/* Trust Badges */}
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <span>🔒 Secure Payment</span>
              <span>•</span>
              <span>⚡ Instant Confirmation</span>
            </div>

            {/* Test Mode Notice - Remove in production */}
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-xs text-yellow-700 text-center">
                🔧 Test Mode - Use card: 4084 0840 8408 4081, any future expiry, CVV 408
              </p>
            </div>

            {/* National Support Message - FIXED HYDRATION ERROR */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Globe className="w-4 h-4" />
                <span>Supported by Nigerians in {statesCount}+ states</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Donation Modal */}
      <DonationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        amount={donationAmount}
      />
    </section>
  )
}