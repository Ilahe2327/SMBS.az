import React from 'react'
import { Link, useLocation } from 'react-router-dom'
function Breadcrumb() {
  const location = useLocation()
  const paths = location.pathname.split('/').filter(Boolean)
  // const decoded = decodeURIComponent(path)
  return (
    <div>
      <div className='flex items-center gap-2'>
        <Link to='/'>Ana səhifə</Link>
        {paths.map((path, index) => (
          <span key={index} className='flex items-center gap-2'>
            <span>›</span>
            <span className='text-blue-600'>{decodeURIComponent(path).charAt(0).toUpperCase() + decodeURIComponent(path).slice(1)}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default Breadcrumb