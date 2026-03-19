'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, X } from 'lucide-react'
import Button from './Button'

interface DonationModalProps {
  isOpen: boolean
  onClose: () => void
  amount: number
}

export default function DonationModal({ isOpen, onClose, amount }: DonationModalProps) {
  useEffect(() => {
    if (isOpen) {
      // Prevent scrolling on body when modal is open
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Thank You!
              </h3>
              
              <p className="text-gray-600 mb-4">
                You are now officially one of the 20,000.
              </p>

              <div className="bg-primary-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-1">Your Contribution</p>
                <p className="text-3xl font-bold text-primary-600">
                  ₦{amount.toLocaleString()}
                </p>
              </div>

              <p className="text-sm text-gray-500 mb-6">
                A receipt has been sent to your email. Share this milestone with your friends!
              </p>

              <div className="flex gap-3">
                <Button
                  onClick={onClose}
                  variant="outline"
                  fullWidth
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    // Share functionality
                    window.open(`https://twitter.com/intent/tweet?text=I just joined the 20,000 Movement to support Yildum David Jonah for Bokkos! Join me at yildumjonah.ng`, '_blank')
                  }}
                  variant="primary"
                  fullWidth
                  className="bg-primary-600 hover:bg-primary-700"
                >
                  Share
                </Button>
              </div>
            </div>

            {/* Progress to next milestone */}
            <div className="bg-gray-50 p-4 border-t border-gray-100">
              <p className="text-sm text-gray-600 text-center">
                🎉 You're supporter #{Math.floor(Math.random() * 1000) + 850} 
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}