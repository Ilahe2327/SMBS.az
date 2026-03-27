import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { RiHome2Line } from "react-icons/ri";
function Breadcrumb() {
  const location = useLocation()
  const paths = location.pathname.split('/').filter(Boolean)
  // const decoded = decodeURIComponent(path)
  return (
    <div>
      <div className='flex items-center gap-2 text-[16x] font-sanfrancisco font-medium'>
        
        <Link className='text-gray-500 flex items-center gap-1.5' to='/'><RiHome2Line size={18}/> Ana səhifə</Link>
        {paths.map((path, index) => (
          <span key={index} className='flex items-center gap-2 '>
            <span className='text-2xl pb-1 text-gray-500'>›</span>
            <span className='text-blue-600 text-[16px]  font-semibold'>{decodeURIComponent(path).charAt(0).toUpperCase() + decodeURIComponent(path).slice(1)}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Breadcrumb