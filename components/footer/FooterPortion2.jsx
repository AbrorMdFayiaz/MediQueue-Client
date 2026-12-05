import Link from 'next/link'
import React from 'react'

const FooterPortion2 = () => {
  return (
    <div className='space-y-4'>
        <h1 className='text-white text-xl font-semibold'>Learning Services</h1>
        <ul className='flex flex-col gap-3'>
            <Link href="/">Find a Tutor</Link>
            <Link href="/products">Become a Tutor</Link>
            {/* <Link href="/profile"></Link> */}
        </ul>
    </div>
  )
}

export default FooterPortion2


// Learning services
// Find a tutor
// Become a tutor
// Session tokens