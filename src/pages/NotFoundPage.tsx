import { Link } from 'react-router-dom'
import { AlertCircle, Home } from 'lucide-react'

function NotFoundPage() {
    return (
        <div className='min-h-screen bg-linear-to-br from-slate-50 via-red-50/20 to-slate-50 flex flex-col items-center justify-center px-4 py-8 sm:px-6 relative overflow-hidden'>
            {/* Subtle Background Blur */}
            <div className='absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full opacity-10 blur-3xl -z-10' />
            <div className='absolute bottom-0 left-0 w-96 h-96 bg-red-100 rounded-full opacity-10 blur-3xl -z-10' />

            <div className='w-full max-w-md text-center space-y-6'>
                {/* Icon with Animation */}
                <div className='flex justify-center mb-4'>
                    <div className='group inline-flex items-center justify-center w-24 h-24 rounded-full bg-linear-to-br from-red-100 to-orange-50 shadow-lg shadow-red-200/40 animate-pulse'>
                        <AlertCircle size={56} className='text-red-600 group-hover:scale-110 transition-transform duration-300' />
                    </div>
                </div>

                {/* Error Code with Gradient */}
                <div className='space-y-3'>
                    <h1 className='text-6xl font-bold text-transparent bg-linear-to-r from-red-600 to-orange-600 bg-clip-text sm:text-7xl'>
                        404
                    </h1>
                    <p className='text-xl font-bold text-slate-800 sm:text-2xl'>
                        Səhifə Tapılmadı
                    </p>
                </div>

                {/* Description */}
                <p className='text-base text-slate-600 leading-relaxed'>
                    Axtardığınız səhifə mövcud deyil. URL ünvanı yanlış olmuş ola bilər və ya səhifə silinmiş ola bilər.
                </p>

                {/* Button */}
                <div className='pt-4'>
                    <Link
                        to='/'
                        className='group inline-flex items-center justify-center gap-2 px-8 py-3 bg-linear-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-blue-400/40 transition-all duration-300 hover:-translate-y-1 active:translate-y-0'
                    >
                        <Home size={20} className='group-hover:rotate-12 transition-transform duration-300' />
                        Ana Səhifə
                    </Link>

                            <style>{`
                                @keyframes pulse-slow {
                                    0%, 100% { opacity: 1; }
                                    50% { opacity: 0.8; }
                                }
                                .animate-pulse {
                                    animation: pulse-slow 3s ease-in-out infinite;
                                }
                            `}</style>
                </div>
            </div>
        </div>
    )
}

export default NotFoundPage
