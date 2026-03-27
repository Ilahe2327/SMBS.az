import CTASection from '@/components/Home/CTASection'
import SupportSection from '@/components/Home/SupportSection'
import TrainingDetailCom from '@/components/Trainings/TrainingDetailCom'
import React from 'react'

function TrainingDetail() {
    return (
        <div className=''>
            <TrainingDetailCom />
            <SupportSection />
            <CTASection />
        </div>
    )
}

export default TrainingDetail