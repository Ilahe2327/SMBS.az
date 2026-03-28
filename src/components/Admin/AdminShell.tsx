import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Settings,
  UserCheck,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/trainings', label: 'Təlimlər', icon: BookOpen },
  { to: '/admin/students', label: 'Tələbələr', icon: GraduationCap },
  { to: '/admin/trainers', label: 'Təlimçilər', icon: UserCheck },
  { to: '/admin/settings', label: 'Ayarlar', icon: Settings },
]

function AdminShell() {
  return (
    <div className='min-h-screen bg-linear-to-b from-slate-50 via-blue-50/60 to-white'>
      <div className='mx-auto w-[94%] max-w-330 py-4 sm:py-6 lg:py-8'>
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr] lg:gap-6'>
          <aside className='rounded-3xl border border-blue-100/80 bg-white p-4 shadow-[0_14px_40px_rgba(59,130,246,0.12)] lg:sticky lg:top-6 lg:h-fit'>
            <div className='mb-4 rounded-2xl bg-linear-to-br from-blue-800 to-blue-600 p-4 text-white'>
              <p className='text-xs uppercase tracking-[0.24em] text-blue-100'>SMBS</p>
              <h2 className='mt-1 text-xl font-semibold'>Admin Panel</h2>
              <p className='mt-1 text-sm text-blue-100'>İdarəetmə bölməsi</p>
            </div>

            <nav className='flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible'>
              {adminLinks.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `group flex min-w-40 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 lg:min-w-0 ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-[0_10px_24px_rgba(37,99,235,0.35)]'
                          : 'bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                      }`
                    }
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </nav>
          </aside>

          <main className='min-w-0'>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AdminShell