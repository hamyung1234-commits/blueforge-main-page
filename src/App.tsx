import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Showcase from './sections/Showcase'
import HowItWorks from './sections/HowItWorks'
import CTA from './sections/CTA'
import Footer from './sections/Footer'

export default function App() {
  const [isAgentWorking, setIsAgentWorking] = useState(false)

  return (
    <div className="min-h-screen bg-bf-950 text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero onPromptSubmit={() => setIsAgentWorking(true)} isAgentWorking={isAgentWorking} />
        <Showcase />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}