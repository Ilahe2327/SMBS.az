import { useEffect, useState } from 'react'
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { getFeaturedTrainers } from '@/api/trainers';
import type { Trainers } from '@/types';
import { Skeleton } from '../ui/skeleton';
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom';
import { useFetch } from '@/hooks/useFetch';

function OurTrainers() {
    // const [loading, setLoading] = useState(false)
    // const [dataset, setData] = useState<Trainers[] | null>(null)
    // useEffect(() => {
    //     getFeaturedTrainers().then(res => setData(res ?? null))
    // }, [])
    const { data, error, loading } = useFetch(getFeaturedTrainers)
    return (
        <div className='w-full max-w-320 px-6 mx-auto mt-20 flex flex-col'>

            <div className='w-full flex items-center justify-between p-2 mb-10 mt-3'>
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='text-[23px] sm:text-[28px]  md:text-[34px] text-gray-800 font-bold'>Təlimçilərimiz</motion.h1>
                <motion.button
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='bg-gradient-to-br from-blue-800 to-green-700 md:py-3 md:px-7 sm:py-[10px] sm:px-[22px] py-2 px-[18px] flex shadow-xl shadow-[1px_1px_4px_#3A6F43]  items-center justify-center text-[13px] md:text-[16px] font-bold text-white gap-3 rounded-xl cursor-pointer hover:-translate-y-1 duration-500 hover:shadow-2xl' >
                    <Link to={'/Təlimçilər'}>
                        <span>Bütün təlimçilər</span>
                    </Link>
                </motion.button>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7'>
                {
                    loading ? (
                        Array.from({ length: 4 }).map((_, i) => (
                            <Card key={i} className="relative mx-auto w-full max-w-sm pt-0 border-t-0 border-[rgba(226,232,240,0.3)] shadow-md">
                                <Skeleton className="aspect-video w-full" />
                                <CardHeader>
                                    <Skeleton className="h-6 w-3/4 mt-3" />
                                    <Skeleton className="h-4 w-full mt-2" />
                                    <Skeleton className="h-4 w-2/3 mt-1" />
                                    <Skeleton className="h-10 w-full mt-4 rounded-xl" />
                                </CardHeader>
                            </Card>
                        )))
                        :
                        (
                            data && data.map((d) => (
                                <Card key={d.trainerId} className="relative mx-auto w-full h-[400px] max-w-sm pt-0 border-t-0 border-[rgba(226,232,240,0.4)] shadow-xl cursor-pointer">
                                    {/* <div className="absolute inset-0 h-48 sm:h-56 md:h-80 z-30 aspect-video bg-black/15" /> */}
                                    <img
                                        src={d.trainerImgUrl}
                                        alt="Event cover"
                                        className="relative z-20 aspect-video h-76 sm:h-78 md:h-80 rounded-t-2xl w-full object-cover object-top overflow-hidden  dark:brightness-40"
                                    />
                                    <CardHeader className='text-center'>
                                        <CardTitle className='text-[16px] font-medium font-body'>{d.trainerNameAndSurname}</CardTitle>
                                        <CardDescription>
                                            Təlimçi
                                        </CardDescription>
                                    </CardHeader>

                                </Card>
                            )))
                }

            </motion.div>
        </div>
    )
}

export default OurTrainers