"use server"

import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

export const getMyBookedSessions = async () => {

  const {token} = await auth.api.getToken({
    headers: await headers()
  })

        // session / user data from better-auth
  const session = await auth.api.getSession({
    headers: await headers()
  });
      console.log(session,session?.user?.email, "session data in sever action for my tutors pageoo >>>>>>");
    
      const myTutors = await fetch(`${process.env.SERVER_URL}/myBookedSessions?student=${session?.user?.email}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      const data = await myTutors.json();
    //   console.log(myTutors, "my tutors in my tutors page");
    
      return { sessions: data , studentName: session?.user?.name };
}