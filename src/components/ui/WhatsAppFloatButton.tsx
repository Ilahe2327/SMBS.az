import { FaWhatsapp } from 'react-icons/fa'

const WHATSAPP_LINK =
  'https://wa.me/994502631197?text=Salam%2C%20SM%20Business%20School%20haqq%C4%B1nda%20m%C9%99lumat%20almaq%20ist%C9%99yir%C9%99m.'

function WhatsAppFloatButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target='_blank'
      rel='noreferrer noopener'
      aria-label='WhatsApp ile mesaj gonder'
      className='group fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-60'
    >
      <span className='absolute inset-0 rounded-2xl bg-green-400/35 blur-md transition-all duration-500 group-hover:scale-125 group-hover:blur-lg' />
      <span className='relative flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl border border-green-200/50 bg-linear-to-br from-green-600 via-emerald-500 to-green-400 text-white shadow-[0_14px_35px_rgba(22,163,74,0.45)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:from-green-500 group-hover:via-emerald-400 group-hover:to-lime-400 group-hover:shadow-[0_22px_45px_rgba(34,197,94,0.5)] group-focus-visible:ring-2 group-focus-visible:ring-green-500 group-focus-visible:ring-offset-2'>
        <FaWhatsapp className='h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-500 group-hover:rotate-8 group-hover:scale-110' />
      </span>
    </a>
  )
}

export default WhatsAppFloatButton