import React from 'react'
import { BiHomeAlt2 } from "react-icons/bi";
// import aboutMain from '../../assets/about/aboutMain.avif'
// import aboutMain from '../../assets/about/muhasibatliq.jpg'
import aboutMain from '../../assets/about/muhasib2.webp'
// import aboutMain from '../../assets/about/muha.jpeg'
// import aboutMain from '../../assets/about/muhasib.jpg'


import { Check, ChevronRight } from 'lucide-react'
import { useLocation } from 'react-router-dom';
import Breadcrumb from '../ui/Breadcrumb';

function AboutMainSection() {

    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto overflow-x-hidden lg:overflow-visible'>
            <div className='pt-15'>
                <Breadcrumb />
            </div>
            <div className='flex flex-col lg:flex-row gap-6 mt-15'>
                <div className='w-full lg:w-1/2 md:h-[70vh] h-[100vh] my-10 flex flex-col justify-center items-start'>
                    <div className='text-md w-[90%] font-sanfrancisco flex flex-col gap-2 justify-start items-start'>
                        <div>
                            <p className='text-lg'>SM Business</p>
                            <p className='text-lg'>Gələcəyin Yolu</p>
                        </div>
                        <p className='w-full text-lg sm:text-2xl text-black/70'>Müasir biznes dünyasında uğur qazanmaq üçün praktik biliklərlə zəngin təlim proqramlarımız sizə yol göstərir.</p>
                    </div>

                    <div className='flex w-full flex-col sm:flex-row gap-2 sm:gap-5 my-8 lg:justify-start justify-center'>
                        <button className='bg-gradient-to-br from-blue-800 to-green-700 w-full sm:w-auto py-4 px-8 mt-4 flex items-center justify-center text-[15px] text-white font-bold gap-3 rounded-xl cursor-pointer hover:scale-110 duration-500 hover:shadow-[2px_2px_3px_#005EC6 hover:from-blue-700 hover:to-green-800'>
                            <span>Qeydiyyatdan geç</span>
                        </button>
                        <button className='border-green-600 border w-full sm:w-auto py-4 px-7 mt-4 flex items-center justify-center text-[15px] text-black/70 font-bold gap-3 rounded-xl cursor-pointer group'>
                            <span>Daha çox öyrən</span><ChevronRight className='group-hover:translate-x-1 transition-all duration-300' />
                        </button>
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-3 w-full gap-2 sm:gap-6 h-auto py-5'>
                        <div className='grid-cols-1 px-5 py-5 rounded-2xl text-center bg-white/95 shadow-2xl hover:scale-105 transition-all duration-300'>
                            <p className='text-blue-500 text-2xl font-bold'>150+</p>
                            <p className='text-black/50 text-xl font-semibold'>Məzun</p>
                        </div>
                        <div className='grid-cols-1 px-5 py-5 rounded-2xl text-center bg-white/95 shadow-2xl hover:scale-105 transition-all duration-300'>
                            <p className='text-green-500 text-2xl font-bold'>25+</p>
                            <p className='text-black/50 text-xl font-semibold'>Layihə</p>
                        </div>
                        <div className='grid-cols-1 px-5 py-5 rounded-2xl text-center bg-white/95 shadow-2xl hover:scale-105 transition-all duration-300'>
                            <p className='text-blue-500 text-2xl font-bold'>98%</p>
                            <p className='text-black/50 text-xl font-semibold'>Məmnunluq</p>
                        </div>
                    </div>
                    {/*left div  */}
                </div>
                <div className='w-full lg:w-1/2 lg:h-[70vh] h-[50vh] overflow-visible shadow-xl  rounded-4xl'>
                    <img src={aboutMain} alt="" className=' w-full h-full rounded-4xl object-cover position-left' />
                    {/*right div  */}
                </div>
            </div>
        </div>
    )
}

export default AboutMainSection