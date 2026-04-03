import { QRCodeSVG } from 'qrcode.react'
import { Search } from 'lucide-react'
import { FcNext } from 'react-icons/fc'
function CertificateVerification() {
    return (
        <div className='mt-15 mb-20'>
            <div className='flex flex-col gap-3 justify-center items-center py-15'>
                <h1 className='text-3xl lg:text-4xl md:text-4xl text-gray-900 font-bold text-center'>Sertifikatın Doğruluğu</h1>
                <p className='text-[16px] sm:text-[20px] md:w-[60%] text-gray-600  text-center'>Sertifikatınızın həqiqiliyini QR kod vasitəsilə təsdiq edin və ya sistemdən endirin</p>
            </div>
            <div className='w-[100%] mx-auto rounded-3xl  bg-[#F5FAFE] shadow-2xl py-10 lg:p-16  '>
                <div className='w-full xl:w-[70%] flex flex-col lg:flex-row justify-between xl:justify-evenly items-center gap-16 mx-auto' >
                    <div className='p-4 lg:w-auto bg-gray-200 rounded-3xl border-dashed border-4 border-gray-400'>
                        <QRCodeSVG value="https://smbs.az/sertifikat" className='rounded' size={150} />
                    </div>
                    <form action="" className='space-y-6 w-full px-4 '>
                        <div className='w-full relative flex justify-center items-center'>
                            <input type="text" placeholder="Sertifikat nömrəsini daxil edin" className="w-full px-4 sm:px-6 text-sm py-4 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm text-slate-700 placeholder-slate-400 font-medium"></input>
                            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                                <Search className='text-slate-400' />
                            </div>

                        </div>
                        <div className='w-full flex  justify-center items-center gap-4 bg-gradient-to-r from-blue-800 to-green-800 p-3 rounded-3xl text-white hover:-translate-y-1 duration-500 transition-all cursor-pointer'>
                            <button className='cursor-pointer'>Təsdiqlə və Yüklə</button> <FcNext color='white' />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default CertificateVerification