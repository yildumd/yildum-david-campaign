// components/ui/Counter.tsx
'use client'

import { useEffect, useState, useRef } from 'react'
import { useInView } from 'react-intersection-observer'

interface CounterProps {
  end: number
  duration?: number
  delay?: number
  prefix?: string
  suffix?: string
}

export default function Counter({ end, duration = 2, delay = 0, prefix = '', suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  useEffect(() => {
    if (!inView) return

    let startTime: number
    let animationFrame: number
    const startValue = 0

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = (timestamp - startTime) / (duration * 1000)

      if (progress < 1) {
        setCount(Math.floor(progress * (end - startValue) + startValue))
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    const timeoutId = setTimeout(() => {
      animationFrame = requestAnimationFrame(animate)
    }, delay * 1000)

    return () => {
      clearTimeout(timeoutId)
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [inView, end, duration, delay])

  return (
    <span ref={ref} className="count-animation">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}