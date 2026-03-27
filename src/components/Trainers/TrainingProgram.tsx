import { getTrainersByID } from '@/api/trainers'
import type { Trainers } from '@/data/trainers'
import { Clock } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { MdAccessTimeFilled } from "react-icons/md";
function TrainingProgram() {
    const [data, setData] = useState<Trainers | null>(null)
    const { id } = useParams()
    useEffect(() => {
        getTrainersByID(Number(id)).then(setData)
    }, [id])
    return (
        <div className='bg-[#F9FAFB] py-30'>
            <div className='w-[80%] mx-auto '>
                <div className='w-full max-h-[80vh] flex flex-col md:flex-row gap-12'>
                    {/* video */}
                    <div className='w-[30%]'>
                        <h2 className='text-3xl text-gray-900 font-bold'>Təlimdən Qısa Video</h2>
                        {/* <video src={data?.videoUrl} className='w-full h-full bg-gray-100'></video> */}
                        <img src={data?.image} alt="" className='rounded-xl mt-8' />
                    </div>


                    {/* telim proqrami */}
                    <div className='w-[65%]'>
                        <h2 className='text-3xl text-gray-900 font-bold'>Təlim Proqramı</h2>
                        <div className='overflow-y-auto max-h-[calc(100vh-200px)] border-0 flex flex-col gap-7 mt-8'>
                            <div className='bg-white border-b border-t border-gray-100 shadow-lg p-15 flex items-center flex-col gap-5 rounded-2xl'>
                                <div className='bg-gradient-to-br from-green-400 to-blue-400'>
                                         <MdAccessTimeFilled color='transparent' size={24} />
                                </div>
                                <div>
                                    <h2>Modul 1. Mühasibatlığa giriş</h2>
                                    <p>Mühasibatlığa giriş anlayışları, maliyyə bərabərliyi və balans məntiqi, hesablar planı və kateqoriyaları, debet-kredit və müxabirləşmə, 1C interfeysi ilə tanışlıq, müəssisənin yaradılması ilə bağlı ilkin parametrlər.</p>
                                </div>
                            </div>
                            <div className='bg-white border-b border-t border-gray-100 shadow-lg p-15 flex items-center flex-col gap-5 rounded-2xl '></div>
                            <div className='bg-white border-b border-t border-gray-100 shadow-xl p-15 flex items-center flex-col gap-5 rounded-2xl'></div>
                            <div className='bg-white border-b border-t border-gray-100 shadow-xl p-15 flex items-center flex-col gap-5 rounded-2xl'></div>
                            <div className='bg-white border-b border-t border-gray-100 shadow-xl p-15 flex items-center flex-col gap-5 rounded-2xl'></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TrainingProgram