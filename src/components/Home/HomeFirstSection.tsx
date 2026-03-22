import React from 'react'
import mainImage from '../../assets/HomeMainImage.png'
function HomeFirstSection() {
    return (
        <div className='w-full relative px-4 py-17' style={{
            backgroundImage: `url(${mainImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}>
            {/* #E7EEFF */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            <div className='z-10 relative max-w-7xl mx-auto h-full flex flex-col items-center justify-center gap-5 '>
                <h1 className='font-mazzard text-7xl text-center text-white font-bold leading-tight'>
                    Gələcəyinizi zirvəyə daşıyın
                </h1>
                <h3 className='font-mazzard text-6xl text-center text-white font-bold leading-tight'>fərdi və korporativ təlimlərlə</h3>
                <p className=' text-2xl w-2/3 px-20 mx-auto text-center text-white leading-tight'>Müasir texnologiyalar və peşəkar təlimçilərimizlə bacarıqlarınızı inkişaf etdirin və uğur yolunda irəliləyin</p>
                <button className='bg-gradient-to-r from-blue-700 to-green-700 py-4 px-5 mt-4 flex items-center justify-center text-lg text-white font-bold gap-3 rounded-4xl cursor-pointer'>
                    <span>Öz proqramını tap</span>
                </button>
            </div>

        </div>
    )
}

export default HomeFirstSection