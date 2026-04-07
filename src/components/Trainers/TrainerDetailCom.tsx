import { getTrainersByID } from '@/api/trainers'
import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Skeleton } from '../ui/skeleton';
import type { Trainers } from '@/types';
import { useFetch } from '@/hooks/useFetch';

function TrainerDetailCom() {
    // const [data, setData] = useState<Trainers | null>(null)
    // const [loading, setLoading] = useState(false)
    // useEffect(() => {
        //     getTrainersByID(Number(id)).then(res => setData(res ?? null))
        // }, [id])
        const { id } = useParams()
    const fetchTrainer = useCallback(() => getTrainersByID(Number(id)), [id])
    const { data, error, loading } = useFetch(fetchTrainer)
    return (
        <div className='border-b-2 border-gray-200 shadow-lg pb-13'>
            <div className='w-[100%] max-w-[1280px] px-6 mx-auto '>
                <div className='w-full flex flex-col lg:flex-row items-center justify-center gap-10 bg-white border border-gray-100 shadow-2xl p-14 mt-20 rounded-3xl'>
                    {
                        loading ? (
                            <>
                                <div className='flex-shrink-0 relative'>
                                    <Skeleton className='md:h-96 md:w-72 w-56 h-56 rounded-xl' />
                                </div>
                                <div className='lg:w-[65%] flex flex-col items-center lg:items-start justify-center gap-5 lg:gap-8'>
                                    <Skeleton className='h-10 w-48' />
                                    <Skeleton className='h-6 w-32' />
                                    <Skeleton className='h-4 w-full' />
                                    <Skeleton className='h-4 w-3/4' />
                                    <Skeleton className='h-4 w-2/3' />
                                </div></>
                        ) :
                            (
                                <>
                                    <div className='flex-shrink-0 relative'>
                                        <div className='md:h-96 md:w-72 w-56 h-56 overflow-hidden relative'>
                                            <img src={data?.trainerImgUrl} alt={data?.trainerNameAndSurname} className='rounded-xl object-cover w-[288px] h-[384px]' />
                                        </div>
                                    </div>
                                    <div className='lg:w-[65%] flex flex-col items-center lg:items-start justify-center gap-5 lg:gap-8 '>
                                        <h2 className='text-4xl font-bold'>{data?.trainerNameAndSurname}</h2>
                                        <p className='text-xl font-bold'>Təlimçi</p>
                                        <p className='text-lg text-center lg:text-left text-gray-600 !font-sanfrancisco'>{data?.trainerDescription}</p>
                                    </div></>
                            )
                    }
                </div>
            </div >
        </div >
    )
}

export default TrainerDetailCom