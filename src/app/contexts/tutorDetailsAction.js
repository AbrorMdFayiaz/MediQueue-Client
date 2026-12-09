"use server";

import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

export const tutorDetailsAction = async (tutorId) => {

  const { token } = await auth.api.getToken({
    headers: await headers()
  });

  const res = await fetch(`${process.env.SERVER_URL}/tutorDetails/${tutorId}`, {
    headers: {
      Authorization: `Bearer ${token}`
    },
    cache: "no-store"
  });

  
  if (!res.ok) throw new Error("Failed to fetch tutor details");

  return res.json();
};
