import { getStudents } from '@/api/studens'
import type { Student } from '@/data/students'
import React, { useEffect, useState } from 'react'
// import {
//     Table,
//     TableBody,
//     TableCaption,
//     TableCell,
//     TableHead,
//     TableHeader,
//     TableRow,
// } from "@/components/ui/table"
function SuccessfulStudents() {
    const [students, setStudents] = useState<Student[] | null>(null)
    useEffect(() => {
        getStudents().then(setStudents)
    }, [])
    return (
        <div className='mb-10'>
            <div className='flex flex-col gap-3 justify-center items-center py-15'>
                <h1 className='text-3xl lg:text-4xl text-gray-900 font-bold text-center'>Uğurlu Tələbələrimiz</h1>
                <p className='text-[20px] w-full lg:w-[60%] text-gray-600  text-center'>Təlimlərimizi müvəffəqiyyətlə tamamlayaraq sertifikat qazanan professional tələbələrimiz</p>
            </div>
            <div className='overflow-x-auto lg:overflow-x-hidden'>
                <table className='w-full mx-auto border-collapse bg-white rounded-2xl shadow-xl overflow-hidden'>
                    <thead className='bg-gradient-to-br from-slate-800 via-blue-900 to-slate-900 font-sanfrancisco text-white text-sm md:text-base'>
                        <tr>
                            <th className="px-4 py-3  text-left font-sanfrancisco">№</th>
                            <th className='px-4 py-3  text-left'>Tələbənin adı və soyadı</th>
                            <th className='px-4 py-3 text-left'>Sertifikat nömrəsi</th>
                            <th className="px-4 py-3  text-left">Sertifikat tipi</th>
                            <th className="px-4 py-3 text-left">Sertifikat aldığı təlim</th>
                            <th className="px-4 py-3 text-left">Təlimin vaxtı</th>
                            <th className="px-4 py-3 text-left">Verilmə tarixi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            students && students.map((s) => (
                                <tr key={s.id} className='hover:bg-muted/50 transition font-sanfrancisco text-slate-700'>
                                    <td className="px-4 py-3 font-medium">{s.id}</td>
                                    <td className='px-4 py-3 '>{s.name}</td>
                                    <td className='px-4 py-3 '>{s.certificateNumber}</td>
                                    <td className='px-4 py-3'>{s.certificateType}</td>
                                    <td className='px-4 py-3'>{s.training}</td>
                                    <td className='px-4 py-3'>{s.trainingPeriod}</td>
                                    <td className='px-4 py-3'>{s.issueDate}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default SuccessfulStudents