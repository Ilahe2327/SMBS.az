import { motion } from 'framer-motion'

function CTASection() {

    return (

        <div className='w-[100%] max-w-[1280px] px-6 mx-auto h-auto mt-40 mb-25'>
            <div className='w-full flex flex-col p-7 gap-5 text-white text-3xl  rounded-2xl shadow-2xl' style={{
                background: 'linear-gradient(140deg,rgba(28, 49, 94, 1) 23%, rgba(27, 56, 140, 1) 49%, rgba(28, 49, 94, 1) 76%, rgba(28, 49, 94, 1) 100%'
            }}>
                <motion.div
                    initial={{ opacity: 0, y:40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='md:w-2/3 mx-auto p-5 gap-5 flex flex-col text-center items-center '>
                    <h1 data-aos='fade-down' className='text-xl sm:text-2xl md:text-3xl'>Karyera hədəflərinizə indi başlayın</h1>
                    <p className='text-sm sm:text-base md:text-lg max-w-md sm:max-w-xl md:max-w-2xl'>Qısa müddətdə ölçülə bilən nəticələr üçün proqramlarımızdan faydalanın. Mentor dəstəyi və real layihələrlə dəstəklənən yol xəritəsi.</p>
                    <button className='text-lg bg-white/20 hover:bg-white/30 rounded-full px-6 py-3 sm:px-8 sm:py-4 mt-5 text-base sm:text-lg cursor-pointer'>Kurslara qoşul</button>
                </motion.div>
            </div>
        </div>

    )
}

export default CTASection