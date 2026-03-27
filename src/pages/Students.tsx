import CertificateVerification from '@/components/Students/CertificateVerification'
import SuccessfulStudents from '@/components/Students/SuccessfulStudents'
import Breadcrumb from '@/components/ui/Breadcrumb'
import React from 'react'

function Students() {
  return (
    <div className='w-[80%] mx-auto mt-15'>
      <div>
        <Breadcrumb />
      </div>
      <div>
        <SuccessfulStudents />
        <CertificateVerification />
      </div>
    </div>
  )
}

export default Students