"use client";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { AlertDialog, Button, Table } from '@heroui/react'

import React from 'react'
import { deleteTutorAction } from '../update/actions';

const DeleteButton = ({ tutorId }) => {

  const router = useRouter();


  const handleDelete = async () => {
    const result = await deleteTutorAction(tutorId);
    if (result.error) {
      console.error("Error deleting tutor:", result.error);
      toast.error("Failed to delete tutor. Please try again.");
    }
    if (result && !result.error) {
      console.log("Tutor deleted successfully:", result);
      toast.success("Tutor deleted successfully!");
      router.refresh();
    }
  };


  return (

    <>
                      {/* session delete button */}
                    <AlertDialog>
          <Button variant="danger">Delete</Button>
          <AlertDialog.Backdrop>
            <AlertDialog.Container>
              <AlertDialog.Dialog className="sm:max-w-[400px]">
                <AlertDialog.CloseTrigger />
                <AlertDialog.Header>
                  <AlertDialog.Icon status="danger" />
                  <AlertDialog.Heading>Delete Tutor permanently?</AlertDialog.Heading>
                </AlertDialog.Header>
                <AlertDialog.Body>
                  <p>
                    This will permanently delete <strong>
                        {/* {sessionTutor.name} */}
                        from Tutor's List</strong> and all of it's
                    data.
                  </p>
                </AlertDialog.Body>
                <AlertDialog.Footer>
                  <Button slot="close" variant="tertiary">
                    Cancel
                  </Button>
                  <Button slot="close" variant="danger" 
                  onClick={()=>{handleDelete()}}
                   >
                    Delete Tutor
                  </Button>
                </AlertDialog.Footer>
              </AlertDialog.Dialog>
            </AlertDialog.Container>
          </AlertDialog.Backdrop>
        </AlertDialog>
        </>
  )
}

export default DeleteButton