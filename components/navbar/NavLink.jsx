import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

const NavLink = ({className, item,route}) => {
    const currentRoute = usePathname();
    // let activePathStyle="";
    // if(route==currentRoute){
    //     const activePathStyle=" "
    // }

  return (
    <Link href={route} className={`mr-auto lg:my-auto text-base font-extrabold px-4 py-2 ${className} ${ route==currentRoute?"bg-base-300 rounded-lg ":""} `}>{item}</Link>
  )
}

export default NavLink;