import mainImage from '../../assets/HomeMainImage.png'
import { Link } from 'react-router-dom'
import { motion } from "framer-motion"
function HomeFirstSection() {
    return (
        <div className='w-full relative px-4 sm:px-6 py-16 sm:py-20 overflow-hidden' style={{
            backgroundImage: `url(${mainImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}>
            {/* #E7EEFF */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div className='z-10 relative max-w-7xl mx-auto h-full px-2 sm:px-4 flex flex-col items-center justify-center '>
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-3xl sm:text-4xl md:text-6xl lg:text-[80px] text-white font-mazzard mb-6 leading-tight text-center">
                    Gələcəyinizi zirvəyə daşıyın
                    <span className="block mt-4 text-2xl sm:text-3xl md:text-5xl lg:text-[70px] text-center">
                        fərdi və korporativ təlimlərlə
                    </span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-base sm:text-lg md:text-xl lg:text-[27px] text-blue-100 mb-10 sm:mb-6.5 max-w-2xl md:max-w-3xl mx-auto leading-relaxed font-sanfrancisco text-center">
                    Müasir texnologiyalar və peşəkar təlimçilərimizlə bacarıqlarınızı
                    inkişaf etdirin və uğur yolunda irəliləyin
                </motion.p>
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='bg-gradient-to-br from-blue-800 to-green-700 py-3 sm:py-4 px-6 sm:px-8 mt-0 flex items-center justify-center sm:text-lg text-white font-bold gap-3 rounded-full cursor-pointer hover:scale-110 duration-500 hover:shadow-[2px_2px_3px_#005EC6 hover:from-blue-700 hover:to-green-800'>
                    <Link to={'/Təlimlər'}>
                        <span>Öz proqramını tap</span>
                    </Link>
                </motion.button>
            </div>

        </div>
    )
}

export default HomeFirstSection