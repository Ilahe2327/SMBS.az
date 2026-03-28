import React from 'react'
import Header from './Header'
import Footer from './Footer'
import BackToTop from '../ui/BackToTop'
import WhatsAppFloatButton from '../ui/WhatsAppFloatButton'


interface LayoutProps{
    children : React.ReactNode
}
function Layout({children}:LayoutProps) {
  return (
    <div>
        <Header/>
        {
            children
        }
        <Footer/>
        
        <BackToTop />
        <WhatsAppFloatButton />
    </div>
  )
}

export default Layout