"use server";

import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

// import { revalidatePath } from 'next/cache'
// import { auth } from '@/lib/auth'
// import { db } from '@/lib/db'

export async function addTutorAction(newTutor) {
  try {

    const { token } = await auth.api.getToken({
      headers: await headers()
    });


    // newTutor =

    console.log("formData in server action", newTutor);

    const response = await fetch(`${process.env.SERVER_URL}/addTutors`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(newTutor),
      // …
    });

    const result = await response.json();

    // in backend --> res.status(400).send({ message: "Tutor with this email already exists" }); ,so now checking if response.ok is false, then console.log the message from backend
    if (!response.ok) {
      // const errorData = await response.json();
      // toast.error(errorData.message);

      return {
        success: false,
        message: result.message || "An error occurred.",
      };

      // console.error("Error from server:", errorData.message);
    }

    // if (response.ok) {
    //   const data = await response.json();
    //   console.log("Response from server:", data);
    //   // revalidatePath('/addTutor');
    //   // revalidatePath('/tutors');
    //   // toast.success("Tutor added successfully.");
    //   return data;
    // }

    return {
      success: true,
      message: result.message || "Tutor successfully added.",
    };

  } catch (error) {
    console.error("Add tutor action error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}