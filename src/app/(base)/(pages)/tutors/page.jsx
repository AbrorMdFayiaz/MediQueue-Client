"use client"
import React, { useEffect, useState } from 'react'
import CardGenerator from '../../../../../components/pages/HomeAvailabletutorsSection/CardGenerator'
import { searchedTutorsData } from './searchedTutorsAction'
import { toast } from 'react-toastify'
import { FaRedo, FaSearchMinus } from 'react-icons/fa'



const page =  () => {


  const [tutorsData, setTutorsData] = useState([])

  // const res = await  fetch(`${process.env.SERVER_URL}/tutors`);
  // const data = await res.json() ;

  // console.log(data);


  useEffect(() => {
    const fetchData = async () => {
      const tutors = await searchedTutorsData();
      setTutorsData(tutors);
    };

    fetchData();
  },[]);


  const searchHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    console.log(formData , "form data in tutors page");
    const searchCriteria = {
      searchInput: String(formData.get("searchInput") ?? "").trim(),
      startDate: formData.get("startDate") || "",
      endDate: formData.get("endDate") || "",
    };

    // console.log(searchCriteria , tutors, "search criteria in tutors page");
    
    
    
    
    
    if (
      searchCriteria.startDate &&
      searchCriteria.endDate &&
      searchCriteria.startDate > searchCriteria.endDate
    ) 
    
    {
      toast.error("Start date cannot be greater than end date.");
      return;
    }
    
    
    try {
      const tutors = await searchedTutorsData(searchCriteria);
      setTutorsData(tutors);
    } catch (error) {
      // console.error("Error fetching tutors:", error);
      toast.error("Failed to fetch tutors. Please try again.");
    }



  }
  

  return (
    <div className='bg-base-200 px-3 sm:px-0'>
          <div className='container mx-auto space-y-7 py-12'>
          <h1 className='text-3xl font-black text-warning'>All tutors</h1>
          <p className='text-lg text-gray-500 font-semibold '>
          Search by any information or narrow the list by session start or end date.</p>
            <section className='flex  flex-row  gap-5'>
              <form onSubmit={(e) => searchHandler(e)} className='flex flex-col sm:flex-row gap-5 w-full'>
              <article className="w-full">
                <h3>Search</h3>
              <label className="input w-full">

  <input name='searchInput' type="search" placeholder="Search" className='w-full' />
</label>
</article>
            <article className="w-full">
              <h3>Start Date</h3>
              <input name='startDate' type="date" className="input w-full"  />
            </article>
            <article className="w-full  ">
              <h3>End Date</h3>
              <input name='endDate' type="date" className="input w-full" />
            </article>
            <button  className="btn btn-warning text-base-300 font-bold  mt-auto ">

  <svg className="h-[1em] text-md" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>

              Search
              </button>
        </form>
        </section>
        <section className='grid xl:grid-cols-3 sm:grid-cols-1 md:grid-cols-2 gap-5'>

        {/* tutors found */}
        {
          tutorsData.length === 0 ? (
<div className="col-span-full w-full max-w-2xl mx-auto my-6 bg-base-100 border border-base-200 rounded-2xl shadow-sm p-8 sm:p-12 flex flex-col items-center justify-center text-center gap-4">
  <div className="w-16 h-16 rounded-2xl bg-warning/15 text-warning flex items-center justify-center mb-1">
    <FaSearchMinus className="text-3xl" />
  </div>

  <h2 className="text-2xl sm:text-3xl font-black">
    No tutors found
  </h2>

  <p className="text-gray-500 text-base sm:text-lg max-w-md">
    No tutors matched your search criteria or date range. Try adjusting your filters or reset the search to see all available tutors.
  </p>

  <button
    type="button"
    onClick={() => window.location.reload()}
    className="mt-2 inline-flex items-center gap-2 bg-warning hover:bg-warning/90 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition-all cursor-pointer"
  >
    <FaRedo className="text-sm" />
    Reset Search
  </button>
</div>
 



          )
          :

          tutorsData.map((item,i)=> <CardGenerator key={item._id} item={item}></CardGenerator> )
        }
      </section>
    </div>
    </div>
  )
}

export default page