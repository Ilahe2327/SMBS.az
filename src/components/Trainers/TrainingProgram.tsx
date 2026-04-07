import { getTrainersByID } from '@/api/trainers'
import type { Trainers } from '@/types'
import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Skeleton } from '../ui/skeleton'
import { useFetch } from '@/hooks/useFetch'
import { getTrainingsById } from '@/api/trainings'
function TrainingProgram() {
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<Trainers | null>(null)
    const { id } = useParams()
    useEffect(() => {
        getTrainersByID(Number(id)).then(res => setData(res ?? null))
    }, [id])
    // const { data, error, loading } = useFetch(() => getTrainingsById(Number(id)))
    return (
        <div className='bg-[#F9FAFB] py-30'>
            <div className='w-[100%] max-w-[1280px] px-6 mx-auto '>
                <div className='w-full md:max-h-[80vh] flex flex-col md:flex-row gap-5 lg:gap-12'>
                    {/* video */}
                    <div className='lg:w-[30%] md:w-[50%] w-full'>
                        <h2 className='text-3xl text-gray-900 font-bold text-center'>Təlimdən Qısa Video</h2>
                        {/* <video src={data?.videoUrl} className='w-full h-full bg-gray-100'></video> */}

                        {
                            loading ? (
                                <Skeleton className='rounded-xl mt-8 w-full max-h-[calc(100vh-50px)] mx-auto md:h-full md:w-full' />
                            ) : (
                                <img src={data?.image} alt="" className='rounded-xl mt-8 w-full max-h-[calc(100vh-50px)] mx-auto md:h-full md:w-full object-cover' style={{ backgroundPosition: 'top' }} />
                            )
                        }

                    </div>


                    {/* telim proqrami */}
                    <div className='lg:w-[65%] md:w-[50%] w-full'>
                        <h2 className='text-3xl text-gray-900 font-bold'>Təlim Proqramı</h2>
                        <div className='md:overflow-y-auto  md:max-h-[calc(100vh-150px)] border-0 flex flex-col gap-7 mt-8'>
                            <div className='bg-white border-b border-t border-gray-100 shadow-lg p-7 lg:p-10 flex items-start gap-5 rounded-2xl'>
                                <div className='bg-gradient-to-br from-green-400 to-blue-400 p-2 rounded-xl'>
                                    <Check color='white' size={17} />
                                </div>
                                <div className='flex flex-col gap-3'>
                                    <h2 className='font-bold'>Modul 1. Mühasibatlığa giriş</h2>
                                    <p className='text-sm'>Mühasibatlığa giriş anlayışları, maliyyə bərabərliyi və balans məntiqi, hesablar planı və kateqoriyaları, debet-kredit və müxabirləşmə, 1C interfeysi ilə tanışlıq, müəssisənin yaradılması ilə bağlı ilkin parametrlər.</p>
                                </div>
                            </div>
                            <div className='bg-white border-b border-t border-gray-100 shadow-lg p-7 lg:p-10 flex items-start gap-5 rounded-2xl'>
                                <div className='bg-gradient-to-br from-green-400 to-blue-400 p-2 rounded-xl'>
                                    <Check color='white' size={17} />
                                </div>
                                <div className='flex flex-col gap-3'>
                                    <h2 className='font-bold'>Modul 1. Mühasibatlığa giriş</h2>
                                    <p className='text-sm'>Mühasibatlığa giriş anlayışları, maliyyə bərabərliyi və balans məntiqi, hesablar planı və kateqoriyaları, debet-kredit və müxabirləşmə, 1C interfeysi ilə tanışlıq, müəssisənin yaradılması ilə bağlı ilkin parametrlər.</p>
                                </div>
                            </div>
                            <div className='bg-white border-b border-t border-gray-100 shadow-lg p-7 lg:p-10 flex items-start gap-5 rounded-2xl'>
                                <div className='bg-gradient-to-br from-green-400 to-blue-400 p-2 rounded-xl'>
                                    <Check color='white' size={17} />
                                </div>
                                <div className='flex flex-col gap-3'>
                                    <h2 className='font-bold'>Modul 1. Mühasibatlığa giriş</h2>
                                    <p className='text-sm'>Mühasibatlığa giriş anlayışları, maliyyə bərabərliyi və balans məntiqi, hesablar planı və kateqoriyaları, debet-kredit və müxabirləşmə, 1C interfeysi ilə tanışlıq, müəssisənin yaradılması ilə bağlı ilkin parametrlər.</p>
                                </div>
                            </div>
                            <div className='bg-white border-b border-t border-gray-100 shadow-lg p-7 lg:p-10 flex items-start gap-5 rounded-2xl'>
                                <div className='bg-gradient-to-br from-green-400 to-blue-400 p-2 rounded-xl'>
                                    <Check color='white' size={17} />
                                </div>
                                <div className='flex flex-col gap-3'>
                                    <h2 className='font-bold'>Modul 1. Mühasibatlığa giriş</h2>
                                    <p className='text-sm'>Mühasibatlığa giriş anlayışları, maliyyə bərabərliyi və balans məntiqi, hesablar planı və kateqoriyaları, debet-kredit və müxabirləşmə, 1C interfeysi ilə tanışlıq, müəssisənin yaradılması ilə bağlı ilkin parametrlər.</p>
                                </div>
                            </div>
                            <div className='bg-white border-b border-t border-gray-100 shadow-lg p-7 lg:p-10 flex items-start gap-5 rounded-2xl'>
                                <div className='bg-gradient-to-br from-green-400 to-blue-400 p-2 rounded-xl'>
                                    <Check color='white' size={17} />
                                </div>
                                <div className='flex flex-col gap-3'>
                                    <h2 className='font-bold'>Modul 1. Mühasibatlığa giriş</h2>
                                    <p className='text-sm'>Mühasibatlığa giriş anlayışları, maliyyə bərabərliyi və balans məntiqi, hesablar planı və kateqoriyaları, debet-kredit və müxabirləşmə, 1C interfeysi ilə tanışlıq, müəssisənin yaradılması ilə bağlı ilkin parametrlər.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TrainingProgram