"use client"
import { useSlots } from '@/app/contexts/SlotContext';
import React, { useEffect, useState } from 'react'
import { bookingInfoAction } from './bookingInfoAction';



const BookingStatus = ({ studentId ,tutorId }) => {

    const { refreshBookingStatus ,setRefreshBookingStatus } = useSlots();

    const [isBooked, setIsBooked] = useState(false);

useEffect(  () => {
    const newBookingStatus = async () => {
try {
    const bookingInfo = await bookingInfoAction(tutorId, studentId);
    // console.log(data.isBooked, "bookingInfo in card buttons component GG");
    setIsBooked(bookingInfo.isBooked);
} catch (error) {
    console.error("Error fetching booking information:", error);
}
    }


newBookingStatus();

},[studentId, tutorId , refreshBookingStatus]);




  return (
    <div className={`w-full rounded-xl border px-4 py-3 text-sm font-bold ${
  isBooked
    ? "bg-green-100 border-green-200 text-green-900"
    : "bg-amber-50 border-amber-200 text-amber-800"
}`} disabled >
        Booking Status: {isBooked ? "Booked" : "Not Booked"}
    </div>
  )
}

export default BookingStatus