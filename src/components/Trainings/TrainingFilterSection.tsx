import React, { useState } from 'react'
import Breadcrumb from '../ui/Breadcrumb'
import { Check, ChevronRight } from 'lucide-react'
import { FaFilter } from "react-icons/fa6";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
function TrainingFilterSection() {
    const [selectedFilters, setSelectedFilters] = useState({
        programName: '',
        duration: '',
        format: '',
        price: ''
    })
    const handleFilter = () => {
        console.log(selectedFilters)
    }

    const handleReset = () => {
        setSelectedFilters({ programName: '', duration: '', format: '', price: '' })
    }
    const programNames = [
        { value: "vergi-ucotu", label: "Vergi uçotu(Vergi məcəlləsi)" },
        { value: "vergi-beyannameleri", label: "Vergi bəyannamələri" },
        { value: "emeliyyatci-muhasib", label: "Əməliyyatçı mühasib-1C proqramı" },
        { value: "insan-resurslari", label: "İnsan Resursları(HR) və əməkhaqqı" },
        { value: "emekhaqqı-telimleri", label: "Əməkhaqqı təlimləri" },
    ]

    const durations = [
        { value: "1-ay", label: "1 ay" },
        { value: "6-hefte", label: "6 həftə" },
        { value: "2-ay", label: "2 ay" },
        { value: "3-ay", label: "3 ay" },
        { value: "6-ay", label: "6 ay" },
    ]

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
            <div className='mt-10'>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900 text-white font-semibold font-heading shadow-lg hover:opacity-90 transition-all duration-300 cursor-pointer">
                    <FaFilter size={18} className='text-white' />
                    Filterləri göstər
                </button>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <p className="font-medium text-slate-700">Seçilmiş filterlər:</p>
                    <div id="filtersSection" className="flex flex-wrap gap-2 bg-gray-50 border border-slate-200 p-3 rounded-xl shadow-sm min-h-[40px] items-center"><p>Heç bir filtr seçilməyib.</p></div>
                </div>
            </div>
            <div className='flex flex-col gap-6 mt-15 items-center justify-center'>
                <h1 className='text-xl sm:text-3xl lg:text-4xl font-semibold text-gray-800'>Öz proqramını tap </h1>
                <p className='text-lg lg:text-xl text-gray-500 w-full sm:w-[50%] mx-auto text-center'>Sizə ən uyğun təlim proqramını tapmaq üçün filtrlərə uyğun seçim edin</p>
            </div>
            <div className='flex flex-col bg-white/90 w-full p-10 my-15 shadow-2xl items-center rounded-3xl'>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  items-center justify-between gap-10 '>
                    <div>
                        <p className='text-[13px] text-gray-700 font-bold mb-3 px-2'>Proqramın adı</p>
                        <Select onValueChange={(val) => setSelectedFilters(prev => ({ ...prev, programName: val }))}>
                            <SelectTrigger className="w-full bg-gray-100 border-gray-200 p-5">
                                <SelectValue placeholder="Vergi uçotu(Vergi məcəlləsi)" />
                            </SelectTrigger>
                            <SelectContent className='mt-10'>
                                {programNames.map(item => (
                                    <SelectItem key={item.value} value={item.value} className="w-full px-5 py-2 border-gray-200 ">
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <p className='text-[13px] text-gray-700 font-bold mb-3 px-2'>Proqramın müddəti</p>
                        <Select onValueChange={(val) => setSelectedFilters(prev => ({ ...prev, durations: val }))}>
                            <SelectTrigger className="w-full bg-gray-100 border-gray-200 p-5">
                                <SelectValue placeholder="Seçin" />
                            </SelectTrigger>
                            <SelectContent className='mt-10'>
                                {durations.map(item => (
                                    <SelectItem key={item.value} value={item.value} className="w-full px-5 py-2 border-gray-200 ">
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <p className='text-[13px] text-gray-700 font-bold mb-3 px-2'>Proqramın forması</p>
                        <Select onValueChange={(val) => setSelectedFilters(prev => ({ ...prev, formats: val }))}>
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
                        <Select onValueChange={(val) => setSelectedFilters(prev => ({ ...prev, prices: val }))}>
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