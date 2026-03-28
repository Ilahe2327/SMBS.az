import { Facebook, Github, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react'
import React from 'react'
import logo from '../../assets/logo.png'
import { PiTiktokLogo, PiTiktokLogoBold } from 'react-icons/pi'
import { FaTiktok } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa";

import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { Link } from 'react-router-dom';
const Footer = () => {
  return (
    <footer className="w-full h-auto pt-10 border-t" >
      <div className='w-[82%] mx-auto py-12 px-4 grid place-items-center sm:place-items-start text-center sm:text-left grid-cols-1 sm:grid-cols-2 lg:grid-cols-10 gap-8'>

        <div className='lg:col-span-3 col-span-1 place-content-center place-items-center'>
          <div className='flex w-full gap-3 items-center justify-start py-3'>
            <img src={logo} alt="logoImage" width={70} height={70} className='rounded-2xl border-t-0 border-[rgba(226,232,240,0.3)] shadow-xl' />
            <div className='flex flex-col'>
              <span className='text-xl  text-black font-extrabold'>SM Business</span>
              <span className='text-md text-black'>School</span>
            </div>
          </div>
          <div>
            <p className='text-sm mt-6 text-black/60'>
              Pəşəkar təlimlərlə karyeranızı inkişaf etdirin. Müasir proqramlarla praktiki təcrübə.
            </p>
            <div className='flex gap-6 justify-start mt-6'>
              <a href=""><FaFacebookF className='text-blue-500' /></a>
              <a href=""><BsInstagram className='text-pink-500' /></a>
              <a href=""><FaLinkedinIn className='text-blue-500' /></a>
              <a href=""><FaTiktok /></a>
              <a href=""><FaYoutube className='text-red-500' /></a>
            </div>
          </div>
        </div>
        <div className={`lg:col-span-2 mt-7 text-black/80  text-sm gap-2`}>
          <div className='flex flex-col justify-between gap-4'>
            <h1 className={`text-black/90 text-[17px] font-semibold gap-1`}>Sürətli keçidlər</h1>
            <div className='text-black/80 text-[13px] flex flex-col gap-3 cursor-pointer'>
              <Link to={'/'} className='hover:text-blue-500'>Ana Səhifə</Link>
              <Link to={'Haqqımızda'} className='hover:text-blue-500'>Haqqımızda</Link>
              <Link to={'Təlimlər'} className='hover:text-blue-500'>Kurslar</Link>
              <Link to={'Karyera-Meslehetleri'} className='hover:text-blue-500'>Xidmətlər</Link>
              <Link to={'Əlaqə'} className='hover:text-blue-500'>Əlaqə</Link>
            </div>
          </div>
        </div>
        <div className={`lg:col-span-2 mt-7 text-black/80 text-sm gap-2`}>
          <div className='flex flex-col w-[80%] mx-auto gap-1'>
            <h1 className={`text-black/90 text-[17px] font-semibold gap-1`}>Əlaqə
            </h1>
            <div className='text-black/80 text-[13px] flex flex-col gap-3 my-4'>
              <a href={'#'}>smbs.workspace@gmail.com
              </a>
              <a href={'#'}>Bakı, Azərbaycan</a>
              <a href={'#'}>(+994) 50 263 11 97</a>
            </div>
          </div>
        </div>
        <div className={`lg:col-span-3 mt-7 place-content-between h-auto text-black/80 gap-9`}>
          <h1 className={`text-black/90 text-[17px] font-semibold gap-1 `}>Yeniliklərə abunə ol</h1>
          <div className='flex flex-row gap-4 w-full my-4'>
            <input type="email" placeholder='Email' className='p-3 border rounded-lg outline-0 w-full' />
            <button type='submit' className='bg-gradient-to-br from-blue-800 to-green-600 px-5 flex items-center justify-center text-[14px] text-white gap-2 rounded-lg cursor-pointer hover:scale-105 transition-all duration-500 hover:shadow-blue-200 hover:shadow-xl'>
              <span>Göndər</span>
            </button>
          </div>
          <p className='text-[13px] text-black/60'>Abunə olmaqla şərtləri qəbul edirsiniz.</p>
        </div>

      </div>
      <div className='w-[82%] mx-auto py-6 text-center text-[12px] border-t border-gray-400'>
        <div className={`flex flex-col md:flex-row justify-between mb-2 text-black/60`}>
          <p>© SM Business School. Bütün hüquqlar qorunur.</p>
          <p>Hazırladı: Millisoft</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer