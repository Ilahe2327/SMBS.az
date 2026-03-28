import { Construction } from 'lucide-react'

interface AdminComingSoonProps {
  title: string
  description: string
}

function AdminComingSoon({ title, description }: AdminComingSoonProps) {
  return (
    <section className='rounded-xl border border-slate-200 bg-white p-6 sm:p-8'>
      <div className='inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700'>
        <Construction size={14} />
        Tezliklə
      </div>
      <h1 className='mt-4 text-2xl font-semibold text-slate-800'>{title}</h1>
      <p className='mt-3 max-w-2xl text-sm sm:text-base text-slate-600'>{description}</p>
    </section>
  )
}

export default AdminComingSoon