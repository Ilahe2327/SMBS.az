import React from 'react'
import Breadcrumb from '../ui/Breadcrumb'

function MainSection() {
    return (
        <div className='bg-[#E8EFFF]'>
            <div className='w-[80%] mx-auto py-15'>
                <div>
                    <Breadcrumb />
                </div>
                <div className='flex flex-col gap-5 justify-center items-center py-15'>
                    <h1 className='text-4xl md:text-6xl text-gray-900 font-bold text-center'>Karyera Məsləhətləri</h1>
                    <p className='text-xl text-gray-600  text-center'>Mühasibatlıq və İnsan Resursları sahələrində uğurlu karyera qurmaq üçün geniş təlimat və praktiki istiqamətlər</p>
                </div>
            </div>
        </div>
    )
}

export default MainSection