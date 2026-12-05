import Link from 'next/link'
import React from 'react'
import { FaSun } from 'react-icons/fa'

const NavLeftPortion = () => {
  return (
    <Link className='' href={"/"}>
        <h1 className="text-sm sm:text-xl font-bold sm:ml-3 whitespace-nowrap">Medi<span className='text-white ml-2 bg-warning to-violet-600 p-2 rounded-tr-md rounded-bl-md rounded-tl-xl rounded-br-xl shrink-0'> Queue</span></h1>
    </Link>
  )
}

export default NavLeftPortion