import Breadcrumb from '../ui/Breadcrumb'
import React, { useEffect, useState } from 'react'
import emekhaqqi from '../../assets/telimler/emekhaqqi.png'
import { Button } from "@/components/ui/button"
import { PiUsersThree } from "react-icons/pi";
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { ChevronRight, Clock } from 'lucide-react'
import type { Training } from '@/data/trainings'
import { getTrainers } from '@/api/trainers';
import type { Trainers } from '@/data/trainers';
import { Link } from 'react-router-dom';
function AllTrainers() {
    const [dataset, setData] = useState<Trainers[] | null>(null)
    useEffect(() => {
        getTrainers().then(setData)
    }, [])
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto mb-16'>
            {/* <div className='pt-15'>
                <Breadcrumb />
            </div> */}
            <div>
                <div className='mx-auto mt-15 flex flex-col'>
                    <div className='w-full flex items-center justify-center p-2 mb-10 mt-3'>
                        <h1 className='text-4xl text-gray-800 font-bold'>Təlimçilərimiz</h1>
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7'>
                        {
                            dataset && dataset.map((data) => (
                                <Link to={`/TelimciDetail/${data.id}`} key={data.id}>
                                    <Card className="relative mx-auto w-full h-[400px] max-w-sm pt-0 border-t-0 border-[rgba(226,232,240,0.4)] shadow-xl cursor-pointer">
                                        {/* <div className="absolute inset-0 h-48 sm:h-56 md:h-80 z-30 aspect-video bg-black/15" /> */}
                                        <img
                                            src={data.image}
                                            alt="Event cover"
                                            className="relative z-20 aspect-video h-76 sm:h-78 md:h-80 rounded-t-2xl w-full object-cover object-top overflow-hidden  dark:brightness-40"
                                        />
                                        <CardHeader className='text-center'>
                                            <CardTitle className='text-lg'>{data.name}</CardTitle>
                                            <CardDescription>
                                                {data.position}
                                            </CardDescription>
                                        </CardHeader>

                                    </Card>
                                </Link>
                            ))
                        }

                    </div>
                </div>
            </div>
        </div>
    )
}

export default AllTrainers