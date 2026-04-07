import { useEffect, useState } from 'react'

import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { getTrainers } from '@/api/trainers';
import { Link } from 'react-router-dom';
import type { Trainers } from '@/types';
import { motion } from 'framer-motion'

import { Skeleton } from '../ui/skeleton';
import { useFetch } from '@/hooks/useFetch';
function AllTrainers() {
    // const [loading, setLoading] = useState(false)
    // const [dataset, setData] = useState<Trainers[] | null>(null)
    // useEffect(() => {
    //     getTrainers().then(res => setData(res ?? null))
    //     // console.log(dataset)
    // }, [])
    const { data, error, loading } = useFetch(getTrainers)
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto mb-16'>
            {/* <div className='pt-15'>
                <Breadcrumb />
            </div> */}
            <div>
                <div className='mx-auto mt-15 flex flex-col'>
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className='w-full flex items-center justify-center p-2 mb-10 mt-3'>
                        <h1 className='text-4xl text-gray-800 font-bold'>Təlimçilərimiz</h1>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7'>
                        {
                            loading ? (
                                Array.from({ length: data?.length || 6 }).map((_, i) => (
                                    <Card key={i} className="relative mx-auto w-full h-[400px] max-w-sm pt-0 border-t-0 border-[rgba(226,232,240,0.3)] shadow-lg">
                                        <Skeleton className="aspect-video w-full h-76 sm:h-78 md:h-80" />
                                        <CardHeader>
                                            <Skeleton className="h-4 w-2/3 mt-1" />
                                            <Skeleton className="h-10 w-full mt-4 rounded-xl" />
                                        </CardHeader>
                                    </Card>
                                ))
                            ) : (
                                data && data.map((d, index) => (
                                    <Link to={`/TelimciDetail/${d.trainerId}`} key={index}>
                                        <Card className="relative mx-auto w-full h-[400px] max-w-sm pt-0 border-t-0 border-[rgba(226,232,240,0.4)] shadow-xl cursor-pointer">
                                            {/* <div className="absolute inset-0 h-48 sm:h-56 md:h-80 z-30 aspect-video bg-black/15" /> */}
                                            <img
                                                src={d.trainerImgUrl}
                                                alt="Event cover"
                                                className="relative z-20 aspect-video h-76 sm:h-78 md:h-80 rounded-t-2xl w-full object-cover object-top overflow-hidden  dark:brightness-40"
                                            />
                                            <CardHeader className='text-center'>
                                                <CardTitle className='text-[16px] font-body'>{d.trainerNameAndSurname}</CardTitle>
                                                <CardDescription>
                                                    Təlimçi {d.trainerId}
                                                </CardDescription>
                                            </CardHeader>

                                        </Card>
                                    </Link>
                                )))
                        }

                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default AllTrainers