"use client";
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { sessionBookingAction, sessionCancellingAction } from './sessionActions';
import { authClient } from '@/app/lib/auth-client';
import { useSlots } from '@/app/contexts/SlotContext';
import { bookingInfoAction } from './bookingInfoAction';

const CardButtons = ({ studentId ,tutorId }) => {

const [isBooked, setIsBooked] = useState( "waiting" );

const { activeSlots, fetchSlots, setRefreshBookingStatus } = useSlots();

useEffect(  () => {

 const initialState = async () => {
 await  buttonHandler();
//  console.log( await buttonHandler(),isBooked, "isBooked in card  kk buttons component MgggM");
  }
  initialState();
},[studentId, tutorId]);

const { data: session } = authClient.useSession();
console.log(session?.user?.email, "session data in card buttons component MM");




// const fetchTutorDetails = async () => {
//   const res = await fetch(`http://localhost:4000/tutorDetails/${tutorId}`, {
//   });
//   set
//   return await res.json();
// };

const buttonHandler = async () => {

  // const { data : tokenData  , error } = await authClient.token()
  // if (error) {
  //   // handle error
  // }
  // if (t) {
  //   const jwtToken = data.token
  //   // Use this token for authenticated requests to external services
  // }

  // const token = tokenData?.token;


  // const tutorDetails = await fetchTutorDetails();

  // const bookingInfo = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/bookingInfo/${tutorId}/${studentId}` , {
  //   headers: {
  //     Authorization: `Bearer ${token}`
  //   }
  // });


  // const bookingInfo = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/bookingInfo/${tutorId}/${studentId}` , {
  //   headers: {
  //     Authorization: `Bearer ${token}`
  //   }
  // });

  const data = await bookingInfoAction(tutorId, studentId);

  console.log(data.isBooked, "bookingInfo in card buttons component GG");
  setIsBooked(data.isBooked);
  console.log(data.isBooked, "isBooked in card buttons component GGkklll");
  await fetchSlots(tutorId);
  return data.isBooked;
}
  return (
      <>

      { (activeSlots=== 0 && isBooked === false ) && <button className="col-span-4 btn h-auto min-h-12 py-3 w-full rounded-xl whitespace-normal text-center text-sm font-bold shadow-none disabled:bg-red-50 disabled:text-red-700 disabled:border disabled:border-red-200 disabled:opacity-100" disabled>This session is fully booked. You can't join at the moment.</button> }
      
      { 
     ( activeSlots=== 0 && isBooked === true )? <button className="col-span-4 btn h-auto min-h-12 py-3 w-full rounded-xl whitespace-normal text-center text-sm font-bold shadow-none disabled:bg-green-100 disabled:text-green-900 disabled:border disabled:border-green-200 disabled:opacity-100" disabled>Now the session is fully booked.</button>
    : ""    
    }


  <>
  { (activeSlots !== 0) ? (

       isBooked == "waiting" ? <button className="text-md font-bold col-span-2 xl:col-span-3 btn btn-primary rounded-2xl bg-gray-200 text-gray-500 border-none py-6 lg:text-base w-full" disabled>Waiting...</button> : isBooked === false ?
          (  <button
      onClick={async () => { 
        
        const response = await sessionBookingAction(tutorId , studentId);
        console.log(response, "response from booking action VV ");

          if (response.code === "BOOKING_NOT_AVAILABLE_YET") {
            toast.info(response.message);
            return;
  }

        if (response.message == 'Booking successful') {
          toast.success("Session Booked Successfully");
          await buttonHandler();
            setRefreshBookingStatus(prev => !prev);
        } else {
          toast.error("Failed to book session"); 
        }
    
    }
    }
        className="text-md font-bold col-span-2 xl:col-span-3 btn rounded-xl border-none bg-warning hover:bg-amber-500 text-white py-6 lg:text-base w-full border-2 border-amber-500"
        > 
                Book Session
              </button> )
      : (
                    <button
              className="text-md font-bold  py-6  lg:text-base w-full col-span-2 btn rounded-xl bg-white border border-red-300 text-red-500 hover:bg-red-50 whitespace-nowrap border-2"
              onClick={async () => {
               const response = await sessionCancellingAction(tutorId , studentId);
               console.log(response, "response from cancelling action VV ");
               if (response.message == "Session cancelled successfully") {
                toast.success("Session Cancelled Successfully");
                await buttonHandler();
                  setRefreshBookingStatus(prev => !prev);
               } else {
                toast.error("Failed to cancel session"); 
              }
                }
              }
                >
                Cancel Session
              </button> )
      

    )
 : ""
 }

  </>
                  </> 
  )
}

export default CardButtons