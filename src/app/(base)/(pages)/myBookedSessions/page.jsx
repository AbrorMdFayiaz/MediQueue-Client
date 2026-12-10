"use client"
import { AlertDialog, Button, Chip, Table } from '@heroui/react'
import React, { useEffect, useState } from 'react'
import { getMyBookedSessions } from './actionsForMyBookedSessions';
import { deleteMyBookedSession } from './deleteBookedSession';
import Link from 'next/link';
import { FaCalendarCheck, FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';


// export const dynamic = "force-dynamic";



const page =  () => {

const [myBookedSessions, setMyBookedSessions] = useState([]);
const [studentName, setStudentName] = useState("");

      // session / user data from better-auth
// 

useEffect(() => {
  const fetchMyBookedSessions = async () => {
    const {sessions, studentName} = await getMyBookedSessions();
    setMyBookedSessions(sessions);
    setStudentName(studentName);
    console.log(sessions, studentName, "my booked sessions data in my booked sessions page +++ ");
  }
  fetchMyBookedSessions();
}, []);

const deleteHandler = async (tutorId) => {
  const data = await deleteMyBookedSession (tutorId);
  // geting the updated list of booked sessions after deletion for the student / user
  if (!data.success) {
    toast.error("Failed to delete the session. Please try again.");
    return;
  }
  const { sessions } = await getMyBookedSessions();
  setMyBookedSessions(sessions);
  toast.success("Session Deleted Successfully");
}

  return (
    <div className='container mx-auto py-10 px-5'>
      { myBookedSessions.length === 0 ? 
<section className="max-w-2xl mx-auto my-8 bg-base-100 border border-base-200 rounded-2xl shadow-sm p-8 sm:p-12 flex flex-col items-center justify-center text-center gap-4">
  <div className="w-16 h-16 rounded-2xl bg-warning/15 text-warning flex items-center justify-center mb-1">
    <FaCalendarCheck className="text-3xl" />
  </div>

  <h2 className="text-2xl sm:text-3xl font-black">
    No booked sessions yet
  </h2>

  <p className="text-gray-500 text-base sm:text-lg max-w-md">
    You have not booked any sessions yet. Browse available tutors to reserve your first digital session token.
  </p>

  <Link
    href="/tutors"
    className="mt-2 inline-flex items-center gap-2 bg-warning hover:bg-warning/90 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition-all"
  >
    <FaSearch className="text-sm" />
    Browse Tutors
  </Link>
</section>

      :
      <>
      <h1  className='text-3xl font-black '>My Booked Sessions</h1>
      <p className='pt-4 pb-7  text-xl text-gray-500 font-semibold '>Edit or remove the sessions you have booked.</p>
      <Table>
      <Table.ResizableContainer>
        <Table.Content aria-label="Table with resizable columns" className="min-w-[860px]">
          <Table.Header>
            {/* Tutor's Name */}
            <Table.Column isRowHeader defaultWidth="1fr" id="name" minWidth={160}>
              Tutor's Name
              <Table.ColumnResizer />
            </Table.Column>

                        {/* Students name */}
            <Table.Column defaultWidth="1fr" id="subject" minWidth={160}>
              Student Name
              <Table.ColumnResizer />
            </Table.Column>


            {/* Subject */}
            {/* <Table.Column defaultWidth="1fr" id="subject" minWidth={220}>
              Subject
              <Table.ColumnResizer />
            </Table.Column> */}
            
{/* Teaching Mode */}
{/* <Table.Column defaultWidth="1fr" id="teachingMode" minWidth={100}> */}
  {/* Teaching Mode */}
  {/* <Table.ColumnResizer /> */}
{/* </Table.Column> */}


{/* Email */}
<Table.Column defaultWidth="1fr" id="email" minWidth={240}>
  Email
</Table.Column>


{/* Status */}
<Table.Column defaultWidth="1fr" id="status" minWidth={100}>
  Status
</Table.Column>


            {/* fee */}
            {/* <Table.Column defaultWidth="1fr" id="fee" minWidth={100}>
              Fee
              <Table.ColumnResizer />
            </Table.Column> */}
            {/* slots */}
            {/* <Table.Column defaultWidth="1fr" id="slots" minWidth={100}>
              Slots
              <Table.ColumnResizer />
            </Table.Column> */}
            {/* starting date */}
            {/* <Table.Column defaultWidth="1fr" id="startingDate" minWidth={100}>
              Starting Date
              <Table.ColumnResizer />
            </Table.Column> */}
            {/* class hours */}
            {/* <Table.Column defaultWidth="1fr" id="classHours" minWidth={100}>
              Class Hours
              <Table.ColumnResizer />
            </Table.Column> */}
                        {/* Delete Action */}
            <Table.Column defaultWidth="1fr" id="delete" minWidth={150}>
              Delete Action
              <Table.ColumnResizer />
            </Table.Column>
          </Table.Header>
          <Table.Body>
{   myBookedSessions.map((sessionTutor) => (
            <Table.Row key={sessionTutor._id}>
              <Table.Cell>{sessionTutor.name}</Table.Cell>
              <Table.Cell>{studentName}</Table.Cell>
              {/* <Table.Cell>
                <Chip color={`${sessionTutor.teachingMode === 'both' ? 'success' : 'warning'}`} size="sm" variant="soft">
                  {sessionTutor.teachingMode}
                </Chip>
              </Table.Cell> */}
              <Table.Cell>{sessionTutor.email}</Table.Cell>
              <Table.Cell>Booked</Table.Cell>
              {/* <Table.Cell>{sessionTutor.fee}</Table.Cell>
              <Table.Cell>{sessionTutor.slot}</Table.Cell>
              <Table.Cell>{sessionTutor.startDate}</Table.Cell>
              <Table.Cell>{sessionTutor.startTime} - {sessionTutor.endTime}</Table.Cell> */}
                
                
                {/* session delete button */}
              <Table.Cell>
                <AlertDialog>
      <Button variant="danger">Delete Session</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete session permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete <strong>{sessionTutor.name}'s Session</strong> and all of its
                data.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button slot="close" variant="danger" onClick={()=>{deleteHandler(sessionTutor._id)}} >
                Delete Session
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>

              </Table.Cell>
            </Table.Row>
))}
          </Table.Body>
        </Table.Content>
      </Table.ResizableContainer>
    </Table>
    </>
    }
    </div>
  )
}

export default page