import { motion } from 'framer-motion'


function OurPolicies() {
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto pb-30'>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='text-center text-2xl md:text-4xl font-bold mt-35  text-black/90'>
                <h1>Siyasətlərimiz</h1>
            </motion.div>
            <div className='w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 mt-15'>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }} className='flex flex-col gap-4 bg-[#F9FAFB] shadow-xl p-8 rounded-3xl hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                    <div className='flex flex-col gap-7 items-start justify-center'>
                        <div className='bg-gradient-to-br from-purple-400 to-pink-500  p-4 text-2xl  rounded-xl'>
                            🔐</div>
                        <h1 className='font-bold text-2xl'>Konfidensiallıq və Məlumatların Qorunması</h1>
                    </div>
                    <div className='flex items-end flex-1'>
                        <p className='text-gray-700 mt-auto text-[17px]'>SM Business School tələbələrin şəxsi məlumatlarının qorunmasına xüsusi önəm verir. Bütün məlumatlar yalnız daxili istifadə üçün toplanır və üçüncü şəxslərlə paylaşılmır.</p>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='flex flex-col gap-4 bg-[#F9FAFB] shadow-xl p-8 rounded-3xl hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                    <div className='flex flex-col gap-7 items-start justify-between'>
                        <div className='bg-gradient-to-br from-orange-600 to-orange-400  p-4  text-2xl rounded-xl'>
                            📅</div>
                        <h1 className='font-bold text-2xl '>İştirak və Davamiyyət Siyasətimiz
                        </h1>
                    </div>
                    <div className='flex items-end flex-1'>
                        <p className='text-gray-700 mt-auto text-[17px]'>SM Business School-da dərslərdə müntəzəm iştirak tələbələrin uğurlu nəticə əldə etməsi üçün vacib şərtdir. Davamiyyət qaydalarına əməl etmək məsuliyyətinizdir.</p>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='flex flex-col gap-4 bg-[#F9FAFB] shadow-xl p-8 rounded-3xl hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                    <div className='flex flex-col gap-7 items-start justify-center'>
                        <div className='bg-gradient-to-br from-green-600 to-green-400  p-4 text-2xl rounded-xl'>
                            💳</div>
                        <h1 className='font-bold text-2xl'>Ödəniş və Geri Ödəniş Siyasətimiz</h1>
                    </div>
                    <div className='flex items-end flex-1'>
                        <p className='text-gray-700 mt-auto text-[17px]'>Təhsil haqları rəsmi qaydada müəyyən edilir və əvvəlcədən elan olunur. Tələbələr üçün hissə-hissə ödəniş imkanı mövcuddur.</p>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='flex flex-col gap-4 bg-[#F9FAFB] shadow-xl p-8 rounded-3xl hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                    <div className='flex flex-col gap-7 items-start justify-center'>
                        <div className='bg-gradient-to-br from-green-400 to-green-600  p-4 text-2xl rounded-xl'>
                            📊</div>
                        <h1 className='font-bold text-2xl'>Qiymətləndirmə və İmtahan Siyasəti+</h1>
                    </div>
                    <div className='flex items-end flex-1'>
                        <p className='text-gray-700 mt-auto text-[17px]'>Qiymətləndirmə prosesi əvvəlcədən müəyyən olunmuş meyarlar əsasında aparılır və tələbələrə şəffaf şəkildə təqdim olunur.</p>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='flex flex-col gap-4 bg-[#F9FAFB] shadow-xl p-8 rounded-3xl hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                    <div className='flex flex-col gap-7 items-start justify-center'>
                        <div className='bg-gradient-to-br from-purple-800 to-purple-400  p-4 text-2xl rounded-xl'>
                            ⚖️</div>
                        <h1 className='font-bold text-2xl'>Tələbə Davranışı və Etika</h1>
                    </div>
                    <div className='flex items-end flex-1'>
                        <p className='text-gray-700 mt-auto text-[17px]'>SM Business School-da tələbələrdən peşəkar davranış, qarşılıqlı hörmət və etik prinsiplərə riayət gözlənilir. Diskriminasiyaya və plagiat halları yolverilməzdir.</p>
                    </div>
                </motion.div>
                <motion.div 
                 initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                 className='flex flex-col gap-4 bg-[#F9FAFB] shadow-xl p-8 rounded-3xl hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                    <div className='flex flex-col gap-7 items-start justify-center'>
                        <div className='bg-gradient-to-br from-blue-300 to-blue-500  p-4 text-2xl rounded-xl'>
                            🎓</div>
                        <h1 className='font-bold text-2xl'>Təhsil və Akademik Siyasətimiz</h1>
                    </div>
                    <div className='flex items-end flex-1'>
                        <p className='text-gray-700 mt-auto text-[17px]'>SM Business School-da tədris proqramları real iş praktikası əsasında hazırlanır və əmək bazarının tələblərinə uyğun şəkildə daim yenilənir.</p>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default OurPolicies