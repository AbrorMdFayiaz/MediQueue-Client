"use server";

import { actionForFetch } from "@/app/(base)/(pages)/tutorDetails/[id]/actionForFetch";
import { auth } from "@/app/lib/auth";
import { router } from "better-auth/api";
import { headers } from "next/headers";
import { toast } from "react-toastify";

// action for booking the session
export const sessionBookingAction = async (tutorId , studentId, setIsBooked) => {


      const {token} = await auth.api.getToken({
    headers: await headers()
  })


    const res = await fetch(`${process.env.SERVER_URL}/bookSession`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(
            { tutorId : tutorId ,
             studentId : studentId
            }),
    });

    if (res.ok) {
        // toast.success("Session Booked Successfully");
        // actionForFetch(tutorId);
        // setIsBooked(true);
        res.message = "success";
    }

    if (!res.ok) {
        // throw new Error("Failed to book session");
        res.message = "failure";
    } 
    return res.json();
}
// action for cancelling the session
export const sessionCancellingAction = async (tutorId , studentId, setIsBooked) => {

    const {token} = await auth.api.getToken({
    headers: await headers()
  })

  
    const res = await fetch(`${process.env.SERVER_URL}/cancelSession`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(
            { tutorId: tutorId,
             studentId: studentId }),
    });

    if (res.ok) {
        // toast.success("Session Cancelled Successfully");
        // setIsBooked(false);
        res.message = "success";
    }

    if (!res.ok) {
        // throw new Error("Failed to cancel session");
        res.message = "failure";
    }

    return res.json();
}