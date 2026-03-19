// app/page.tsx
import Hero from '@/components/sections/Hero'
import MovementTracker from '@/components/sections/MovementTracker'
import About from '@/components/sections/About'
import Vision from '@/components/sections/Vision'
import VideoSection from '@/components/sections/VideoSection'
import DonationSection from '@/components/sections/DonationSection'
import SocialProof from '@/components/sections/SocialProof'
import VolunteerForm from '@/components/sections/VolunteerForm'
import Wards from '@/components/sections/Wards'

export default function Home() {
  return (
    <>
      <Hero />
      <MovementTracker />
      <About />
      <Vision />
      <VideoSection />
      <DonationSection />
      <SocialProof />
      <VolunteerForm />
      <Wards />
    </>
  )
}