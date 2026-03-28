import ContactSection from '@/components/Contact/ContactSection'
import Breadcrumb from '@/components/ui/Breadcrumb'
import React from 'react'

function Contact() {
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto mt-15'>
            <div>
                <Breadcrumb />
            </div>
            <div>
                <ContactSection />
            </div>
        </div>
    )
}

export default Contact