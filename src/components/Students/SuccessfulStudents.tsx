import { getStudents } from '@/api/studens'
// import type { Student } from '@/data/students'
import { useFetch } from '@/hooks/useFetch'
// import { useEffect, useState } from 'react'

function SuccessfulStudents() {
    // const [students, setStudents] = useState<Student[] | null>(null)
    // useEffect(() => {
    //     getStudents().then(res=>setStudents(res ?? null))
    // }, [])
    const { data, error, loading } = useFetch(getStudents)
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
                            data && data.map((s,index) => (
                                <tr key={index} className='hover:bg-muted/50 transition font-sanfrancisco text-slate-700'>
                                    <td className="px-4 py-3 font-medium">{index + 1}</td>
                                    <td className='px-4 py-3 '>{s.studentNameAndSurname}</td>
                                    <td className='px-4 py-3 '>{s.studentCertificateNumber}</td>
                                    <td className='px-4 py-3'>{s.studentCertificateType}</td>
                                    <td className='px-4 py-3'>{s.studentCertificateTraining}</td>
                                    <td className='px-4 py-3'>{s.studentTrainingTime}</td>
                                    <td className='px-4 py-3'>{s.studentCertificateGivingTime}</td>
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