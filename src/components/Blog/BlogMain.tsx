import Breadcrumb from '@/components/ui/Breadcrumb'
import { motion } from 'framer-motion'

function BlogMain() {
    return (
        <div className='bg-[#E8EFFF]'>
            <div className='w-[80%] mx-auto py-15'>
                <div>
                    <Breadcrumb />
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='flex flex-col gap-5 justify-center items-center py-15'>
                    <h1 className='text-4xl md:text-6xl text-gray-900 font-bold text-center'>Bloglar</h1>
                    <p className='text-xl text-gray-600  text-center'>Peşəkar inkişafınız üçün ən son məqalələr, məsləhətlər və məlumatlar.</p>
                </motion.div>
            </div>

        </div>
    )
}

export default BlogMain