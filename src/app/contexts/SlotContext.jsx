"use client";
import React, { createContext, useContext, useState } from 'react'
import { tutorDetailsAction } from './tutorDetailsAction';


const slotContext = createContext();
export const SlotProvider = ({ children }) => {

  const [activeSlots, setActiveSlots] = useState("");
const [refreshBookingStatus, setRefreshBookingStatus] = useState(false);



  const fetchSlots = async (tutorId) => {

      try {
        const data = await tutorDetailsAction(tutorId);
        setActiveSlots(data.slot);
      } catch (error) {
        console.error("Error fetching slots:", error);
      }
    
  };

  //         app.get('/tutorDetails/:id', async (req, res) => {
  //   const id = req.params.id;
  //   const query = { _id: new ObjectId(id) };
  //   const result = await collection.findOne(query);
  //   console.log(result , "tutorDetails in backend * ");
  //   res.send(result);
  // });
  return (
    <slotContext.Provider value={{ activeSlots, fetchSlots, refreshBookingStatus, setRefreshBookingStatus }}>
      {children}
    </slotContext.Provider>
  )
}

export default slotContext

export const useSlots = () => useContext(slotContext);