"use client"
import { useSlots } from '@/app/contexts/SlotContext';
import { authClient } from '@/app/lib/auth-client';
import React, { useState } from 'react'

const BookingStatus = ({ studentId ,tutorId }) => {

    const {setRefreshBookingStatus } = useSlots();

    const [isBooked, setIsBooked] = useState(false);


    const newBookingStatus = async () => {

      // tokens 
      const { data : tokenData  , error } = await authClient.token()
      if (error) {
        // handle error
      }
      if (tokenData) {
        const jwtToken = tokenData.token
        // Use this token for authenticated requests to external services
      } 
      
    const bookingInfo = await fetch(`http://localhost:4000/bookingInfo/${tutorId}/${studentId}`, {
      headers: {
        Authorization: `Bearer ${tokenData.token}`
      }
    });
    const data = await bookingInfo.json();
    // console.log(data.isBooked, "bookingInfo in card buttons component GG");
    setIsBooked(data.isBooked);
}
newBookingStatus();

  return (
    <div className={`w-full rounded-xl border px-4 py-3 text-sm font-bold ${
  isBooked
    ? "bg-green-100 border-green-200 text-green-900"
    : "bg-amber-50 border-amber-200 text-amber-800"
}`} disabled>
        Booking Status: {isBooked ? "Booked" : "Not Booked"}
    </div>
  )
}

export default BookingStatus