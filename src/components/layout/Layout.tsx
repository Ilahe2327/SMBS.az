import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import BackToTop from '../ui/BackToTop'
import WhatsAppFloatButton from '../ui/WhatsAppFloatButton'

function Layout() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />

      <BackToTop />
      <WhatsAppFloatButton />
    </div>
  )
}

export default Layout