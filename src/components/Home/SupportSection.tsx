import React, { useState } from 'react'
import { motion } from 'framer-motion'

function SupportSection() {
    const [phone, setPhone] = useState<string>('')
    const [error, setError] = useState<string>('')
    const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/[^0-9+]/g, '')
        setPhone(value)
        if (value.length < 7 || value.length > 15) {
            setError('Telefon nömrəsi yalnız rəqəmlərdən ibarət olmalıdır (7-15 rəqəm)')
        } else {
            setError('')
        }
    }
    return (
        <div>
            <div className='w-[100%] max-w-[1280px] px-6 mx-auto flex flex-col md:flex-row  mt-30'>
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='w-full md:w-3/7 mr-10 h-auto justify-center flex flex-col gap-5'>
                    <div className='flex flex-col gap-7 p-6 sm:p-8'>
                        <div className='font-black space-y-6'>
                            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.2]'>Suallarınız varsa, <span className=' bg-gradient-to-r from-blue-800 to-green-400 bg-clip-text text-transparent font-extrabold'>biz buradayıq!</span></h1>

                        </div>
                        <p className='sm:text-lg md:text-xl lg:text-2xl text-gray-500 font-light'>Başlamağa tərəddüd edirsiniz? İndi əlaqə saxlayın və sizə doğru istiqaməti göstərək!</p>
                        <div className='flex justify-between gap-3 text-gray-500 '>
                            <span>24/7 Dəstək</span>
                            <span>Pulsuz Məsləhət</span>
                            <span>Sürətli Cavab</span>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='w-full sm:max-w-full md:max-w-[60%] md:w-4/7 border-[rgba(226,232,240,0.4)] shadow-xl p-8 rounded-2xl'>
                    {/* left */}
                    <form className="w-full  bg-white p-6 sm:p-8 rounded-2xl shadow-lg space-y-6">
                        <div className="flex flex-col">
                            <label className="text-gray-700 font-medium mb-1">Ad və soyad</label>
                            <input type="text" placeholder="Adınızı daxil edin" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>

                        <div className="flex flex-col">
                            <label className="text-gray-700 font-medium mb-1">Telefon nömrəsi</label>
                            <input onChange={handlePhone} type="tel" value={phone} placeholder="Telefon nömrənizi daxil edin" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"></input>
                            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                        </div>

                        <div className="flex flex-col">
                            <label className="text-gray-700 font-medium mb-2">Müraciət formanız</label>
                            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                                <label className="flex items-center gap-2">
                                    <input type="radio" name="type" value="fərdi" className="accent-blue-500"></input>
                                    Fərdi
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="radio" name="type" value="korporativ" className="accent-blue-500"></input>
                                    Korporativ
                                </label>
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-gray-700 font-medium mb-1">Emaili daxil edin</label>
                            <input type="email" placeholder="Emailinizi daxil edin" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"></input>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-gray-700 font-medium mb-1">Müraciət etmək istədiyiniz təlim və ya xidmət *</label>
                            <select className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="">Seçin</option>
                                <option value="Vergi uçotu(Vergi məcəlləsi)">
                                    Vergi uçotu(Vergi məcəlləsi)
                                </option>
                                <option value="Vergi bəyannamələri">Vergi bəyannamələri</option>
                                <option value="Əməliyyatçı mühasib-1C proqramı">
                                    Əməliyyatçı mühasib-1C proqramı
                                </option>
                                <option value="İnsan Resursları(HR) və əməkhaqqı">
                                    İnsan Resursları(HR) və əməkhaqqı
                                </option>
                                <option value="Əməkhaqqı təlimləri">Əməkhaqqı təlimləri</option>
                            </select>
                        </div>

                        <button type='submit' className='w-full bg-gradient-to-br from-blue-800 to-green-600 py-3 px-7 flex items-center justify-center text-md text-white gap-2 rounded-lg cursor-pointer font-bold hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                            <span>Müraciət edin</span>
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    )
}


export default SupportSection