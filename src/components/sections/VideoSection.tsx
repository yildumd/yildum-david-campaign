// components/sections/VideoSection.tsx
'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Play, Users, Target, Globe, Pause, Volume2, VolumeX } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function VideoSection() {
  const ref = useRef(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [videoError, setVideoError] = useState(false)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play().catch(error => {
          console.log('Video play error:', error)
          setVideoError(true)
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section className="section-spacing bg-gray-900 text-white" ref={ref}>
      <div className="container-padding mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary-600/20 px-4 py-2 rounded-full mb-6">
              <Users className="w-4 h-4 text-primary-400" />
              <span className="text-sm font-medium text-primary-400">The Vision</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              A Movement Built by 
              <span className="text-primary-400"> 20,000 Nigerians</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-8">
              This isn't a campaign speech. It's a call to action. Watch how we're proving 
              that Nigerian youths can fund leadership, build systems, and create change — 
              starting from Bokkos, spreading across the nation.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="bg-primary-600/20 p-2 rounded-lg">
                  <Target className="w-5 h-5 text-primary-400" />
                </div>
                <span className="text-gray-300">Goal: 20,000 Nigerians • ₦40 Million</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-primary-600/20 p-2 rounded-lg">
                  <Globe className="w-5 h-5 text-primary-400" />
                </div>
                <span className="text-gray-300">Blueprint for youth-funded leadership nationwide</span>
              </div>
            </div>

            <Button 
              href="#donate" 
              variant="primary" 
              size="lg"
              className="bg-primary-600 hover:bg-primary-700"
            >
              Join the 20,000
            </Button>
          </motion.div>

          {/* Right Column - Video */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-video rounded-2xl overflow-hidden group shadow-2xl bg-gray-800"
          >
            {!videoError ? (
              <>
                {/* Video Element */}
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-cover cursor-pointer"
                  poster="https://res.cloudinary.com/dyweczdw2/video/upload/v1773954718/your-video_vodx3z.jpg" // You'll need to upload a thumbnail
                  onEnded={() => setIsPlaying(false)}
                  onError={() => setVideoError(true)}
                  onClick={togglePlay}
                  playsInline
                  muted={isMuted}
                >
                  <source 
                    src="https://res.cloudinary.com/dyweczdw2/video/upload/v1773954718/your-video_vodx3z.mp4" 
                    type="video/mp4" 
                  />
                  Your browser does not support the video tag.
                </video>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Custom Play Button - Only shows when video is paused */}
                {!isPlaying && (
                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center z-20"
                  >
                    <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl hover:bg-primary-700">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </button>
                )}

                {/* Video Controls Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-4 z-20 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={togglePlay}
                        className="text-white hover:text-primary-400 transition-colors"
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                      </button>
                      <button
                        onClick={toggleMute}
                        className="text-white hover:text-primary-400 transition-colors"
                      >
                        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                      <span className="text-sm text-gray-300">The 20,000 Movement</span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {isPlaying ? 'Playing' : 'Paused'}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              /* Fallback when video fails to load */
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-primary-900 to-gray-900 p-6 text-center">
                <Play className="w-16 h-16 text-primary-500 mb-4" />
                <p className="text-xl font-bold mb-2">The 20,000 Movement</p>
                <p className="text-gray-400 text-sm mb-4">Video unavailable. Please try again later.</p>
                <button
                  onClick={() => {
                    setVideoError(false);
                    // Reload video
                    if (videoRef.current) {
                      videoRef.current.load();
                      videoRef.current.play().catch(() => setVideoError(true));
                    }
                  }}
                  className="px-6 py-2 bg-primary-600 rounded-full text-sm hover:bg-primary-700 transition-colors"
                >
                  Retry
                </button>
              </div>
            )}
          </motion.div>
        </div>

        {/* Stats Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-gray-800"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400">20K</div>
            <div className="text-sm text-gray-400">Target Members</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400">₦40M</div>
            <div className="text-sm text-gray-400">Target Fund</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400">36</div>
            <div className="text-sm text-gray-400">States to Scale</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400">1</div>
            <div className="text-sm text-gray-400">Blueprint</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}