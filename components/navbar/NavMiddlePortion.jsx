"use client"
import React from 'react'
import NavLink from './NavLink';
import Link from 'next/link';
import { authClient } from '@/app/lib/auth-client';
// import { usePathname } from 'next/navigation';

const NavMiddlePortion = () => {


      const { data: session } = authClient.useSession();
      console.log(session?.user, "see");
      const user = session?.user;
    //   console.log(user, "user-goggle");

    const navLinksDisplay = user ? [ "Home","Tutors", "Add Tutor", "My Tutors", "My Booked Sessions" ] : [ "Home","Tutors" ];
    const navLinks = user ? [ "", "tutors", "addTutor", "myTutors", "myBookedSessions" ] : [ "", "tutors" ];
        // const navLinks = ["Home","Products","My Profile"];
    // const navRoutes = ["/", "/products","/profile"]
    return (
        <>
        {navLinks.map((link, i) => {
            return <NavLink key={i} route={`/${link}`} item={navLinksDisplay[i]} ></NavLink>
        })}
        </>
    )
}

export default NavMiddlePortion

//     <ul className="menu">
//       <li><button>Item 1</button></li>
//       <li>
//         <button>Parent</button>
//         <ul>
//           <li><button>Submenu 1</button></li>
//           <li><button>Submenu 2</button></li>
//         </ul>
//       </li>
//       <li><button>Item 3</button></li>
//     </ul>
//   </div>
// </div>
