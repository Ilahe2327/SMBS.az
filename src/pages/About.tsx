import AboutMainSection from '@/components/About/AboutMainSection'
import MissionVIsion from '@/components/About/MissionVIsion'
import OurPolicies from '@/components/About/OurPolicies'
import WhoAreWe from '@/components/About/WhoAreWe'
import React from 'react'

function About() {
    return (
        <div className='bg-[#FAFBFC]'>
            <AboutMainSection />
            <WhoAreWe />
            <MissionVIsion />
            <OurPolicies />
        </div>
    )
}

export default About