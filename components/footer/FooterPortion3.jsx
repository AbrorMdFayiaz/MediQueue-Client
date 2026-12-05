import Link from 'next/link'
import React from 'react'

const FooterPortion3 = () => {
  return (
    <div className='space-y-4'>
        <h1 className='text-white text-xl font-semibold'>Contact</h1>
        <ul className='flex flex-col gap-3'>
            <Link href="/">hello@mediqueue.app</Link>
            <Link href="/">+880 1700 000 000</Link>
            <Link href="/">Dhaka, Bangladesh</Link>
        </ul>
    </div>
  )
}

export default FooterPortion3