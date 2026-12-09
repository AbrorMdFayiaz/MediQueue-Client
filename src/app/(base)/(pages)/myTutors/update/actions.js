"use server";

import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";




export const updateTutorAction = async (tutorId, tutorData) => {
  


  try {

    const {token} = await auth.api.getToken({
      headers: await headers()
  });
  if (!token) {
    return { error: "Please login first." };
  }

    const response = await fetch(`${process.env.SERVER_URL}/tutorUpdate/${tutorId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(tutorData)
    });

    console.log(tutorData, "updated tutor data in update form component +K ");
    if (!response.ok) {
      throw new Error('Failed to update tutor');
    }

    return await response.json();
  } catch (error) {
    return { error: error.message };
  }
};

export const deleteTutorAction = async (tutorId) => {
  try {


      const {token} = await auth.api.getToken({
    headers: await headers()
  });

  if (!token) {
    return { error: "Please login first." };
  }

    const response = await fetch(`${process.env.SERVER_URL}/tutorDelete/${tutorId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Failed to delete tutor');
    }

    return await response.json();
  } catch (error) {
    return { error: error.message };
  }
};