
import AllTrainings from '@/components/Trainings/AllTrainings'
import CorporateTrainings from '@/components/Trainings/CorporateTrainings'
import TrainingFilterSection from '@/components/Trainings/TrainingFilterSection'
import Breadcrumb from '@/components/ui/Breadcrumb'
import React from 'react'


function Trainings() {
  return (
    <div className='bg-[#F3F4F6] pb-30'>
      <TrainingFilterSection/>
      <AllTrainings />
      <CorporateTrainings/>
    </div>
  )
}

export default Trainings