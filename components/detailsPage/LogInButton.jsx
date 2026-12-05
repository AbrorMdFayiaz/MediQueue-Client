"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'
import { PiSignInBold } from 'react-icons/pi';

const LogInButton = () => {
        const params= usePathname();
  return (
              <Link
            href={`/signin?callbackUrl=${encodeURIComponent(params)}`}  
            className="btn btn-primary rounded-2xl bg-linear-to-br from-orange-300 to-violet-600 border-none p-6 text-white font-bold text-base"
          >
            <PiSignInBold />
            Sign In
          </Link>
  )
}

export default LogInButton