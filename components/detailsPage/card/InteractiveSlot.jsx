"use client"
import React from 'react'
import { useSlots } from '@/app/contexts/SlotContext';

const InteractiveSlot = () => {

const { activeSlots, fetchSlots } = useSlots();
  return (
    <>
                   { activeSlots === 0 ? <p className="badge rounded-2xl bg-red-100 border-red-200 text-red-900 font-bold">
                    No available slots left.
              </p>
              :
                     <p className="badge rounded-2xl bg-green-100 border-green-200 text-green-900 font-bold">
                    {`Slot available (${activeSlots})`}
              </p>
                   }
                   </>
                  
  )
}

export default InteractiveSlot
