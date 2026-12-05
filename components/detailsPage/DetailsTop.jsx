import Link from 'next/link'
import React from 'react'
import { FaArrowLeft } from 'react-icons/fa'

const DetailsTop = () => {
  return (
    <div className=' bg-base-200 pt-5  px-3 sm:px-0'>
        <article className='container mx-auto '>
            <Link href={"/tutors"} className='hover:text-orange-600 hover:font-bold my-auto'> <FaArrowLeft className='inline-block my-auto'></FaArrowLeft> Back to Tutors</Link>
        </article>
    </div>
  )
}

export default DetailsTop