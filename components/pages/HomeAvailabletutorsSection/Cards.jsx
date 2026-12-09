import CardGenerator from "./CardGenerator";

const Cards = async () => {


  const res = await  fetch(`${process.env.SERVER_URL}/tutorsTopThree`)
  const data = await res.json() ;
  return (
    <div className='grid xl:grid-cols-3 sm:grid-cols-1 md:grid-cols-2 gap-5'>

      {
        data.map((item,i)=> <CardGenerator item={item} key={i}></CardGenerator>)
      }
    </div>
  )
}

export default Cards


// KKL


// import React from 'react'
// import CardGenerator from './CardGenerator'
// import { auth } from '@/app/lib/auth'
// import { headers } from 'next/headers'

// const Cards = async () => {

//   const { token } = await auth.api.getToken({
//     headers: await headers()
//   })

//   console.log("JWT Token:", token)

//   const res = await fetch(
//     `${process.env.SERVER_URL}/tutorsTopThree`,
//     {
//       headers: {
//         Authorization: `Bearer ${token}`
//       },
//       cache: 'no-store'
//     }
//   )

//   console.log("Response Status:", res.status)

//   const data = await res.json()

//   console.log("Backend Response:", data)
//   console.log("Is Array:", Array.isArray(data))

//   if (!res.ok) {
//     throw new Error(
//       `Backend error ${res.status}: ${JSON.stringify(data)}`
//     )
//   }

//   if (!Array.isArray(data)) {
//     throw new Error(
//       `Expected an array but received: ${JSON.stringify(data)}`
//     )
//   }

//   return (
//     <div className='grid xl:grid-cols-3 sm:grid-cols-1 md:grid-cols-2 gap-5'>
//       {data.map((item, i) => (
//         <CardGenerator item={item} key={item._id || i} />
//       ))}
//     </div>
//   )
// }

// export default Cards