import { getTrainersByID } from '@/api/trainers'
import type { Trainers } from '@/data/trainers'
import  { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function TrainerDetailCom() {
    const [data, setData] = useState<Trainers | null>(null)
    const { id } = useParams()
    useEffect(() => {
        getTrainersByID(Number(id)).then(res=>setData(res ?? null))
    }, [id])
    return (
        <div className='border-b-2 border-gray-200 shadow-lg pb-13'>
            <div className='w-[100%] max-w-[1280px] px-6 mx-auto '>
                <div className='w-full flex flex-col lg:flex-row items-center justify-center gap-10 bg-white border border-gray-100 shadow-2xl p-14 mt-20 rounded-3xl'>
                    <div className='flex-shrink-0 relative'>
                        <div className='md:h-96 md:w-72 w-56 h-56 overflow-hidden relative'>
                            <img src={data?.image} alt={data?.name} className='rounded-xl object-cover w-[288px] h-[384px]' />
                        </div>
                    </div>
                    <div className='lg:w-[65%] flex flex-col items-center lg:items-start justify-center gap-5 lg:gap-8 '>
                        <h2 className='text-4xl font-bold'>{data?.name}</h2>
                        <p className='text-xl font-bold'>{data?.position}</p>
                        <p className='text-lg text-center lg:text-left text-gray-600 !font-sanfrancisco'>{data?.description}</p>
                    </div>
                </div>
            </div> 
        </div>
    )
}

export default TrainerDetailCom