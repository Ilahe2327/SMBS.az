import { BadgeCheck } from 'lucide-react';
import { FiBookOpen } from "react-icons/fi";
import { PiFlaskBold } from "react-icons/pi";
import { motion } from 'framer-motion'

function WhoAreWe() {
    return (
        <div className='w-[100%] max-w-[1280px] px-6 mx-auto'>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='text-center text-3xl md:text-4xl font-bold mt-28 mb-5 text-black/90'>
                <h1>Biz Kimik?</h1>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='w-full mx-auto mt-2 shadow-2xl rounded-4xl border-t-0 bg-white/80 p-10'>
                <div className='flex flex-col w-[80%] mx-auto text-center text-gray-700 gap-5  font-sanfrancisco text-lg'>
                    <p>SM Business School-Azərbaycanın aparıcı konsaltinq mərkəzlərindən biri olan SM Consultingin real iş təcrübəsi əsasında formalaşmış peşəkar biznes təhsil akademiyasıdır.</p>
                    <p>2014-cü ildən etibarən biz mühasibatlıq, vergi uçotu, insan resurslarının idarə olunması (HR) və audit sahəsində ixtisaslaşmış mütəxəssislər hazırlayırıq. 2025-ci ildən akademiya müstəqil qurum kimi fəaliyyət göstərir və tələbələrə yüksək keyfiyyətli, praktiki təlimlərlə, həmçinin təcrübə və işlə təmin olunmaq imkanı təqdim edir.</p>
                    <p>Biz sadəcə təlim keçmirik — real iş dünyasına tam hazır kadrlar yetişdiririk.</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mt-15'>
                    <div className='flex flex-col items-start justify-center gap-4 border bg-[#F4F6FF] p-5 rounded-2xl'>
                        <div className='bg-gradient-to-r from-blue-800 to-blue-400  p-3.5  rounded-xl'>
                            <FiBookOpen size={25} className='text-white font-black' /></div>
                        <h1 className='font-bold text-2xl'>Təcrübəli Mentorlar</h1>
                        <p className='text-gray-700 text-md'>Sənayedə çalışan mütəxəssislər və peşəkarlar tərəfindən keçirilən dərslər.</p>
                    </div>
                    <div className='flex flex-col items-start justify-center gap-4 border bg-[#ECFBF7] p-5 rounded-2xl'>
                        <div className='bg-gradient-to-r from-green-400 to-blue-700  p-3.5 rounded-xl'>
                            <PiFlaskBold size={25} className='text-white font-black' />
                        </div>
                        <h1 className='font-bold text-2xl'>Praktik Layihələr</h1>
                        <p className='text-gray-700 text-md'>Real iş mühitindəki tapşırıqlar və portfel üçün hazır işlər.</p>
                    </div>
                    <div className='flex flex-col items-start justify-center gap-4 border bg-[#F5F6FF] p-5 rounded-2xl'>
                        <div className='bg-gradient-to-r from-blue-800 to-blue-400  p-3.5 rounded-xl'>
                            <BadgeCheck size={25} className='text-white font-black' />
                        </div>
                        <h1 className='font-bold text-2xl'>Rəsmi Sertifikat</h1>
                        <p className='text-gray-700 text-md'>Kursu uğurla bitirən hər tələbəyə tanınmış sertifikat təqdim edilir.</p>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default WhoAreWe