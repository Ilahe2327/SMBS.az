import { useState } from 'react'
import Breadcrumb from '../ui/Breadcrumb'
import { FaFilter } from "react-icons/fa6";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { getTrainings } from '@/api/trainings';
import { useFetch } from '@/hooks/useFetch';
import type { Filters } from '@/pages/Trainings';

interface setSelectedFiltersProps {
    setSelectedFilters: (filters: Filters) => void
}

function TrainingFilterSection({ setSelectedFilters }: setSelectedFiltersProps) {

    const { data } = useFetch(getTrainings)
    const uniqueDurations = [...new Set(data?.map(item => item.trainingDuration))];

    const [tempFilters, setTempFilters] = useState({
        programName: '',
        duration: '',
        format: '',
        price: ''
    })

    // buttona klikdə əsl filterə ver
    const handleFilter = () => {
        setSelectedFilters(tempFilters)
    }

    const handleReset = () => {
        setTempFilters({ programName: '', duration: '', format: '', price: '' })
        setSelectedFilters({ programName: '', duration: '', format: '', price: '' })
    }

    const formats = [
        { value: "eyani", label: "Əyani" },
        { value: "onlayn", label: "Onlayn" },
        { value: "hibrid", label: "Hibrid" },
    ]

    const prices = [
        { value: "50", label: "50₼" },
        { value: "100", label: "100₼" },
        { value: "150", label: "150₼" },
        { value: "200", label: "200₼" },
        { value: "250", label: "250₼" },
        { value: "300", label: "300₼" },
        { value: "350", label: "350₼" },
        { value: "450", label: "450₼" },
        { value: "500", label: "500₼" },
    ]

    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto mb-30'>
            <div className='pt-15'>
                <Breadcrumb />
            </div>
            <div className='flex flex-col gap-6 mt-15 items-center justify-center'>
                <h1 className='text-xl sm:text-3xl lg:text-4xl font-semibold text-gray-800'>Öz proqramını tap </h1>
                <p className='text-lg lg:text-xl text-gray-500 w-full sm:w-[50%] mx-auto text-center'>Sizə ən uyğun təlim proqramını tapmaq üçün filtrlərə uyğun seçim edin</p>
            </div>
            <div className='flex flex-col bg-white/90 w-full p-10 my-15 shadow-2xl items-center rounded-3xl'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  items-center justify-between gap-10 '>
                    <div>
                        <p className='text-[13px] text-gray-700 font-bold mb-3 px-2'>Proqramın adı</p>
                        <Select value={tempFilters.programName} onValueChange={(val) => setTempFilters(prev => ({ ...prev, programName: val }))}>
                            <SelectTrigger className="w-full bg-gray-100 border-gray-200 p-5">
                                <SelectValue placeholder="Seçin" />
                            </SelectTrigger>
                            <SelectContent className='mt-10'>
                                {data?.map(item => (
                                    <SelectItem key={item.trainingId} value={item.trainingTitle} className="w-full px-5 py-2 border-gray-200 ">
                                        {item.trainingTitle}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <p className='text-[13px] text-gray-700 font-bold mb-3 px-2'>Proqramın müddəti</p>
                        <Select value={tempFilters.duration} onValueChange={(val) => setTempFilters(prev => ({ ...prev, durations: val }))}>
                            <SelectTrigger className="w-full bg-gray-100 border-gray-200 p-5">
                                <SelectValue placeholder="Seçin" />
                            </SelectTrigger>
                            <SelectContent className='mt-10'>
                                {
                                    uniqueDurations.map((duration, index) => (
                                        <SelectItem key={index} value={duration} className="w-full px-5 py-2 border-gray-200 ">
                                            <div>{duration}</div>
                                        </SelectItem>
                                    ))
                                }
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <p className='text-[13px] text-gray-700 font-bold mb-3 px-2'>Proqramın forması</p>
                        <Select value={tempFilters.format} onValueChange={(val) => setTempFilters(prev => ({ ...prev, formats: val }))}>
                            <SelectTrigger className="w-full bg-gray-100 border-gray-200 p-5">
                                <SelectValue placeholder="Seçin" />
                            </SelectTrigger>
                            <SelectContent className='mt-10'>
                                {formats.map(item => (
                                    <SelectItem key={item.value} value={item.value} className="w-full px-5 py-2 border-gray-200 ">
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <p className='text-[13px] text-gray-700 font-bold mb-3 px-2'>Proqramın qiyməti (AZN)</p>
                        <Select value={tempFilters.price} onValueChange={(val) => setTempFilters(prev => ({ ...prev, prices: val }))}>
                            <SelectTrigger className="w-full bg-gray-100 border-gray-200 p-5">
                                <SelectValue placeholder="Seçin" />
                            </SelectTrigger>
                            <SelectContent className='mt-10'>
                                {prices.map(item => (
                                    <SelectItem key={item.value} value={item.value} className="w-full px-5 py-2 border-gray-200 ">
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className='flex w-full sm:flex-row flex-col justify-center sm:gap-7 gap-2 mt-8'>
                    <button className='bg-gradient-to-br from-blue-800 to-green-700 w-full sm:w-auto py-3 px-6 mt-4 flex items-center justify-center text-[13px] text-white font-bold gap-3 rounded-full cursor-pointer hover:scale-110 duration-500 hover:shadow-[2px_2px_3px_#005EC6 hover:from-blue-700 hover:to-green-800' onClick={handleFilter}>Doğru proqramı tap</button>
                    <button className='border-gray-400 border py-3 px-6 mt-4 w-full sm:w-auto flex items-center justify-center text-[15px] text-black/70 font-bold gap-3 rounded-full cursor-pointer group hover:scale-105 duration-500' onClick={handleReset}>Sıfırla</button>
                </div>
            </div>
        </div>
    )
}
export default TrainingFilterSection