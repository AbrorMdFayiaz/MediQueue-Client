"use server"

import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

export const deleteMyBookedSession = async (tutorId) => {


  const {token} = await auth.api.getToken({
    headers: await headers()
  })


    // ger session / user data from better-auth
    const session = await auth.api.getSession({
        headers: await headers()
      });
          console.log(session,session?.user?.email, "session data in sever action for my tutors page");
        
          const myTutors = fetch(`${process.env.SERVER_URL}/deleteMyBookedSession?tutorId=${tutorId}&studentId=${session?.user?.email}`, {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
          .then(res => res.json())
          .then(data => {
            console.log(data, "cancelled booked sessions data KKll");
            return data;
          });
}