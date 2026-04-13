import { useEffect, useState } from 'react'
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import { Calendar, ChevronRight, Clock } from 'lucide-react'
import { getBlogs } from '@/api/blogs';
import type { Blogs } from '@/data/blogs';
import { Link } from 'react-router-dom';
import { Skeleton } from '../ui/skeleton';
import { motion } from 'framer-motion'
import { useFetch } from '@/hooks/useFetch';

function AllTestimonials() {
    // const [loading, setLoading] = useState(true)

    // const [dataset, setData] = useState<Blogs[] | null>(null)
    // useEffect(() => {
    //     getBlogs().then(res => {
    //         setData(res ?? null)
    //         console.log(res)
    //     }).catch((err)=>console.log(err))
    //     .finally(()=>setLoading(false))
    // }, [])
    const { data, error, loading } = useFetch(getBlogs)
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto mt-20'>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='w-full flex items-center justify-start p-2 mb-10 mt-3'>
                <h1 className='text-3xl text-gray-800 font-semibold'>Son Məqalələr </h1>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'>
                {
                    loading ? (
                        Array.from({ length: data?.length || 6 }).map((_, i) => (
                            <Card key={i} className="relative h-[480px] mx-auto w-full max-w-sm pt-0 border-t-0 border-[rgba(241,241,241,0.2)] shadow-lg">
                                <Skeleton className="aspect-video w-full h-76 sm:h-78 md:h-80" />
                                <Skeleton className="w-[80%] h-12 mx-auto" />
                                <Skeleton className="w-[80%] h-6 mx-auto" />
                                <Skeleton className="w-[80%] h-3 mx-auto" />
                            </Card>
                        ))
                    ) : (
                        data && data.map((d, index) => (
                            <Link to={`/BlogDetail/${d.blogId}`} key={index}>
                                <Card className="relative h-[480px] mx-auto w-full max-w-sm pt-0 border-t-0 border-[rgba(241,241,241,0.2)] shadow-lg group transition-all hover:-translate-y-2 duration-1000 hover:shadow-[0_18px_20px_rgba(0,0,0,0.2)]">
                                    <img
                                        src={d.blogImage}
                                        alt={d.blogTitle}
                                        className="relative w-[380px] h-[256px] z-20 aspect-video w-full object-cover dark:brightness-40 group-hover:scale-105 transition-transform duration-1000"
                                    />
                                    <CardHeader className='h-[45%] lg:h-[40%] p-4 flex gap-3 flex-col'>
                                        <CardTitle>
                                            <h1 className='text-xl h-auto w-[80%] overflow-hidden group-hover:text-blue-700 duration-800 line-clamp-2'>{d.blogTitle}</h1>
                                        </CardTitle>
                                        <CardDescription>
                                            <p className='line-clamp-2'>{d.blogDescription}</p>
                                        </CardDescription>
                                        <div className='flex flex-col lg:flex-row justify-between w-full'>
                                            <div className='flex items-center justify-between  my-3 text-black/60 text-[14px]'>
                                                <span className='mr-3 ml-1 flex items-center gap-2'><Calendar size={16} /> 2026 M03 23</span>
                                                <span className='mr-3 ml-1 flex items-center gap-2'> <Clock size={16} /> 10 dəqiqə oxu</span>
                                            </div>
                                            <Link to={`/BlogDetail/${d.blogId}`}>
                                                <button className='py-2 px-3 flex items-center mt-auto justify-center text-sm text-black/70 gap-2 shadow rounded-lg border cursor-pointer hover:bg-blue-600 hover:text-white'>
                                                    <span>Oxu </span><ChevronRight size={18} />
                                                </button>
                                            </Link>
                                        </div>
                                    </CardHeader>
                                </Card></Link>
                        )))
                }

            </motion.div>
            <div className='my-15'>
                <Pagination>
                    <PaginationContent className='flex gap-2 sm:gap-4'>
                        <PaginationItem className='rounded-full'>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink className={`rounded-full text-bold `} href="#" isActive>1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink className=' rounded-full text-bold' href="#" >
                                2
                            </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink className={`rounded-full text-bold `} href="#">3</PaginationLink>
                        </PaginationItem>
                        <PaginationItem className='rounded-full text-gray-500'>
                            <PaginationNext className='text-gray-500' href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </div>
    )
}

export default AllTestimonials