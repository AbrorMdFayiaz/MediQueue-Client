"use server"

import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

export const getMyTutors = async () => {

        // session / user data from better-auth
  const session = await auth.api.getSession({
    headers: await headers()
  });


  // 

    const {token} = await auth.api.getToken({
    headers: await headers()
  })

      console.log(session,session?.user?.email, "session data in sever action for my tutors page");
    
      const myTutors = fetch(`${process.env.SERVER_URL}/myTutors?addedBy=${session?.user?.email}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(res => res.json())
      .then(data => {
        console.log(data, "my tutors data");
        return data;
      });
      console.log(myTutors, "my tutors in my tutors page");
    
      return myTutors;
}