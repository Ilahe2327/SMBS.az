import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { postProgramDownloading } from '@/api/programDownloading'
import type { ProgramDownloading } from '@/types'
import { usePost } from '@/hooks/usePost'

function BrochureSection() {
    const [error, setError] = useState<string>('')

    const [formData, setFormData] = useState<ProgramDownloading>({
        programDownloadingName: '',
        programDownloadingSurname: '',
        programDownloadingEmail: '',
        programDownloadingBrochureTitle: '',
        programDownloadingPhoneNumber: ''
    })
    const { submit, loading, success } = usePost(postProgramDownloading)
    const handleSubmit = () => {
        console.log('handleSubmit işlədi')
        if (formData.programDownloadingPhoneNumber.length < 7 || formData.programDownloadingPhoneNumber.length > 15) {
            setError('Telefon nömrəsi yalnız rəqəmlərdən ibarət olmalıdır (7-15 rəqəm)')
        } else {
            setError('')
            submit(formData)
        }

    }


    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto my-20'>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='w-full flex items-center justify-center text-4xl font-bold text-black/90 mt-30 mb-10'>
                <h1>Təlim proqramlarını yüklə</h1>
            </motion.div>
            <div className='w-full flex md:flex-row flex-col gap-5 '>
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='md:w-3/5 w-full border-[rgba(226,232,240,0.4)] shadow-xl p-8 rounded-2xl'>
                    {/* left */}
                    <form action="" className='w-full flex flex-col gap-5'>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="name" className='text-gray-900'>Adınız</label>
                            <input value={formData.programDownloadingName} onChange={(e) => setFormData(prev => ({ ...prev, programDownloadingName: e.target.value }))} type="text" required name="" id="name" placeholder='Adınızı daxil edin' className='w-full border border-gray-300 border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="lastname" className='text-gray-900'>Soyadınız</label>
                            <input value={formData.programDownloadingSurname} onChange={(e) => setFormData(prev => ({ ...prev, programDownloadingSurname: e.target.value }))} type="text" required name="" id="lastname" placeholder='Soyadınızı daxil edin' className='w-full border border-gray-300 border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="email" className='text-gray-900'>E-poçt (Email)</label>
                            <input value={formData.programDownloadingEmail} onChange={(e) => setFormData(prev => ({ ...prev, programDownloadingEmail: e.target.value }))} type="email" required name="" id="email" placeholder='E-poçtunuzu daxil edin' className='w-full border border-gray-300 border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="name" className='text-gray-900'>Broşurun adı</label>
                            <input value={formData.programDownloadingBrochureTitle} onChange={(e) => setFormData(prev => ({ ...prev, programDownloadingBrochureTitle: e.target.value }))} type="text" required name="" id="name" placeholder='Adınızı daxil edin' className='w-full border border-gray-300 border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="name" className='text-gray-900'>Telefon nömrəsi
                            </label>
                            <input value={formData.programDownloadingPhoneNumber} onChange={(e) => setFormData(prev => ({ ...prev, programDownloadingPhoneNumber: e.target.value }))} type="tel" required name="" id="name" placeholder='Telefon nömrənizi daxil edin' className={`w-full border border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2 ${error ? 'border-red-400 border' : 'border-gray-300 '}`} />
                            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                        </div>
                        <div>
                            <button onClick={handleSubmit} type='button' className='bg-gradient-to-br from-blue-800 to-green-600 py-3 px-6 flex items-center justify-center text-[15px] font-semibold text-white gap-2 rounded-lg cursor-pointer hover:scale-105 transition-all duration-500 hover:shadow-blue-200 hover:shadow-xl'>
                                <span>Göndər</span>
                            </button>
                        </div>
                    </form>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='w-full md:w-2/5 text-2xl md:text-3xl text-center hidden  sm:flex items-center rounded-2xl' style={{
                        background: 'linear-gradient(140deg,rgba(28, 49, 94, 1) 23%, rgba(27, 56, 140, 1) 49%, rgba(28, 49, 94, 1) 76%, rgba(28, 49, 94, 1) 100%'
                    }}>
                    <h1 className='w-full text-white font-bold'>SMBusiness</h1>
                </motion.div>
            </div>
        </div>
    )
}

export default BrochureSection