import React from 'react'
import Banner from '../../../components/pages/homePage/Banner'
import TopTutorsSection from '../../../components/pages/HomeAvailabletutorsSection/TopTutorsSection'
import HowWorks from '../../../components/pages/howWorks/HowWorks'
import StudentsShowingUp from '../../../components/pages/showingUp/StudentsShowingUp'


// export const dynamic = "force-dynamic";

const page = () => {
  return (
    <div>
        <Banner></Banner>
        <TopTutorsSection></TopTutorsSection>
        <HowWorks></HowWorks>
        <StudentsShowingUp></StudentsShowingUp>
    </div>
  )
}

export default page