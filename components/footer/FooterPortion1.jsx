import Link from 'next/link'
import React from 'react'
import { FaSun } from 'react-icons/fa'
import { IoLogoFacebook, IoLogoInstagram, IoLogoPinterest, IoLogoTwitter } from 'react-icons/io'

const FooterPortion1 = () => {
  return (
    <div className='space-y-4'>
            <div className='flex gap-4 items-center'>
                    <Link className='' href={"/"}>
        <h1 className="text-xl font-bold ml-3 text-white">Medi<span className='text-white ml-2 bg-warning to-violet-600 p-2 rounded-tr-md rounded-bl-md rounded-tl-xl rounded-br-xl'> Queue</span></h1>
    </Link>
            </div>
            <p>Book a tutor, get a token, show up. No clashes, no phone tag.</p>
    </div>
  )
}

export default FooterPortion1


// Medi
// Queue
// Book a tutor, get a token, show up. No clashes, no phone tag.