import { Button, Chip, Table } from '@heroui/react'
import React from 'react'
import { getMyTutors } from './actionsForMyTutors';
import Link from 'next/link';
import { UpdateForm } from './update/UpdateForm';
import DeleteButton from './delete/DeleteButton';

const page = async () => {


    // session / user data from better-auth
const myTutors = await getMyTutors();
console.log(myTutors, "my tutors in my tutors page ** ");

  return (
    <div className='container mx-auto py-10 px-5'>
      { myTutors.length === 0 ? 
      <section className='flex flex-col items-center justify-center gap-5'>
      <p className='text-xl text-gray-500 font-semibold '>
        You have not addeded any tutor profiles yet.
        </p>
        <p>To add a tutor profile, go to the "Add Tutor" page.</p>
        <Link href="/addTutor" className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'>
          Add Tutor
        </Link>
      </section>
      :
      <>
      <h1  className='text-3xl font-black '>My tutors</h1>
      <p className='pt-4 pb-7  text-xl text-gray-500 font-semibold '>Edit or remove the profiles you created.</p>
      <Table>
      <Table.ResizableContainer>
        <Table.Content aria-label="Table with resizable columns" className="min-w-[500px]">
          <Table.Header>
            {/* Name */}
            <Table.Column isRowHeader defaultWidth="1fr" id="name" maxWidth={160} dafaultWidth="1fr">
              Name
              <Table.ColumnResizer />
            </Table.Column>
            {/* Subject */}
            <Table.Column defaultWidth="1fr" id="subject" minWidth={140} dafaultWidth="1fr">
              Subject
              <Table.ColumnResizer />
            </Table.Column>
            {/* Teaching Mode */}
            {/* <Table.Column defaultWidth="1fr" id="teachingMode" minWidth={100}>
              Teaching Mode
              <Table.ColumnResizer />
            </Table.Column> */}
            {/* Email */}
            {/* <Table.Column defaultWidth="1fr" id="email" minWidth={200}>
              Email
            </Table.Column> */}
            {/* fee */}
            <Table.Column defaultWidth="1fr" id="fee" minWidth={80} dafaultWidth="1fr">
              Fee
              <Table.ColumnResizer />
            </Table.Column>
            {/* slots */}
            <Table.Column defaultWidth="1fr" id="slots" minWidth={80} dafaultWidth="1fr">
              Slots
              <Table.ColumnResizer />
            </Table.Column>
            {/* starting date */}
            <Table.Column defaultWidth="1fr" id="startingDate" minWidth={130} dafaultWidth="1fr">
              Starting Date
              <Table.ColumnResizer />
            </Table.Column>
            {/* class hours */}
            {/* <Table.Column defaultWidth="1fr" id="classHours" minWidth={100}>
              Class Hours
              <Table.ColumnResizer />
            </Table.Column> */}

            {/* actions */}
            <Table.Column defaultWidth="1fr" id="actions" minWidth={240} dafaultWidth="1fr">
              Actions
              <Table.ColumnResizer />
            </Table.Column>

          </Table.Header>
          <Table.Body>
{   myTutors.map((tutor) => (
            <Table.Row key={tutor._id}>
              <Table.Cell>{tutor.name}</Table.Cell>
              <Table.Cell>{tutor.subject}</Table.Cell>
              {/* <Table.Cell>
                <Chip color={`${tutor.teachingMode === 'both' ? 'success' : 'warning'}`} size="sm" variant="soft">
                  {tutor.teachingMode}
                </Chip>
              </Table.Cell>
              <Table.Cell>{tutor.email}</Table.Cell> */}
              <Table.Cell>{tutor.fee}</Table.Cell>
              <Table.Cell>{tutor.slot}</Table.Cell>
              <Table.Cell>{tutor.startDate}</Table.Cell>
              {/* <Table.Cell>{tutor.startTime} - {tutor.endTime}</Table.Cell> */}
              <Table.Cell>
                <div className='flex  gap-2 whitespace-nowrap'>
                <UpdateForm tutorInfo={tutor}>Update</UpdateForm>
                <DeleteButton tutorId={tutor._id}></DeleteButton>
                </div>
              </Table.Cell>
            </Table.Row>))}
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