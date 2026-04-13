
import AllTrainings from '@/components/Trainings/AllTrainings'
import CorporateTrainings from '@/components/Trainings/CorporateTrainings'
import TrainingFilterSection from '@/components/Trainings/TrainingFilterSection'
import { useState } from 'react';
export interface Filters {
  programName: string;
  duration: string;
  format: string;
  price: string;
}
function Trainings() {

  const [selectedFilters, setSelectedFilters] = useState<Filters>({
    programName: '',
    duration: '',
    format: '',
    price: ''
  });
  return (
    <div className='bg-[#F3F4F6] pb-30'>
      <TrainingFilterSection setSelectedFilters={setSelectedFilters} />
      <AllTrainings filters={selectedFilters} />
      <CorporateTrainings />
    </div>
  )
}

export default Trainings