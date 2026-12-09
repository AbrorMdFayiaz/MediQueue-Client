"use server";

import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

// Booking information
export const bookingInfoAction = async (tutorId, studentId) => {

  const { token } = await auth.api.getToken({
    headers: await headers()
  });

  const res = await fetch(
    `${process.env.SERVER_URL}/bookingInfo/${tutorId}/${encodeURIComponent(studentId)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      },
      cache: "no-store"
    }
  );

  if (!res.ok) throw new Error("Failed to fetch booking information");

  return res.json();
};