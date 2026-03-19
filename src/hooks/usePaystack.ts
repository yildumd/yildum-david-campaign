'use client'

import { useMovement } from '@/context/MovementContext'

declare global {
  interface Window {
    PaystackPop: any
  }
}

export function usePaystack() {
  const { addDonation } = useMovement()

  const initializePayment = (amount: number, email: string = 'donor@movement.ng', name: string = 'Movement Supporter') => {
    return new Promise((resolve, reject) => {
      const ref = `MOV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`.toUpperCase()

      // Load Paystack script if not loaded
      if (!document.querySelector('script[src="https://js.paystack.co/v1/inline.js"]')) {
        const script = document.createElement('script')
        script.src = 'https://js.paystack.co/v1/inline.js'
        script.onload = () => {
          openPaystack(amount, email, name, ref, resolve, reject)
        }
        script.onerror = () => reject(new Error('Failed to load Paystack script'))
        document.body.appendChild(script)
      } else {
        openPaystack(amount, email, name, ref, resolve, reject)
      }
    })
  }

  const openPaystack = (
    amount: number, 
    email: string, 
    name: string, 
    ref: string,
    resolve: (value: any) => void,
    reject: (reason?: any) => void
  ) => {
    try {
      const handler = window.PaystackPop.setup({
        key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY!,
        email: email,
        amount: amount * 100, // Convert to kobo
        currency: 'NGN',
        ref: ref,
        metadata: {
          custom_fields: [
            {
              display_name: "Name",
              variable_name: "name",
              value: name
            }
          ]
        },
        callback: (response: any) => {
          if (response.status === 'success') {
            addDonation(amount)
            resolve(response)
          } else {
            reject(new Error('Payment failed'))
          }
        },
        onClose: () => {
          reject(new Error('Payment cancelled'))
        }
      })

      handler.openIframe()
    } catch (error) {
      reject(error)
    }
  }

  return { initializePayment }
}