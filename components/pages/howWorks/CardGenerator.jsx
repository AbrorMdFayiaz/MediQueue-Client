import { Avatar, Card } from '@heroui/react'
import React from 'react'
import { MdWaterDrop } from 'react-icons/md'

const CardGenerator = ({icon, title, description}) => {
  return (
    <div>
      <Card className=" gap-2 bg-base-100 p-6 rounded-2xl h-full">
        <div className=' p-2.5 w-fit rounded-xl text-5xl'>
        {icon}
        </div>
        <Card.Header>
          <Card.Title className='text-xl font-bold pt-2 pb-3.5'>{title}</Card.Title>
          <Card.Description className='font-medium text-gray-500'>{description}</Card.Description>
        </Card.Header>
      </Card>
    </div>
  )
}

export default CardGenerator