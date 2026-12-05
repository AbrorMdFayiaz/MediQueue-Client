import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const CardGenerator = ({item:a}) => {


// 
// done to show class days in a organized / standard manner .
const weekDays = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

function formatDays(days = []) {
  if (!days.length) return "";

  if (days.length === 7) return "Every day";

  // Find where the consecutive sequence starts
  const startIndex = weekDays.findIndex(
    (day, i) =>
      days.includes(day) &&
      !days.includes(weekDays[(i + 6) % 7])
  );

  // Arrange days in weekday order
  const orderedDays = [];

  for (let i = 0; i < 7; i++) {
    const day = weekDays[(startIndex + i) % 7];

    if (days.includes(day)) orderedDays.push(day);
  }

  // Group consecutive days
  const groups = [];
  let group = [orderedDays[0]];

  for (let i = 1; i < orderedDays.length; i++) {
    const prev = weekDays.indexOf(orderedDays[i - 1]);
    const current = weekDays.indexOf(orderedDays[i]);

    if (current === (prev + 1) % 7) {
      group.push(orderedDays[i]);
    } else {
      groups.push(group);
      group = [orderedDays[i]];
    }
  }

  groups.push(group);

  return groups
    .map(g => g.length > 1 ? `${g[0]}-${g[g.length - 1]}` : g[0])
    .join(", ");
}
// 
// 

console.log(a._id , "card generator item");




// {
//   "_id": {
//     "$oid": "6b07595169ef276c23f5d101"
//   },
//   "name": "Tariqul Islam",
//   "email": "tariqul.islam.tutor@gmail.com",
//   "password": "Pass1234",
//   "photoUrl": "https://i.pravatar.cc/150?img=11",
//   "subject": "math",
//   "teachingMode": "online",
//   "fee": 25,
//   "slot": 15,
//   "location": "Dhaka",
//   "institutionAndExperience": "BUET, 4 years experience",
//   "startDate": "2026-12-01",
//   "endDate": "2027-05-31",
//   "startTime": "16:00",
//   "endTime": "17:30",
//   "days": [
//     "Sat",
//     "Mon",
//     "Wed"
//   ],
//   "addedBy": "abror.md.02@gmail.com",
//   "slotContainer": []
// }


  return (
    <div className='min-w-0'>
        <article className="card bg-base-100 shadow-sm h-full">
            <section className='relative h-full'>
                <div className="badge absolute  top-4 sm:top-13 left-4 sm:left-13 text-base-content font-bold shadow-lg">{a.subject}</div>
                <figure className="sm:px-10 sm:pt-10">
                    <Image
                      src={a.photoUrl || "https://i.pravatar.cc/150?img=11"}
                      alt={a.alt || "profile"}
                      height={600}
                      width={600}
                      className="rounded-xl block w-full h-auto aspect-[4/3] object-cover" ></Image>
                </figure>
            </section>
          <div className="card-body ">
            <h2 className="card-title font-bold">{a.name}</h2>
              <p className='badge rounded-2xl bg-green-100 border-green-200 text-green-900 font-bold leading-4 py-3 sm:py-6  h-auto whitespace-normal text-left'>{a.institutionAndExperience}</p>
            <section  className="text-base font-semibold text-gray-500 space-y-2 py-5">
            <p className='my-auto flex'><span className='text-3xl  shrink-0' >🕒 </span> <span className='inline-block my-auto pl-3 min-w-0 break-words' > {formatDays(a.days)}, {a.startTime} - {a.endTime} </span></p>
            <p className='my-auto flex'><span className='text-3xl  shrink-0' >📍</span> <span className='inline-block my-auto pl-3 min-w-0 break-words' > {a.location} · {a.teachingMode}</span></p>
            <p className='my-auto flex'><span className='text-3xl  shrink-0' >🎟️</span> <span className='inline-block my-auto pl-3 min-w-0 break-words' > {a.slot} slots left</span></p>
            </section>
            <div className="divider"></div>
            <section className='flex justify-between'>
                <article className=''>
                    <p>Price</p>
                    <h3 className='font-black text-xl sm:text-2xl'>${a.fee} <span className=' text-sm sm:text-lg font-semibold text-gray-400'>per hour</span></h3>
                </article>
              <Link href={`/tutorDetails/${a._id}`} className="btn bg-warning rounded-xl text-base-300 hover:bg-orange-500 hover:text-white mt-auto text-xs sm:text-sm">Book Session</Link>
            </section>
          </div>
        </article>
    </div>
  )
}

export default CardGenerator