import { getBlogByID, getBlogModules } from '@/api/blogs'
import { Check } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Skeleton } from '../ui/skeleton'
import { motion } from 'framer-motion'
import { useFetch } from '@/hooks/useFetch'

function BlogDetailMain() {
  const { id } = useParams()
  console.log(id)
  const { data: modules, loading: modulLoading } = useFetch(() => getBlogModules(Number(id)))
  const { data: blog, loading: blogLoading } = useFetch(() => getBlogByID(Number(id)))
  return (
    <div>
      {
        blogLoading || modulLoading ? (
          <div className='w-[100%] max-w-[1280px] px-6 mx-auto mt-10 mb-20'>
            {/* Image */}
            <Skeleton className='w-full h-[60vh] rounded-2xl mb-10 mt-3' />

            {/* Title + description */}
            <div className='flex flex-col items-center gap-4 mb-8'>
              <Skeleton className='h-9 w-[70%]' />
              <Skeleton className='h-24 w-[90%] rounded-xl' />
            </div>

            <div className='w-[90%] mx-auto flex flex-col gap-8'>
              {Array.from({ length: modules?.length || 3 }).map((_, i) => (
                <div key={i} className='flex flex-col gap-3'>
                  <Skeleton className='h-7 w-48' />         {/* modul title */}
                  <Skeleton className='h-4 w-full' />        {/* modul content */}
                  <Skeleton className='h-4 w-5/6' />
                  <Skeleton className='h-4 w-4/6' />
                  <Skeleton className='h-4 w-5/6' />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            className='w-[100%] max-w-[1280px]  px-6 mx-auto mt-10 mb-10'>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }} className='w-full h-[60vh] flex items-center justify-start p-2 mb-10 mt-3'>
              <img src={blog?.blogImage} alt="" className='w-full h-full object-cover rounded-2xl shadow-2xl' />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h1 className='w-full md:max-w-[70%] mx-auto text-2xl md:text-3xl text-gray-800 font-bold text-center'>{blog?.blogTitle}</h1>
              <p className='w-[90%] mx-auto italic bg-blue-50 p-5 border-l-4 text-md md:text-lg text-gray-800 border-blue-400 rounded-r-xl my-8'>{blog?.blogDescription}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className='w-[90%] mx-auto'>
              {/* {
                modules && modules.map((modul, index) => (
                  <div key={index}>
                    <h1 className='text-xl md:text-2xl font-bold my-3'>{modul?.title}</h1>
                    <p className='text-sm text-gray-700'>{modul.content}</p>
                    <ul className=' md:pl-6 my-3' style={{
                      listStyle: 'inherit'
                    }}>
                      {
                        modul.items && modul.items.map((item, index) => (
                          <li className='p-2 text-sm md:text-[16px] font-body text-gray-700 flex items-start md:items-center gap-3' key={index}>
                            <p className='p-0.5 md:p-1 bg-blue-600 rounded-full '><Check size={12} className='text-white font-black' /></p>
                            {item}</li>
                        ))
                      }
                    </ul>
                    {
                      modul.note && (
                        <div className='bg-orange-50 p-3 border-l-4 border-amber-400 my-5 rounded-r-xl'>
                          <p><b>Qeyd : </b>{modul?.note} </p>
                        </div>
                      )
                    }

                  </div>
                ))
              } */}

              {modules && modules.map((modul, index) => (
                <p key={index}>{modul?.blogModuleContent}</p>
              ))}

              {

                blog?.result !=='-' ? (
                  <div className={`bg-green-50 p-6 border-l-4 border-green-400 my-5 rounded-r-xl`}>
                    <b className='text-green-700 text-xl mb-3 block'>Nəticə : </b>
                    <p className='text-gray-600 text-md'>{blog?.result}</p>
                  </div>

                ) : (
                  <></>
                )
              }
            </motion.div>
          </div>
        )
      }
    </div>
  )
}

export default BlogDetailMain