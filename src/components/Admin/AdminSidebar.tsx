import { useState } from 'react'
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Settings,
  UserCheck,
  X,
} from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/trainings', label: 'Təlimlər', icon: BookOpen },
  { to: '/admin/students', label: 'Tələbələr', icon: GraduationCap },
  { to: '/admin/trainers', label: 'Təlimçilər', icon: UserCheck },
  { to: '/admin/settings', label: 'Ayarlar', icon: Settings },
]

function AdminSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className='min-h-screen bg-linear-to-br from-slate-50 to-slate-100'>
      {/* Mobile Header */}
      <div className='flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3.5 sm:px-5 sm:py-4 lg:hidden'>
        <div className='flex items-center gap-2'>
          <div className='flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-blue-600 to-blue-500'>
            <span className='text-xs font-bold text-white'>SM</span>
          </div>
          <h1 className='text-lg font-semibold text-slate-900'>Admin</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className='rounded-lg p-2 text-slate-600 hover:bg-slate-100'
          aria-label='Toggle menu'
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className='fixed inset-0 top-16 z-40 bg-black/30 lg:hidden'
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Layout Container */}
      <div className='lg:grid lg:grid-cols-[260px_1fr]'>
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 top-16 left-0 z-50 w-64 transform bg-linear-to-b from-slate-900 to-slate-950 text-white transition-transform duration-300 ease-in-out lg:static lg:top-0 lg:max-h-screen lg:translate-x-0 lg:transform-none ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Desktop Header */}
          <div className='hidden border-b border-white/10 px-5 py-5 lg:block'>
            <p className='text-xs font-bold uppercase tracking-widest text-blue-300'>SMBS</p>
            <h1 className='mt-2 text-xl font-semibold text-white'>Admin Panel</h1>
          </div>

          {/* Navigation */}
          <nav className='flex flex-col gap-1.5 px-3 py-4 sm:px-4'>
            {adminLinks.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          {/* Footer Button */}
          <div className='absolute bottom-0 left-0 right-0 border-t border-white/10 bg-linear-to-t from-slate-950 to-slate-900 px-3.5 py-4'>
            <Link
              to='/'
              onClick={() => setSidebarOpen(false)}
              className='inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/30'
            >
              ← Ana səhifə
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className='flex flex-col'>
          <div className='min-h-screen flex-1 overflow-auto bg-linear-to-br from-slate-50 to-slate-100 p-3 sm:p-4 md:p-6 lg:p-8'>
            <div className='mx-auto max-w-7xl'>
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default AdminSidebar
