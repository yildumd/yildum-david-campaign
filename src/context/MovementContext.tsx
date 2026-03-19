// context/MovementContext.tsx
'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

interface MovementContextType {
  totalRaised: number
  contributors: number
  targetAmount: number
  targetContributors: number
  addDonation: (amount: number) => void
  percentageComplete: number
}

const MovementContext = createContext<MovementContextType | undefined>(undefined)

const TARGET_AMOUNT = 40000000 // ₦40,000,000
const TARGET_CONTRIBUTORS = 20000 // 20,000 people

export function MovementProvider({ children }: { children: React.ReactNode }) {
  const [totalRaised, setTotalRaised] = useState(1245000) // Starting with some donations
  const [contributors, setContributors] = useState(847) // Starting with some contributors

  useEffect(() => {
    // Load from localStorage on mount
    const saved = localStorage.getItem('movement-stats')
    if (saved) {
      const { totalRaised: savedTotal, contributors: savedContributors } = JSON.parse(saved)
      setTotalRaised(savedTotal)
      setContributors(savedContributors)
    }
  }, [])

  const addDonation = (amount: number) => {
    setTotalRaised(prev => {
      const newTotal = prev + amount
      localStorage.setItem('movement-stats', JSON.stringify({
        totalRaised: newTotal,
        contributors: contributors + 1
      }))
      return newTotal
    })
    setContributors(prev => prev + 1)
  }

  const percentageComplete = (totalRaised / TARGET_AMOUNT) * 100

  return (
    <MovementContext.Provider value={{
      totalRaised,
      contributors,
      targetAmount: TARGET_AMOUNT,
      targetContributors: TARGET_CONTRIBUTORS,
      addDonation,
      percentageComplete,
    }}>
      {children}
    </MovementContext.Provider>
  )
}

export function useMovement() {
  const context = useContext(MovementContext)
  if (context === undefined) {
    throw new Error('useMovement must be used within a MovementProvider')
  }
  return context
}