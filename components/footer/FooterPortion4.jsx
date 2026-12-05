import Link from 'next/link'
import React from 'react'
import { BsTwitterX } from 'react-icons/bs'
import { FaLocationDot } from 'react-icons/fa6'
import { IoIosMail } from 'react-icons/io'
import { IoCall } from 'react-icons/io5'

const FooterPortion4 = () => {
  return (
    <div className='space-y-4'>
        <h1 className='text-white text-xl font-semibold'>Follow Us</h1>
        <ul className='flex flex-col gap-3'>
            <Link href="/"><BsTwitterX /></Link>
            <Link href="/">Facebook</Link>
            <Link href="/">LinkedIn</Link>
        </ul>
    </div>
  )
}

export default FooterPortion4




