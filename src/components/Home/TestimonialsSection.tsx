'use client'
import { useEffect, useState } from 'react'
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Calendar, ChevronRight, Clock } from 'lucide-react'
import { getFeaturedBlogs } from '@/api/blogs';
import { Link } from 'react-router-dom';
import type { Blogs } from '@/types';
import { motion } from 'framer-motion'
import { Skeleton } from '../ui/skeleton';
import { useFetch } from '@/hooks/useFetch';
function TestimonialsSection() {
    // const [loading, setLoading] = useState(false);
    // const [dataset, setData] = useState<Blogs[] | null>(null)
    // useEffect(() => {
    //     getFeaturedBlogs().then(res => setData(res ?? null))
    //     // .finally(() => setLoading(false))
    // }, [])
    const { data, loading } = useFetch(getFeaturedBlogs)
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto mt-10 flex flex-col '>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='w-full flex items-center justify-between py-2 mb-10 mt-3'>
                <h1 className='text-[23px] sm:text-[28px]  md:text-[34px] text-gray-800 font-bold'>Tövsiyələrimiz </h1>
                <button className='bg-gradient-to-br from-blue-800 to-green-700 md:py-3 md:px-7 sm:py-[10px] sm:px-[22px] py-2 px-[18px]  flex shadow-xl shadow-[1px_1px_4px_#3A6F43]  items-center justify-center text-[12px] md:text-[16px]  font-bold text-white gap-3 rounded-xl cursor-pointer hover:-translate-y-1 duration-500 hover:shadow-2xl' >
                    <Link to={'/Bloglar'}>
                        <span>Bütün tövsiyələr</span></Link>
                </button>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>
                {
                    loading ? (
                        Array.from({ length: 3 }).map((_, i) => (
                            <Card key={i} className="relative mx-auto w-full max-w-sm pt-0 border-t-0 border-[rgba(226,232,240,0.3)] shadow-md">
                                <Skeleton className="aspect-video w-full" />
                                <CardHeader>
                                    <Skeleton className="h-6 w-3/4 mt-3" />
                                    <Skeleton className="h-4 w-full mt-2" />
                                    <Skeleton className="h-4 w-2/3 mt-1" />
                                    <Skeleton className="h-10 w-full mt-4 rounded-xl" />
                                </CardHeader>
                            </Card>
                        ))
                    ) : (
                        data && data.map((d, index) => (
                            <Link to={`BlogDetail/${d.blogId}`} key={index}>
                                <Card className="relative mx-auto w-full pt-0 border-t-0 border-[rgba(241,241,241,0.2)] shadow-lg group transition-all hover:-translate-y-2 duration-1000 hover:shadow-[0_18px_20px_rgba(0,0,0,0.2)]">
                                    {/* <div className="absolute inset-0 z-30 aspect-video bg-black/15 group-hover:scale-105 transition-transform duration-1000" /> */}
                                    <div className='relative h-48 sm:h-56 md:h-64 w-full overflow-hidden rounded-t-2xl bg-gray-200'>
                                        <img
                                            src={d.blogImage}
                                            alt="Event cover"
                                            className="relative w-full h-full z-20 aspect-video w-full object-cover  dark:brightness-40 group-hover:scale-105 transition-transform duration-1000"
                                        />
                                    </div>
                                    <CardHeader className='h-[40%] p-4 flex gap-3 flex-col'>
                                        <CardTitle>
                                            <h1 className='text-xl h-auto font-body w-[80%] overflow-hidden group-hover:text-blue-700 duration-800 line-clamp-2'>{d.blogTitle}</h1>
                                        </CardTitle>
                                        <CardDescription>
                                            <p className='line-clamp-2'>{d.blogDescription}</p>
                                        </CardDescription>
                                        <div className='flex justify-between w-full'>
                                            <div className='flex items-center my-3 text-black/60 text-[14px]'>
                                                <Calendar size={15} /><span className='mr-7 ml-1'>2026 M03 23</span>
                                                <Clock size={19} className='mr-2' /> <span >10 dəqiqə oxu</span>
                                            </div>
                                            <Link to={`BlogDetail/${d.blogId}`}>
                                                <button className='py-2 px-3 flex items-center mt-auto justify-center text-sm text-black/70 gap-2 shadow rounded-lg border cursor-pointer hover:bg-blue-600 hover:text-white'>
                                                    <span>Oxu </span><ChevronRight size={18} />
                                                </button>
                                            </Link>
                                        </div>
                                    </CardHeader>

                                </Card>
                            </Link>
                        )))
                }

            </motion.div>
        </div>
    )
}

export default TestimonialsSection