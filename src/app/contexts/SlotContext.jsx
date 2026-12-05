"use client";
import React, { createContext, useContext, useState } from 'react'
import { authClient } from '../lib/auth-client';


const slotContext = createContext();
export const SlotProvider = ({ children }) => {

  const [activeSlots, setActiveSlots] = useState("");
  const [refreshBookingStatus, setRefreshBookingStatus] = useState(false);



  const fetchSlots = async (tutorId) => {

    // tokens
    const { data: tokenData, error } = await authClient.token()
    if (error) {
      // handle error
    }
    if (tokenData) {
      const jwtToken = tokenData.token
      // Use this token for authenticated requests to external services
    }

    const res = await fetch(`http://localhost:4000/tutorDetails/${tutorId}`, {
      headers: {
        Authorization: `Bearer ${tokenData.token}`
      }
    });
    const data = await res.json();
    const slot = data.slot;
    console.log(data, "data in action for fetch *slots*");
    setActiveSlots(slot);
  }
  //         app.get('/tutorDetails/:id', async (req, res) => {
  //   const id = req.params.id;
  //   const query = { _id: new ObjectId(id) };
  //   const result = await collection.findOne(query);
  //   console.log(result , "tutorDetails in backend * ");
  //   res.send(result);
  // });
  return (
    <slotContext.Provider value={{ activeSlots, fetchSlots, setRefreshBookingStatus }}>
      {children}
    </slotContext.Provider>
  )
}

export default slotContext

export const useSlots = () => useContext(slotContext);