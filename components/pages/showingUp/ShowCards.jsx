import React from 'react'
import ShowCardGenerator from './ShowCardGenerator'

const ShowCards = () => {
  return (
    <div className='grid sm:grid-cols-3 md:grid-cols-4 gap-6 pt-10'>
        <ShowCardGenerator name={"8+"} smallDescription={"active tutors"} ></ShowCardGenerator>
        <ShowCardGenerator name={"51"} smallDescription={"open seats"}></ShowCardGenerator>
        <ShowCardGenerator name={"240"} smallDescription={"sessions booked"}></ShowCardGenerator>
        <ShowCardGenerator name={"0"} smallDescription={"time clashes"} ></ShowCardGenerator>
    </div>
  )
}

export default ShowCards


