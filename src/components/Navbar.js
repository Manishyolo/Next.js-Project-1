import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full h-16 bg-transparent text-white flex items-center justify-between px-6'>
        <h1>E.comm</h1>
        <div className='flex gap-2'>
            <Link href="/Home">Home</Link>
            <Link href="/Products">Products</Link>
        </div>
        <div>
            Login
        </div>
    </div>
  )
}

export default Navbar