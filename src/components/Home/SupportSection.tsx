import React, { useState } from 'react'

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
            <div className='w-[80%] mx-auto flex mt-30'>
                <div className='w-3/7 mr-10 h-auto justify-center flex flex-col gap-5'>
                    <div className=' w-[90%]  flex flex-col gap-7'>
                        <div className='font-black'>
                            <h1 className='text-6xl leading-[1.2]'>Suallarınız varsa, <span className='text-6xl bg-gradient-to-r from-blue-800 to-green-400 bg-clip-text text-transparent font-extrabold'>biz buradayıq!</span></h1>

                        </div>
                        <p className='text-2xl text-gray-500 font-light'>Başlamağa tərəddüd edirsiniz? İndi əlaqə saxlayın və sizə doğru istiqaməti göstərək!</p>
                        <div className='flex justify-between gap-3 text-gray-500 '>
                            <span>24/7 Dəstək</span>
                            <span>Pulsuz Məsləhət</span>
                            <span>Sürətli Cavab</span>
                        </div>
                    </div>
                </div>
                <div className='w-4/7 border-[rgba(226,232,240,0.4)] shadow-xl p-8 rounded-2xl'>
                    {/* left */}
                    <form action="" className='w-full flex flex-col gap-5'>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="name" className='text-gray-900'>Adınız</label>
                            <input type="text" required name="" id="name" placeholder='Adınızı daxil edin' className='w-full border border-gray-300 border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="lastname" className='text-gray-900'>Soyadınız</label>
                            <input type="text" required name="" id="lastname" placeholder='Soyadınızı daxil edin' className='w-full border border-gray-300 border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="email" className='text-gray-900'>E-poçt (Email)</label>
                            <input type="email" required name="" id="email" placeholder='E-poçtunuzu daxil edin' className='w-full border border-gray-300 border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="name" className='text-gray-900'>Broşurun adı</label>
                            <input type="text" required name="" id="name" placeholder='Adınızı daxil edin' className='w-full border border-gray-300 border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2' />
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="name" className='text-gray-900'>Telefon nömrəsi
                            </label>
                            <input type="tel" value={phone} onChange={handlePhone} required name="" id="name" placeholder='Telefon nömrənizi daxil edin' className={`w-full border border-gray-300 focus:border-blue-500 focus:border-2 outline-none rounded-md p-2 ${error ? 'border-red-400 border' : 'border-gray-300 '}`} />
                            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                        </div>
                        <div className='w-full'>
                            <button type='submit' className='w-full bg-gradient-to-br from-blue-800 to-green-600 py-3 px-7 flex items-center justify-center text-md text-white gap-2 rounded-lg cursor-pointer font-bold hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                                <span>Müraciət edin</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default SupportSection