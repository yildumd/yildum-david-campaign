// components/ui/ProgressBar.tsx
'use client'

import { motion } from 'framer-motion'

interface ProgressBarProps {
  percentage: number
  color?: string
  height?: string
  showLabel?: boolean
}

export default function ProgressBar({ 
  percentage, 
  color = 'bg-primary-600',
  height = 'h-2',
  showLabel = false 
}: ProgressBarProps) {
  return (
    <div className="relative">
      <div className={`w-full bg-gray-200 rounded-full ${height} overflow-hidden`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`${color} ${height} rounded-full`}
        />
      </div>
      {showLabel && (
        <span className="absolute -top-6 right-0 text-sm font-medium text-gray-600">
          {percentage.toFixed(1)}%
        </span>
      )}
    </div>
  )
}