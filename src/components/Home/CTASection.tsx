import React from 'react'

function CTASection() {
    return (

        <div className='w-[75%] mx-auto h-auto mt-40'>
            <div className='w-full flex flex-col p-7 gap-5 text-white text-3xl  rounded-2xl' style={{
                background: 'linear-gradient(140deg,rgba(28, 49, 94, 1) 23%, rgba(27, 56, 140, 1) 49%, rgba(28, 49, 94, 1) 76%, rgba(28, 49, 94, 1) 100%'
            }}>
                <div className='w-2/3 mx-auto p-5 gap-5 flex flex-col text-center items-center '>
                    <h1 className='text-3xl'>Karyera hədəflərinizə indi başlayın</h1>
                    <p className='text-lg'>Qısa müddətdə ölçülə bilən nəticələr üçün proqramlarımızdan faydalanın. Mentor dəstəyi və real layihələrlə dəstəklənən yol xəritəsi.</p>
                    <button className='text-lg bg-white/20 hover:bg-white/30 rounded-full px-9 py-4 mt-5 cursor-pointer'>Kurslara qoşul</button>
                </div>
            </div>
        </div>

    )
}

export default CTASection