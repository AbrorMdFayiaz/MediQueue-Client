import React from 'react'
import ExpertTop from './HowWorksTop'
import Cards from './Cards'

const HowWorks = () => {
  return (
    <div className='bg-orange-50 py-20 px-2 sm:px-0'>
        <div className='container mx-auto space-y-4'>
            <ExpertTop></ExpertTop>
            <Cards></Cards>
        </div>
    </div>
  )
}

export default HowWorks