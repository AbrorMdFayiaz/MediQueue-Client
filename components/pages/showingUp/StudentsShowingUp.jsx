import React from 'react'
import ShowTop from './ShowTop'
import ShowCards from './ShowCards'

const StudentsShowingUp = () => {
  return (
    <section className='bg-base-200 p-10'>
         <div className='text-center container mx-auto'>
             <ShowTop></ShowTop>
             <ShowCards></ShowCards>
         </div>
    </section>
  )
}

export default StudentsShowingUp