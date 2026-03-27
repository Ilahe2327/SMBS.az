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
import { getFeaturedTrainings, getTrainings } from '@/api/trainings'
import type { Training } from '@/data/trainings'
import { Link } from 'react-router-dom';
function TrainingsSection() {
    const [dataset, setData] = useState<Training[] | null>(null)
    useEffect(() => {
        getFeaturedTrainings().then(setData)
    }, [])
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto mt-10 flex flex-col '>

            <div className='w-full flex items-center justify-between p-2 mb-10 mt-3'>
                <h1 className='text-[23px] sm:text-[28px]  md:text-[34px] text-gray-800 font-bold'>Təlimlər</h1>
                <Link to={'/Təlimlər'}>
                    <button className='bg-gradient-to-br from-blue-800 to-green-700 md:py-3 md:px-7 sm:py-[10px] sm:px-[22px] py-2 px-[18px] flex shadow-xl shadow-[1px_1px_4px_#3A6F43]  items-center justify-center text-[13px] md:text-[16px] font-bold text-white gap-3 rounded-xl cursor-pointer hover:-translate-y-1 duration-500 hover:shadow-2xl' >
                        <span>Bütün təlimlər</span>
                    </button></Link>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'>
                {
                    dataset && dataset.map((data) => (
                        <Card key={data.id} className="relative mx-auto w-full max-w-sm pt-0 border-t-0 border-[rgba(226,232,240,0.3)] shadow-lg group transition-all hover:-translate-y-2 duration-1000 hover:shadow-[0_18px_20px_rgba(0,0,0,0.2)]">
                            <div className="absolute inset-0 z-30 aspect-video bg-black/15 group-hover:scale-105 transition-transform duration-1000" />
                            <img
                                src={data.image}
                                alt="Event cover"
                                className="relative z-20 aspect-video w-full object-cover  dark:brightness-40 group-hover:scale-105 transition-transform duration-1000"
                            />
                            <CardHeader >
                                <CardTitle className='text-xl py-3 group-hover:text-zinc-700 duration-800 font-sanfrancisco font-semibold tracking-tight text-zinc-900 '>{data.title}</CardTitle>
                                <CardDescription>
                                    {data.description}
                                    <div className='flex items-center my-3'>
                                        <Clock size={15} /><span className='mr-7 ml-1'>{data.duration}</span>
                                        <PiUsersThree size={19} className='mr-2' /> <span >{data.groupSize}</span>
                                    </div>
                                </CardDescription>
                                <div>
                                    <Link to={`/TelimDetail/${data.id}`}><button className='w-full mx-auto bg-gradient-to-br from-blue-800 to-green-700 py-2.5 px-4 flex items-center mt-auto justify-center text-md text-white gap-3 rounded-xl cursor-pointer'>
                                        <span>Ətraflı </span><ChevronRight size={20} />
                                    </button></Link>
                                </div>
                            </CardHeader>

                        </Card>
                    ))
                }

            </div>
        </div>
    )
}

export default TrainingsSection