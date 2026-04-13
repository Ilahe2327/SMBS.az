import { useState } from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { IoIosSend } from "react-icons/io";
import { Headset } from 'lucide-react';
import { PiUsersThreeFill } from "react-icons/pi";
import { FaCalendarAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { motion } from 'framer-motion'
import { usePost } from '@/hooks/usePost';
import { getContact, postContactMessage } from '@/api/contact';
import { useFetch } from '@/hooks/useFetch';
import { toast } from 'sonner';

function ContactSection() {
    const [error, setError] = useState<string>('')
    const { submit, success } = usePost(postContactMessage)
    const { data } = useFetch(getContact)
    const [formData, setFormData] = useState({
        messageNameAndSurname: '',
        messageEmail: "",
        messagePhoneNumber: "",
        messageSubject: "",
        messageContent: ""
    })
    const handleSubmit = async () => {
        if (formData.messagePhoneNumber.length < 7 || formData.messagePhoneNumber.length > 15) {
            setError('Telefon nömrəsi yalnız rəqəmlərdən ibarət olmalıdır (7-15 rəqəm)')
            return
        }
        setError('')
        await submit(formData)
        if (success) {
            toast.success('Müraciətiniz uğurla göndərildi!')
        } else {
            toast.error('Xəta baş verdi, yenidən cəhd edin!')
        }
    }
    return (
        <div>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='text-center text-3xl lg:text-4xl font-bold mt-15 mb-5 !font-sanfrancisco text-black/85'>
                <h1>Bizimlə Əlaqə</h1>
            </motion.div>
            <div className='flex flex-col lg:flex-row gap-10 mt-15 p-5 items-stretch mb-25'>
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false }}
                    className='w-full lg:w-[40%] flex flex-col gap-8 '>
                    {/* left div */}
                    <div className='flex flex-col gap-5 w-full border bg-white/90 border-gray-100 rounded-3xl shadow-xl sm:p-10 p-5  transition-all duration-500  hover:shadow-2xl'>
                        <h2 className='text-left text-xl sm:text-2xl md:text-3xl font-bold mb-5 text-black/90 !font-sanfrancisco'>Əlaqə Məlumatları</h2>
                        <div className='flex gap-3 items-start bg-slate-50 p-4 rounded-2xl'>
                            <div className='hidden sm:flex bg-gradient-to-r from-blue-800 to-blue-400  p-4  items-start rounded-xl'>
                                <FaLocationDot size={18} className='text-white font-black' /></div>
                            <div>
                                <h2 className='font-bold text-md'>Ünvan</h2>
                                <p className='text-gray-700 text-md'>{data?.map((d: any) => (
                                    <>{d.contactLocation}</>
                                ))}</p>
                                {/* <p className='text-gray-700 text-md'>Bakı şəhəri, Nərimanov rayonu, Əhməd Rəcəbli, 156, Aynalı Plaza, 2-ci mərtəbə</p> */}
                            </div>
                        </div>
                        <div className='flex items-start gap-3 bg-slate-50 p-4 rounded-2xl'>
                            <div className='hidden sm:flex  bg-gradient-to-br from-green-600 to-blue-500  p-4  rounded-xl'>
                                <FaPhoneAlt size={18} className='text-white font-black' /></div>
                            <div>
                                <h2 className='font-bold text-md'>Telefon</h2>
                                <p className='text-gray-700 text-md'>
                                    {data?.map((d: any) => (
                                        <>{d.contactPhoneNumber}</>
                                    ))}
                                </p>
                                {/* <p className='text-gray-700 text-md'>+994 50 263 11 97</p> */}
                            </div>
                        </div>
                        <div className='flex gap-3 items-start bg-slate-50 p-4 rounded-2xl'>
                            <div className='hidden sm:flex bg-gradient-to-r from-blue-800 to-blue-400  p-4  rounded-xl'>
                                <MdEmail size={18} className='text-white font-black' /></div>
                            <div>
                                <h2 className='font-bold text-md'>Email</h2>
                                <p className='text-gray-700 text-md'>  {data?.map((d: any) => (
                                    <>{d.contactEmail}</>
                                ))}</p>
                                {/* <p className='text-gray-700 text-md'>smbs.workspace@gmail.com</p> */}
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col gap-5 w-full bg-white/90 border border-gray-100 rounded-3xl shadow-xl p-10 transition-all duration-500  hover:shadow-2xl'>
                        <h2 className='text-left text-2xl font-bold mb-5 text-black/90'>Sosial Şəbəkələr</h2>
                        <div className='grid grid-cols-2 gap-4'>
                            <div className='flex gap-3 items-center bg-blue-50 p-4 rounded-2xl'>
                                <FaFacebook size={18} className='text-blue-700 font-black' />
                                <p className='text-gray-900 text-sm'>Facebook</p>
                            </div>
                            <div className='flex items-center gap-3 bg-blue-50 p-4 rounded-2xl'>
                                <FaLinkedin size={18} className='text-blue-700 font-black' />
                                <p className='text-gray-900 text-sm'>LinkedIn</p>
                            </div>
                            <div className='flex gap-3 items-center bg-pink-50 p-4 rounded-2xl'>
                                <BsInstagram size={18} className='text-pink-500 font-black' />
                                <p className='text-gray-900 text-sm'>Instagram</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false }}
                    className='w-full lg:w-[60%] flex flex-col '>
                    {/* right div */}
                    <div className='flex flex-col gap-5 h-full w-full border bg-white/90 border-gray-100 rounded-3xl shadow-xl p-10 transition-all duration-500  hover:shadow-2xl'>
                        <div><h2 className='text-2xl md:text-3xl text-gray-900 font-bold !font-sanfrancisco mb-3'>Mesaj Göndərin</h2>
                            <p className='text-sm w-[80%] md:text-lg !font-sanfrancisco text-gray-500 font-medium my-3'>Suallarınızı və təkliflərinizi bizə çatdırın, ən qısa zamanda cavab verəcəyik.</p></div>

                        <div>
                            <form action="" className='w-full'>
                                <div className='flex flex-col gap-5'>
                                    <div className='flex flex-col md:flex-row gap-4'>
                                        <div className='w-full flex flex-col gap-2'>
                                            <label htmlFor="name" className='text-gray-900 text-sm'>Ad Soyad</label>
                                            <input value={formData.messageNameAndSurname} onChange={(e) => setFormData(prev => ({ ...prev, messageNameAndSurname: e.target.value }))} type="text" required name="" id="name" placeholder='Adınızı daxil edin...' className='w-full border border-blue-300 bg-slate-50 focus:border-blue-500 focus:border-2 text-slate-700 outline-none rounded-xl p-3 pl-4' />
                                        </div>
                                        <div className='w-full flex flex-col gap-2'>
                                            <label htmlFor="email" className='text-gray-900 text-sm'>Email</label>
                                            <input value={formData.messageEmail} onChange={(e) => setFormData(prev => ({ ...prev, messageEmail: e.target.value }))} type="email" required name="" id="email" placeholder='email@example.com' className='w-full border border-blue-300 bg-slate-50 focus:border-blue-500 focus:border-2 text-slate-700 outline-none rounded-xl p-3 pl-4' />
                                        </div>
                                    </div>
                                    <div className='flex flex-col md:flex-row gap-4'>
                                        <div className='w-full flex flex-col gap-2'>
                                            <label htmlFor="name" className='text-gray-900 text-sm'>Telefon</label>
                                            <input value={formData.messagePhoneNumber} onChange={(e) => setFormData(prev => ({ ...prev, messagePhoneNumber: e.target.value }))} type="tel" required name="" id="name" placeholder='+994 50 263 11 97' className={`w-full border border-blue-300 bg-slate-50 focus:border-blue-500 focus:border-2 text-slate-700 rounded-xl p-3 pl-4 outline-none ${error ? 'border-red-400 border' : 'border-blue-300 '}`} />
                                            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                                        </div>
                                        <div className='w-full flex flex-col gap-2'>
                                            <label htmlFor='Mövzu' className='text-gray-900 text-sm'>Mövzu</label>
                                            <select value={formData.messageSubject} onChange={(e) => setFormData(prev => ({ ...prev, messageSubject: e.target.value }))} id="Mövzu" name="Mövzu" className='w-full border border-blue-300 bg-slate-50 focus:border-blue-500 focus:border-2 text-slate-700 outline-none rounded-xl p-3.5 pl-4'>
                                                <option value="seçin" selected>Mövzu seçin</option>
                                                <option value="sual">Ümumi sual</option>
                                                <option value="Biznes" >Biznes təklifi</option>
                                                <option value="Texniki" >Texniki dəstək</option>
                                                <option value="Partnyorluq" >Partnyorluq</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className='mb-5'>
                                        <label htmlFor="Mesaj" className='text-gray-900 text-sm'>Mesajınız</label>
                                        <textarea value={formData.messageContent} onChange={(e) => setFormData(prev => ({ ...prev, messageContent: e.target.value }))} name="Mesaj" id="Mesaj" cols={30} rows={6} placeholder='Mesajınızı ətraflı yazın...' className='w-full border border-blue-300 bg-slate-50 focus:border-blue-500 focus:border-2 text-slate-700 outline-none rounded-xl p-3 pl-4 my-1'></textarea>
                                    </div>
                                </div>
                                <div className='w-full mt-auto'>
                                    <button onClick={handleSubmit} type='button' className='w-full bg-gradient-to-r from-blue-900 to-green-800 py-3 lg:py-4 px-7 flex items-center justify-center text-md lg:text-lg text-white gap-2 rounded-lg cursor-pointer font-bold hover:scale-105 transition-all duration-500 hover:shadow-2xl'>
                                        <IoIosSend size={23} /><span>Göndər</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-40'>
                <div className='bg-white border border-gray-100 shadow-xl p-10 flex items-center flex-col gap-5 rounded-4xl group hover:scale-105 hover:shadow-2xl transition-all duration-500'>
                    <div className='bg-gradient-to-br from-blue-800 to-green-700  p-5.5 rounded-xl shadow-xl  group-hover:scale-110 hover:from-blue-700 hover:to-green-700 hover:shadow-2xl transition-all duration-500'>
                        <Headset size={25} className='text-white font-black' /></div>
                    <div className='text-center flex flex-col gap-1'>
                        <h2 className='text-4xl font-bold'>24/7</h2>
                        <p className='text-lg text-gray-700'>Müştəri Dəsteyi</p>
                    </div>
                </div>
                <div className='bg-white border border-gray-100 shadow-xl p-10 flex items-center flex-col gap-5 rounded-4xl group hover:scale-105 hover:shadow-2xl transition-all duration-500'>
                    <div className='bg-gradient-to-br from-blue-800 to-green-700  p-5  rounded-xl shadow-xl group-hover:scale-110 hover:from-blue-700 hover:to-green-700 hover:shadow-2xl transition-all duration-500'>
                        <PiUsersThreeFill size={32} className='text-white font-black' /></div>
                    <div className='text-center flex flex-col gap-1'>
                        <h2 className='text-4xl font-bold'>500+</h2>
                        <p className='text-lg text-gray-700'>Məmnun Müştəri</p>
                    </div>
                </div>
                <div className='bg-white border border-gray-100 shadow-xl p-10 flex items-center flex-col gap-5 rounded-4xl group hover:scale-105 hover:shadow-2xl transition-all duration-500'>
                    <div className='bg-gradient-to-br from-blue-800 to-green-700  p-5.5  rounded-xl shadow-xl group-hover:scale-110 hover:from-blue-700 hover:to-green-700 hover:shadow-2xl transition-all duration-500'>
                        <FaCalendarAlt size={25} className='text-white font-black' /></div>
                    <div className='text-center flex flex-col gap-1'>
                        <h2 className='text-4xl font-bold'>5 il</h2>
                        <p className='text-lg text-gray-700'>Təcrübə</p>
                    </div>
                </div>
                <div className='bg-white border border-gray-100 shadow-xl p-10 flex items-center flex-col gap-5 rounded-4xl group hover:scale-105 hover:shadow-2xl transition-all duration-500'>
                    <div className='bg-gradient-to-br from-blue-800 to-green-700  p-5.5  rounded-xl shadow-xl group-hover:scale-110 hover:from-blue-700 hover:to-green-700 hover:shadow-2xl transition-all duration-500'>
                        <FaStar size={25} className='text-white font-black' /></div>
                    <div className='text-center flex flex-col gap-1'>
                        <h2 className='text-4xl font-bold'>100%</h2>
                        <p className='text-lg text-gray-700'>Keyfiyyət</p>
                    </div>
                </div>

            </motion.div>

        </div >
    )
}

export default ContactSection