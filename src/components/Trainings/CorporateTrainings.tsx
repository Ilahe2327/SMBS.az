import React from 'react'

function CorporateTrainings() {
    return (
        <div className='w-[100%] max-w-[1280px] px-7 mx-auto'>
            <div className='flex flex-col bg-white/90 w-full p-7 my-15 shadow-2xl items-center rounded-3xl'>
                <div className='flex flex-col gap-4 mt-4 items-center justify-center'>
                    <h1 className='text-2xl lg:text-3xl font-semibold text-gray-800'>Korporativ təlimlərimiz </h1>
                    <p className='text-md lg:text-lg text-gray-500 w-full mx-auto text-center'>Şirkətinizin ehtiyaclarına uyğun xüsusi hazırlanmış təlim proqramları</p>
                </div>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10 px-10'>
                    <div className='gap-3 grid grid-cols-9 '>
                        <div className='col-span-1 justify-center items-center'>
                            <div className='p-3.5 bg-gradient-to-br from-blue-800 to-blue-500 rounded-full text-white text-center font-extrabold shadow-2xl'>1</div>
                            <p className='border-l-2 border-blue-600 h-[80px] w-0 border-0 ml-6 mt-3'></p>
                        </div>
                        <div className='col-span-8 flex flex-col gap-3'>
                            <p className='text-blue-500 text-lg font-semibold ml-2'>1-ci mərhələ</p>
                            <p className='font-bold text-xl ml-2'>Təşkilatın ehtiyaclarının qiymətləndirilməsi</p>
                            <div className='p-5 bg-blue-50 border-l-4 border-blue-700 rounded-2xl'>
                                İlk mərhələdə müəssisənizin mövcud vəziyyəti, insan resurslarının inkişaf səviyyəsi və strateji hədəfləri təhlil olunur. Bu mərhələdə həm rəhbərlik, həm də əməkdaşlarla görüşlər keçirilir.
                            </div>
                            <div className='text-[14px] flex gap-3'>
                                <p className='px-3 py-1 bg-blue-50 text-blue-600 rounded-3xl'>Təhlil</p>
                                <p className='px-3 py-1 bg-green-100 text-purple-500 rounded-3xl'>Görüşlər</p>
                                <p className='px-3 py-1 bg-purple-100 text-purple-700 rounded-3xl'>Qiymətləndirmə</p>
                            </div>
                        </div>
                    </div>
                    <div className='gap-3 grid grid-cols-9 '>
                        <div className='col-span-1 justify-center items-center'>
                            <div className='p-3.5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full text-white text-center font-extrabold shadow-2xl'>2</div>
                        </div>
                        <div className='col-span-8 flex flex-col gap-3'>
                            <p className='text-green-500 text-lg font-semibold ml-2'>2-ci mərhələ</p>
                            <p className='font-bold text-xl ml-2'>Fərdiləşdirilmiş təlim paketi hazırlanması</p>
                            <div className='p-5 bg-green-50 border-l-4 border-green-700 rounded-2xl'>
                                Qiymətləndirmə nəticələrinə əsaslanaraq, təşkilatın xüsusi ehtiyaclarına uyğun təlim mövzuları, müddəti və formatı müəyyən edilir. Praktiki məşğələlər və real iş nümunələri ilə zənginləşdirilir.
                            </div>
                            <div className='text-[14px] flex gap-3'>
                                <p className='px-3 py-1 bg-green-200 text-green-600 rounded-3xl'>Fərdiləşdirmə</p>
                                <p className='px-3 py-1 bg-green-100 text-green-800 rounded-3xl'>Praktika</p>
                                <p className='px-3 py-1 bg-green-200 text-green-700 rounded-3xl'>Real nümunələr</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CorporateTrainings