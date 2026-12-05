// import React from "react";
// import "animate.css";
// import { FaArrowRight } from "react-icons/fa";
// import Link from "next/link";
// import { Button } from "@heroui/react";

// const Banner = () => {
//   return (
//     <div className="bg-base-200">
//       {/* <div className="hero min-h-screen container mx-auto"> */}
//         {/* <div className="hero-content flex-col lg:flex-row gap-10"> */}
//           <div>
//             {/* coursel start */}


// <section className="pt-5 mx-auto container rounded-lg">
//               <div className=" carousel w-full rounded-lg   bg-info-content">

//   <div id="slide1" className="carousel-item relative w-full grid grid-cols-2 md:grid-cols-2 gap-4 items-center justify-center">
// <section>
// <article>
//       <h1 className="text-3xl font-bold text-base-100">Find the right tutor in minutes</h1>
//       <p className="text-base-300">Your digital session token is your proof of seat. Cancel any time from your dashboard.</p>
//       <Button>Browse</Button>
//       </article>
//     <img
//       alt="Tailwind CSS slide example"
//       src="https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp"
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide4" className="btn btn-circle">❮</a>
//       <a href="#slide2" className="btn btn-circle">❯</a>
//     </div>
//       </section>
//   </div>



//   <div id="slide2" className="carousel-item relative w-full">
//     <img
//       alt="Tailwind CSS slide example"
//       src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide1" className="btn btn-circle">❮</a>
//       <a href="#slide3" className="btn btn-circle">❯</a>
//     </div>
//   </div>
//   <div id="slide3" className="carousel-item relative w-full">
//     <img
//       alt="Tailwind CSS slide example"
//       src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide2" className="btn btn-circle">❮</a>
//       <a href="#slide4" className="btn btn-circle">❯</a>
//     </div>
//   </div>
//   <div id="slide4" className="carousel-item relative w-full">
//     <img
//       alt="Tailwind CSS slide example"
//       src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide3" className="btn btn-circle">❮</a>
//       <a href="#slide1" className="btn btn-circle">❯</a>
//     </div>
//   </div>
// </div>
// </section>

// {/* coursel end */}

//           {/* </div> */}
//         {/* </div> */}
//       </div>
//     </div>
//   );
// };


// export default Banner;





"use client"; // Keep this if you are using Next.js App Router
import React, { useState } from "react";
import "animate.css";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import { Button } from "@heroui/react";

const Banner = () => {
  // 
  const [activeSlide, setActiveSlide] = useState(1);

  const goToSlide = (e, id) => {
  e.preventDefault();
  setActiveSlide(id);
  document.getElementById(`slide${id}`)?.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "start",
  });
};

  const slides = [
    {
      id: 1,
      title: "Find the right tutor in minutes",
      description:
        "Your digital session token is your proof of seat. Cancel any time from your dashboard.",
      buttonText: "Browse",
      image:
        "https://images.pexels.com/photos/5428267/pexels-photo-5428267.jpeg",
    },
    {
      id: 2,
      title: "Slots update the moment you book",
      description:
        "Live seat counts mean you never join a class that is already full.",
      buttonText: "Browse tutors",
      image:
        "https://images.pexels.com/photos/5212342/pexels-photo-5212342.jpeg",
    },
    {
      id: 3,
      title: "Learn from top verified mentors",
      description:
        "Filter by subject, schedule, and availability to match your study goals.",
      buttonText: "Explore",
      image:
        "https://images.pexels.com/photos/8922799/pexels-photo-8922799.jpeg",
    },
    {
      id: 4,
      title: "Manage your sessions effortlessly",
      description:
        "Track upcoming classes and reschedule with a single click.",
      buttonText: "Get Started",
      image:
        "https://images.pexels.com/photos/5427685/pexels-photo-5427685.jpeg",
    },
  ];

  return (
    <div className="bg-base-200 py-6">
      <section className="mx-auto container px-4">
        {/* Main Dark Navy Container matching the UI */}
        <div className="carousel w-full rounded-2xl bg-info-content shadow-lg overflow-hidden">
          {slides.map((slide, index) => {
            const prevSlide = index === 0 ? slides.length : slide.id - 1;
            const nextSlide = index === slides.length - 1 ? 1 : slide.id + 1;

            return (
              <div
                key={slide.id}
                id={`slide${slide.id}`}
                className="carousel-item relative w-full"
              >
                {/* 2-Column Split Layout: Text Left, Image Right */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full px-8 py-12 md:px-16 md:py-16">
                  
                  {/* Left Column: Heading, Subtext, Yellow Button & Bottom Bars */}
                  <article className="space-y-5 text-left">
                    <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-slate-300 text-sm md:text-base max-w-md">
                      {slide.description}
                    </p>

                    <div className="pt-2">
                      <Link href="/tutors">
                        <Button className="bg-warning hover:bg-warning/90 text-slate-900 font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2 transition">
                          {slide.buttonText}
                          <FaArrowRight className="text-xs" />
                        </Button>
                      </Link>
                    </div>

                    {/*  side circle arrows) */}
<div className="flex items-center gap-2 pt-6">
                      {slides.map((indicator) => (
                        <a
                          key={indicator.id}
                          href={`#slide${indicator.id}`}
                          onClick={(e) => goToSlide(e, indicator.id)}
                          aria-label={`Go to slide ${indicator.id}`}
                          className={`h-1 rounded-full transition-all duration-300 ${
                            activeSlide === indicator.id
                              ? "w-8 bg-[#f4cb38]"
                              : "w-5 bg-slate-500/50 hover:bg-slate-400"
                          }`}
                        />
                      ))}
                    </div>
                  </article>

                  {/* Right Column: Image styled in place of the Ticket Card */}
                  <div className="flex justify-center md:justify-end">
                    <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-xl border-4 border-white/10 transform md:-rotate-2 transition-transform duration-300 hover:rotate-0">
                      <img
                        alt={slide.title}
                        src={slide.image}
                        className="w-full h-60 md:h-72 object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Optional subtle prev/next hover controls */}
                <div className="hidden md:flex absolute left-3 right-3 top-1/2 -translate-y-1/2 justify-between pointer-events-none">
                  <a
                    href={`#slide${prevSlide}`}
                    onClick={(e) => goToSlide(e, prevSlide)}
                    className="btn btn-circle btn-sm bg-white/10 border-none text-white hover:bg-white/25 pointer-events-auto"
                  >
                    ❮
                  </a>
                  <a
                    href={`#slide${nextSlide}`}
                    onClick={(e) => goToSlide(e, nextSlide)}
                    className="btn btn-circle btn-sm bg-white/10 border-none text-white hover:bg-white/25 pointer-events-auto"
                  >
                    ❯
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Banner;