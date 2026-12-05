import React from 'react'
import CardGenerator from './CardGenerator'
import { MdWaterDrop } from 'react-icons/md'
import { FaHatCowboy, FaShieldAlt } from 'react-icons/fa'

const Cards = () =>{
  const cardDatas = [
    {
      icon: "🔎",
      title: "Pick a tutor",
      description: "Search by name or filter by session start date."
    },
    {
      icon: "📝",
      title: "Fill in the booking form",
      description: "Your name, phone and email are checked against the open seats."
    },
    {
      icon: "🎟️",
      title: "Get your token",
      description: "Keep it in My Booked Sessions and cancel if plans change."
    }
  ];
  return (
    <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-6 pt-10'>
      {cardDatas.map((item, i) => (
        <CardGenerator 
          key={i}
          icon={item.icon}
          title={item.title}
          description={item.description}
        />
      ))}

    </div>
  )
}

export default Cards