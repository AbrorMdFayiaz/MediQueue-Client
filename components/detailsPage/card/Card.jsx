import { actionForFetch } from "@/app/(base)/(pages)/tutorDetails/[id]/actionForFetch";
import Image from "next/image";
import { FaArrowRight, FaStar } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import CardButtons from "./CardButtons";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import InteractiveSlot from "./InteractiveSlot";
import BookingStatus from "./BookingStatus";

const Card = async ({ id }) => {
  console.log(id, "id in card -**");
  const tutorDetails = await actionForFetch(id);
  // console.log(tutorDetails, "tutorDetails in card -** PPPPPP");
  const item = tutorDetails;


//  getting session data from better-auth for user / students info / email
  const session = await auth.api.getSession({
  headers: await headers()
});

console.log(session, session?.user?.email, "session data in card component MM");




// formatting class days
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

  return (
    <div className="bg-base-200 py-10 px-3 sm:px-0">
      <article className="card bg-base-100 shadow-sm container mx-auto max-w-5xl rounded-2xl border border-base-300">
        <div className="flex flex-col md:flex-row gap-10 items-start p-6 md:p-10">
          {/* Left Section : Image */}
{/* image */}
          <section className="my-auto w-full md:w-2/5 shrink-0">
            <figure className="relative">
              {item.photoUrl ? (
                <Image
                  src={item.photoUrl || ""}
                  alt="Shoes"
                  height={1200}
                  width={800}
                  className="rounded-2xl w-full h-auto aspect-square object-cover shadow-md
                  "
                ></Image>
              ) : (
                <span className="text-warning"> Image Not Available </span>
              )}
            </figure>
          </section>

          {/*  Right Section */}
          <section className="flex-1 w-full">
          <section className="space-y-4">
            {/* tutor Name */}
            <h2 className="card-title font-black text-xl md:text-3xl">
              {item.name}
            </h2>

            {/* 2 Badges - teaching mode & Slot */}
            <section className="flex gap-4 flex-col sm:flex-col md:flex-row ">
              <p className="badge rounded-2xl text-orange-800 bg-orange-100 border-orange-200 font-bold">
                Teaching Mode: {item.teachingMode}
              </p>
              {/* Slot Availability - interactive made using context api */}
              <InteractiveSlot></InteractiveSlot>
            </section>

            {/* booking status */}

            <BookingStatus  studentId={session?.user?.email} tutorId={item._id} ></BookingStatus>
{/* email */}
            <p className="text-sm font-semibold text-base-content/70">
              Email: {item.email}
            </p>
            {/* Subject */}
            <p className="text-sm font-semibold text-base-content/70">
              Subject: {item.subject}
            </p>
            {/* Location */}
            { item.location && (
              <p className="text-sm font-semibold text-base-content/70">
                Location: {item.location}
              </p>
            )}
            {/*Instute & Experience */}
            <p className="w-fit rounded-lg bg-green-100 text-green-800 px-3 py-1 text-sm font-bold">
              Institute & Experience: {item.institutionAndExperience}
            </p>
          </section>
          {/*weekly  class days */}
          <p className="mt-4 text-sm font-semibold text-base-content/70">
            Weekly Class Days: {formatDays(item.days)}
          </p>
          {/* Class Hours */}
          <p className="mt-1 text-sm font-semibold text-base-content/70">
            Class Hours: { new Date(`1970-01-01T${item.startTime}`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })} - {new Date(`1970-01-01T${item.endTime}`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })}
          </p>
          {/* starting Date */}
          <p className="mt-1 text-sm font-semibold text-base-content/70">
            Starting Date: {new Date(item.startDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }).replace(/(\d+) (\w+) (\d+)/, "$1 $2, $3")}
          </p>
          {/* Fee */}
            {/* Price */}

            <article className="flex items-end mt-5">
              <h3 className="font-black text-xl md:text-3xl">${item.fee} </h3>
              <p className="text-gray-400 text-sm md:text-base font-bold ml-1">
                 (Per month)
              </p>
            </article>

          {/* Divider */}
          <div className="divider"></div>
          <section className="grid grid-cols-4  gap-4 py-4">
            {/* 2 Buttons - book session & cancel session */}
            <CardButtons studentId={session?.user?.email} tutorId={item._id}></CardButtons>
            </section>
          {/* end */}
          </section>
        </div>
      </article>
      <ToastContainer />
    </div>
  );
};

export default Card;
