import React from 'react'
import HomeFirstSection from '../components/Home/HomeFirstSection'
import TrainingsSection from '@/components/Home/TrainingsSection'
import OurTrainers from '@/components/Home/OurTrainers'
import BrochureSection from '@/components/Home/BrochureSection'
import TestimonialsSection from '@/components/Home/TestimonialsSection'
import SupportSection from '@/components/Home/SupportSection'
import CTASection from '@/components/Home/CTASection'

function Home() {
    return (
        <div>
            <HomeFirstSection />
            <TrainingsSection />
            <OurTrainers />
            <BrochureSection />
            <TestimonialsSection />
            <SupportSection />
            <CTASection />
        </div>
    )
}

export default Home