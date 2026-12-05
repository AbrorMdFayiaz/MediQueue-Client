"use server";

import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

export const actionForFetch = async (id) => {

    const {token} = await auth.api.getToken({
    headers: await headers()
  })


  const res = await fetch(
    `${process.env.SERVER_URL}/tutorDetails/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
  const data = await res.json();
  // console.log(data, "data in action for fetch **");
  return data;
};