import Link from 'next/link'
import React from 'react'
import { FaArrowRight } from 'react-icons/fa'

const TopSection = () => {
  return (
    <div>
        <section className='flex justify-between pb-10 items-start'>
            <article className='space-y-4'>
                <h3 className=' text-2xl  sm:text-3xl font-black text-base-content'>Top tutors</h3>
                <h1 className='text-gray-600  text-sm sm:text-xl font-semibold '>A few of the tutors with seats open right now.</h1>
            </article>
        </section>
    </div>
  )
}

export default TopSection