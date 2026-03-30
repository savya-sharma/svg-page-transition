import Link from 'next/link'
import React from 'react'

const Nav = () => {
  return (
    <nav className='fixed top-6 left-1/2 -translate-x-1/2 z-50'>
      {/* semi transprent white background */}
      <div className='flex items-center justify-center gap-8 bg-white/60 backdrop-blur-sm border border-gray-rounded rounded-lg px-6 py-2 shadow-sm'>

        <Link href="/" className='text-sm font-semibold tracking-right text-black' >Home</Link>
        <div className='w-px h-4 bg-gray-300'></div>
        <Link href="/about" className='text-sm font-semibold tracking-right text-black' >ABbout</Link>
      </div>
    </nav>
  )
}

export default Nav