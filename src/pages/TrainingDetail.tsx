import CTASection from '@/components/Home/CTASection'
import SupportSection from '@/components/Home/SupportSection'
import TrainingDetailCom from '@/components/Trainings/TrainingDetailCom'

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