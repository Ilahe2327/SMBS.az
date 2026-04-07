import { getCareerAdvice } from '@/api/careerAdvice'
import { useEffect, useState } from 'react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import type { CareerAdvice } from '@/types'
import { Skeleton } from '../ui/skeleton'
import { useFetch } from '@/hooks/useFetch'
import NotFoundPage from '@/pages/NotFoundPage'

function CareerAdviceSection() {
    // const [loading, setLoading] = useState(true)
    // const [data, setData] = useState<CareerAdvice[] | null>(null)
    // useEffect(() => {
    //     getCareerAdvice().then(res => setData(res ?? null))
    // }, [])
    const { data, error, loading } = useFetch(getCareerAdvice)
    if (error) {
        return <NotFoundPage />
    } else {
        return (
            <div className='w-full max-w-[1280px] mx-auto'>
                <Accordion type="single" collapsible defaultValue="1" className='p-5 flex gap-3 my-15'>
                    {
                        loading ? (
                            Array.from({ length: data?.length || 4 }).map((_, i) => (
                                <div key={i} className='border my-3 shadow-xl rounded-xl border-gray-50 p-5 w-full'>
                                    <Skeleton className='h-10 w-3/4' /> {/* trigger */}
                                </div>
                            ))
                        ) : (
                            data && data.map((d, index) => (
                                <AccordionItem key={index} value={String(d.id)} className='border shadow-2xl rounded-xl border-gray-200 font-medium'>
                                    <AccordionTrigger iconClassName="!text-black" className={`text-lg md:text-xl rounded-0 p-5 text-black ${index === 0 ? 'bg-[#DFECFF]' : 'bg-[#E2FDEB]'} `}>{d.title}</AccordionTrigger>
                                    <AccordionContent className='text-black ml-5 p-5 h-auto text-slate-700'>
                                        <p className='text-sm sm:text-[17px] font-medium'>
                                            {d?.description}
                                        </p>
                                        <br />
                                        <p className='text-[15px]'>{d.content}</p>
                                        <br />
                                        {/* {
                                        item.tips && item.tips.map((tip, index) => (
                                            <div key={tip.id}>
                                                <h3 className='font-bold  text-xl pt-2'>{index + 1}. {tip.title}</h3>
                                                <p className='text-[17px] font-body  pt-3'>{tip.content}</p>
                                                <ul className='pl-6 ' style={{
                                                    listStyle: 'inherit'
                                                }}>
                                                    {
                                                        tip.items && tip.items.map((tipItem, index) => (
                                                            <li key={index} className='p-1 font-body'>{tipItem}</li>
                                                        ))
                                                    }
                                                </ul>
                                                <p className='font-medium text-[15px] py-3'>{tip.note}</p>
                                            </div>
                                        ))
                                    } */}
                                        {/* <h3 className='font-bold  text-[15px] py-2'>{item.lastContent}</h3>
                                    <ul className='pl-6 ' style={{
                                        listStyle: 'inherit'
                                    }}>
                                        {item.lastitems && item.lastitems.map((tip, index) => (
                                            <li key={index} className='p-1 font-body'>{tip}</li>
                                        ))}
                                    </ul>
                                    <p className='py-2'>{item.note}</p> */}
                                    </AccordionContent>
                                </AccordionItem>
                            )))
                    }
                </Accordion>

            </div>
        )
    }
}

export default CareerAdviceSection