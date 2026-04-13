import { MailIcon } from 'lucide-react'
import logo from '../../assets/logo.png'
import { FaPhone } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import MenuBar from './MenuBar';
function Header() {
    return (
        <div>
            <div style={{
                background: 'linear-gradient(1430deg,rgba(28, 49, 94, 1) 28%, rgba(27, 56, 140, 1) 61%, rgba(27, 56, 140, 1) 46%, rgba(28, 49, 94, 1) 76%, rgba(28, 49, 94, 1) 100%, rgba(27, 56, 140, 1) 29%)'
            }}>
                <div className='max-w-7xl mx-auto flex justify-between items-center  px-6 py-3 ' >
                    {/* first div */}
                    <div className='flex gap-3 text-white'>
                        <a href="https://www.facebook.com/smbusinessschool/" target="_blank" className='bg-[rgba(255,255,255,0.06)] p-2 py-4 rounded-full transition-all duration-200 ease-in-out'>
                            <FaFacebookF size={16} className='text-blue-500  hover:text-blue-300 hover:scale-110  duration-700' />
                        </a>
                        <a href="https://www.facebook.com/smbusinessschool/" target='_blank' className='bg-[rgba(255,255,255,0.06)] p-2 py-4 rounded-full transition-all duration-200 ease-in-out'><BsInstagram size={16} className='text-pink-500 hover:text-pink-300 hover:scale-110 duration-700' /></a>
                        <a href="https://www.linkedin.com/showcase/smbusinessschool/" target='_blank' className='bg-[rgba(255,255,255,0.06)] p-2 py-4 rounded-full transition-all duration-200 ease-in-out'><FaLinkedinIn size={16} className='text-blue-500 text-sm hover:text-blue-300 hover:scale-110  duration-700' /> </a>
                    </div>
                    <div className='hidden sm:flex gap-10 text-white text-sm space-x-6'>
                        <div className='flex gap-2 items-center'>
                            <FaPhone size={20} className='text-green-400 text-sm' />
                            <span className='hover:text-green-300 text-[14px] !font-sanfrancisco'>(+994) 50 263 11 97</span>
                        </div>
                        <div className='flex gap-2 items-center'>
                            <MailIcon className='text-blue-400' />
                            <span className='hover:text-blue-300 text-[14px] font-sanfrancisco'>smbs.workspace@gmail.com</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className='backdrop-blur-xl bg-[rgba(255,255,255,0.95)] border-b border-[rgba(226,232,240,0.3)] shadow-xl '>
                <div className='max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-4'>
                    <div className='flex gap-3 items-center'>
                        <img src={logo} alt="logoImage" className='h-12 w-12  sm:h-16 sm:w-16 lg:h-18 lg:w-18 rounded-2xl border-t-0 border-[rgba(226,232,240,0.3)] shadow-xl' />
                        <div className='flex flex-col ' >
                            <span className='text-xl sm:text-2xl lg:text-3xl font-extrabold font-sanfrancisco'><span className='text-blue-800'>SM </span><span className='bg-gradient-to-r from-blue-800 to-green-400 bg-clip-text text-transparent'>Business</span></span>
                            <span className='font-bold text-lg lg:text-2xl text-blue-800 font-sanfrancisco'>School</span>
                        </div>
                    </div>
                    {/* <div> */}
                    <MenuBar />
                    {/* </div> */}
                </div>
                {/* second div */}
            </div>
        </div>
    )
}

export default Header