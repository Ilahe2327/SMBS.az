import { getTrainingsById } from '@/api/trainings'
import { Calendar, Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { HiOutlineLocationMarker } from "react-icons/hi";
import { HiOutlineBriefcase } from "react-icons/hi";
import { Link, useParams } from 'react-router-dom'
import { HiOutlineDocumentText } from "react-icons/hi";
import { IoLanguage } from "react-icons/io5";
import { MdPersonOutline } from "react-icons/md";
import { PiUsersThreeBold } from "react-icons/pi";
import type { Training } from '@/types';
import { Skeleton } from '../ui/skeleton';
import { useFetch } from '@/hooks/useFetch';
function TrainingDetailCom() {
    // const [loading, setLoading] = useState(false)
    // const [data, setData] = useState<Training | null>(null)
    const { id } = useParams()
    // useEffect(() => {
    //     getTrainingsById(Number(id)).then(res => setData(res ?? null))
    // }, [id])
      const { data, error, loading } = useFetch(() => getTrainingsById(Number(id)))
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto'>
            {
                loading ? (
                    <div className='mt-20 flex flex-col gap-8'>
                        <Skeleton className='h-8 w-36 rounded-full' />
                        <div className='flex flex-col gap-4'>
                            <Skeleton className='h-12 w-3/4' />
                            <Skeleton className='h-6 w-full' />
                            <Skeleton className='h-6 w-2/3' />
                        </div>
                        <div className='grid md:grid-cols-3 grid-cols-1 gap-7 mt-10'>
                            <Skeleton className='h-24 rounded-2xl' />
                            <Skeleton className='h-24 rounded-2xl' />
                            <Skeleton className='h-24 rounded-2xl' />
                        </div>

                        {/* Aşağı hissə */}
                        <div className='flex flex-col lg:flex-row gap-10 mt-10'>
                            <div className='w-full lg:w-[65%] flex flex-col gap-7'>
                                <Skeleton className='h-48 rounded-2xl' />
                                <Skeleton className='h-48 rounded-2xl' />
                                <Skeleton className='h-48 rounded-2xl' />
                            </div>
                            <div className='w-full lg:w-[33%]'>
                                <Skeleton className='h-80 rounded-2xl' />
                            </div>
                        </div>
                    </div>
                ) :
                    (
                        <div className='mt-20'>
                            <div className='bg-gradient-to-r from-blue-700 to-green-700 text-white text-sm lg:text-md font-bold w-36 p-2  text-center rounded-full'>{data?.category}</div>
                            <div className='mt-8'>
                                <h1 className='text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-semibold font-sanfrancisco text-gray-800'>{data?.trainingTitle}</h1>
                                <p className='text-gray-500 text-lg md:text-xl my-5.5'>{data?.trainingDescription}</p>
                            </div>
                            <div className='grid md:grid-cols-3 grid-cols-1  gap-7 mt-10'>
                                <div className='flex gap-6 border shadow-xl bg-white border-gray-100 rounded-2xl p-6'>
                                    <div className='p-4.5 bg-blue-100 rounded-xl'>
                                        <Clock size={22} className='text-blue-600' />
                                    </div>
                                    <div className='flex flex-col items-start justify-center'> <p className='text-md text-gray-500'>Müddət</p>
                                        <p className='text-xl font-bold'>{data?.trainingDuration}</p></div>
                                </div>
                                <div className='flex gap-6 border shadow-xl bg-white border-gray-100 rounded-2xl p-6'>
                                    <div className='p-4.5 bg-green-100 rounded-xl'>
                                        <PiUsersThreeBold size={24} className='text-green-600' />
                                    </div>
                                    <div className='flex flex-col items-start justify-center'> <p className='text-md text-gray-500'>Qrup həcmi</p>
                                        <p className='text-xl font-bold'>{data?.trainingGroupSize}</p></div>
                                </div>
                                <div className='flex gap-6 border shadow-xl bg-white border-gray-100 rounded-2xl p-6'>
                                    <div className='p-4.5 bg-purple-100 rounded-xl'>
                                        <IoLanguage className='text-purple-600' size={24} />
                                    </div>
                                    <div className='flex flex-col items-start justify-center'> <p className='text-md text-gray-500'>Dil</p>
                                        <p className='text-xl font-bold'>{data?.trainingLanguage}</p></div>
                                </div>

                            </div>
                            {/* asagi div */}
                            <div className='flex flex-col lg:flex-row gap-10 mt-20 '>
                                {/* sol div */}
                                <div className='w-full lg:w-[65%] flex flex-col gap-7'>
                                    <div className='flex items-center gap-6 border shadow-xl bg-white border-gray-100 rounded-2xl p-10'>
                                        <div className='flex flex-col items-start justify-center gap-4'>
                                            <h2 className='text-2xl !font-sanfrancisco flex gap-4 items-center justify-center   text-gray-900' style={{
                                                fontWeight: '700'
                                            }}> <Clock color='blue' /> Təlim haqqında</h2>
                                            <p className='text-md md:text-lg text-gray-800'>{data?.trainingAbout}</p></div>
                                    </div>
                                    <div className='flex items-center gap-6 border shadow-xl bg-white border-gray-100 rounded-2xl p-10'>
                                        <div className='flex flex-col items-start justify-center gap-4'>
                                            <h2 className='text-2xl !font-sanfrancisco flex gap-4 items-center justify-center   text-gray-900' style={{
                                                fontWeight: '700'
                                            }}><HiOutlineDocumentText color='green' /> Əhatə olunan mövzular</h2>
                                            <p className='text-md md:text-lg text-gray-800'>{data?.trainingCoveredTopics}</p></div>
                                    </div>
                                    <div className='flex items-center gap-6 border shadow-xl bg-blue-50 border-gray-100 rounded-2xl p-10'>
                                        <div className='flex flex-col items-start justify-center gap-4'> <h2 className='text-2xl !font-sanfrancisco flex gap-4 items-center justify-center   text-gray-900' style={{
                                            fontWeight: '700'
                                        }}><Calendar color='blue' /> Cədvəl</h2>
                                            <p className='text-md md:text-lg text-gray-800'>{data?.trainingSchedule}</p></div>
                                    </div>

                                    <div className={`items-center gap-6 border shadow-xl bg-white border-gray-100 rounded-2xl p-10 ${data?.trainingWorkOpportunity ? 'hidden' : 'flex'}`} >
                                        <div className='flex flex-col items-start justify-center'> <h2 className='text-2xl !font-sanfrancisco flex gap-4 items-center justify-center   text-gray-900' style={{
                                            fontWeight: '700'
                                        }}><MdPersonOutline className='text-purple-600' /> Müəllim</h2>
                                            <div className='flex gap-5 mt-7'>
                                                <div className='p-5 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-2xl font-bold text-white rounded-full'>{data?.nameTitle}</div>
                                                <div className='flex flex-col gap-1 justify-center '>
                                                    <h2 className='text-2xl font-bold'>{data?.teacher}</h2>
                                                    <p className='text-lg text-gray-800'>{data?.tecrube}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='w-full lg:w-[33%] sticky top-5 h-fit mb-auto flex flex-col gap-8 border shadow-xl bg-white border-gray-100 rounded-2xl p-8'>
                                    <div className='w-full flex flex-col gap-4'>
                                        <h2 className='text-xl font-bold flex gap-2'> <HiOutlineLocationMarker size={24} color='red' /> Ünvan</h2>
                                        <p className='text-lg text-gray-600'>{data?.trainingAddress}</p>
                                    </div>
                                    <hr />
                                    <div className='w-full flex flex-col gap-4'>
                                        <h2 className='text-xl font-bold flex gap-2'><HiOutlineBriefcase size={24} color='green' /> {data?.trainingWorkOpportunity ? "İş imkanı" : "Sertifikat"}</h2>
                                        <p className={`p-2 rounded text-lg text-gray-600 ${data?.trainingWorkOpportunity ? 'bg-green-50' : 'bg-amber-50'}`}>{data?.trainingWorkOpportunity ?? data?.sertifikat}</p>
                                    </div>
                                    <hr />
                                    <div className='flex flex-col gap-4'>
                                        <Link to={'/Əlaqə'}><button className='w-full mx-auto bg-gradient-to-br from-blue-800 to-green-700 py-3.5 px-5 flex items-center mt-auto justify-center text-lg text-white gap-3 rounded-xl cursor-pointer font-semibold'>Müraciət et</button></Link>
                                        <Link to={'/Əlaqə'}><button className='w-full mx-auto bg-gradient-to-br from-blue-800 to-green-700 py-3.5 px-5 flex items-center mt-auto justify-center text-lg text-white gap-3 rounded-xl cursor-pointer font-semibold'>Proqramı yüklə</button></Link>
                                    </div>
                                </div>
                            </div>
                        </div >
                    )
            }
        </div >
    )
}

export default TrainingDetailCom