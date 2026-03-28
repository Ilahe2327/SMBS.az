import { LayoutDashboard, Sparkles } from 'lucide-react'

function AdminDashboardMain() {
  return (
    <div className='space-y-6'>
      {/* Main Header */}
      <div className='rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex-1'>
            <div className='inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-50 to-blue-100 px-3.5 py-1.5 text-xs font-semibold text-blue-700'>
              <LayoutDashboard size={14} />
              Dashboard
            </div>
            <h1 className='mt-4 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl'>
              SMBS Admin Dashboard
            </h1>
            <p className='mt-2 max-w-2xl text-sm text-slate-600 sm:text-base'>
              Admin panelinə xoş gəldiniz. Sağ tərəfdəki menyudan istədiyiniz bölməyə keçə bilərsiz.
            </p>
          </div>
          <div className='hidden shrink-0 sm:block'>
            <div className='flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-blue-600 text-white shadow-lg lg:h-20 lg:w-20'>
              <Sparkles size={24} className='lg:h-7 lg:w-7' />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {[
          { label: 'Cəmi Təlimlər', value: '—', color: 'from-blue-500 to-blue-600' },
          { label: 'Cəmi Tələbələr', value: '—', color: 'from-green-500 to-green-600' },
          { label: 'Cəmi Təlimçilər', value: '—', color: 'from-purple-500 to-purple-600' },
          { label: 'Aktiv Kurslar', value: '—', color: 'from-orange-500 to-orange-600' },
        ].map((stat, idx) => (
          <div
            key={idx}
            className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md'
          >
            <p className='text-xs font-medium text-slate-600'>{stat.label}</p>
            <div className={`mt-2 bg-linear-to-r ${stat.color} bg-clip-text text-2xl font-bold text-transparent`}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className='grid gap-6 lg:grid-cols-3'>
        {/* Large Empty Workspace */}
        <div className='lg:col-span-2'>
          <div className='min-h-96 rounded-xl border-2 border-dashed border-slate-300 bg-linear-to-br from-white to-slate-50 p-6 text-center sm:min-h-80 sm:p-8 lg:min-h-96'>
            <div className='flex h-full flex-col items-center justify-center gap-3'>
              <div className='flex h-14 w-14 items-center justify-center rounded-full bg-slate-100'>
                <LayoutDashboard className='text-slate-400' size={24} />
              </div>
              <div>
                <p className='font-medium text-slate-700'>İş sahəsi boş</p>
                <p className='mt-1 text-xs text-slate-500'>
                  Mərhələli şəkildə yeni blokları əlavə edəcəyik
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className='flex flex-col gap-4'>
          {/* Info Box 1 */}
          <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
            <p className='text-xs font-semibold text-slate-600'>MƏLUMAT</p>
            <p className='mt-3 text-sm text-slate-700'>
              Bütün modullar hazır vəziyyətdədir. Tez-tez yeniləmələr gözləyin.
            </p>
          </div>

          {/* Info Box 2 */}
          <div className='rounded-lg border border-slate-200 bg-white p-4 shadow-sm'>
            <p className='text-xs font-semibold text-slate-600'>VERSİYA</p>
            <p className='mt-2 text-sm font-medium text-slate-900'>v2.0.0</p>
            <p className='text-xs text-slate-500'>Son yeniləmə: Mart 2026</p>
          </div>

          {/* Help Box */}
          <div className='rounded-lg bg-linear-to-br from-blue-50 to-blue-100 p-4'>
            <p className='text-xs font-semibold text-blue-900'>Kömək lazımdırsa</p>
            <p className='mt-2 text-xs text-blue-800'>
              Admin bölməsi haqqında suallarınız varsa, əlaqə formu vasitəsilə bizimlə əlaqə saxlaya bilərsiz.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardMain
