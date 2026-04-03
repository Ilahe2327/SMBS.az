import { SlEnergy } from "react-icons/sl";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { motion } from 'framer-motion'

function MissionVIsion() {
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto'>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='text-center text-2xl md:text-4xl font-bold mt-35  text-black/90'>
                <h1>Missiya və Vizyon</h1>
            </motion.div>
            <div className='w-full grid grid-cols-1 lg:grid-cols-2 gap-10 mt-15'>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='flex flex-col gap-7 bg-[#F1F5FE] shadow-2xl p-15 rounded-3xl'>
                    <div className='flex gap-8 items-center justify-start'>
                        <div className='bg-gradient-to-r from-blue-800 to-blue-400  p-4  rounded-xl'>
                            <SlEnergy size={25} className='text-white font-black' /></div>
                        <h1 className='font-bold text-2xl'>Missiyamız</h1>
                    </div>
                    <div>
                        <p className='text-gray-700 text-lg'>Azərbaycanın aparıcı biznes akademiyasına çevrilmək və regionda tətbiq yönümlü təhsil sahəsində yeni standartlar müəyyənləşdirmək. Gələcəkdə daha geniş sahələri əhatə edən proqramlarla həm fərdi mütəxəssislər, həm də korporativ müştərilər üçün dəyərli bir inkişaf platforması olmaq.</p>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }} className='flex flex-col gap-7 bg-[#E8F4FD] shadow-2xl p-15 rounded-3xl'>
                    <div className='flex gap-8 items-center justify-start'>
                        <div className='bg-gradient-to-r from-green-500 to-blue-500  p-4  rounded-xl'>
                            <MdOutlineRemoveRedEye size={25} className='text-white font-black' /></div>
                        <h1 className='font-bold text-2xl'>Vizyonumuz</h1>
                    </div>
                    <div>
                        <p className='text-gray-700 text-lg'>Azərbaycanın aparıcı biznes akademiyasına çevrilmək və regionda tətbiq yönümlü təhsil sahəsində yeni standartlar müəyyənləşdirmək. Gələcəkdə daha geniş sahələri əhatə edən proqramlarla həm fərdi mütəxəssislər, həm də korporativ müştərilər üçün dəyərli bir inkişaf platforması olmaq.</p>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default MissionVIsion