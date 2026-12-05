"use client";

import { Envelope } from "@gravity-ui/icons";
import { Button, Input, Label, Modal, Surface, TextField , Select , ListBox, Form, FieldError } from "@heroui/react";
import { useEffect, useState } from "react";
import { GrUpdate } from "react-icons/gr";
import { RxUpdate } from "react-icons/rx";
import { updateTutorAction } from "./actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export const UpdateForm = ({ tutorInfo }) => {

  const [isOpen, setIsOpen] = useState(false);  


   const fieldBox =
  "w-full h-11 rounded-lg px-3 text-sm shadow-none " +
  "bg-base-200 border border-base-content/30 " +
  "outline-none focus:outline-none! focus-visible:outline-none! " +
  "focus:border-primary focus:ring-2 focus:ring-primary/30 " +
  "focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30";

  
  console.log(tutorInfo, "tutor info in update form component ++KKKMM+ ");
  const router = useRouter();
  
const [selectedDays, setSelectedDays] = useState(
  () => (tutorInfo?.days ?? []).map(day => day.trim())
);

const [subject, setSubject] = useState(tutorInfo?.subject ?? "");

const [teachingMode, setTeachingMode] = useState(
  tutorInfo?.teachingMode ?? ""
);

useEffect(() => {
  setSelectedDays(
    (tutorInfo?.days ?? []).map(day => day.trim())
  );
  setSubject(tutorInfo?.subject ?? "");
  setTeachingMode(tutorInfo?.teachingMode ?? "");
}, [tutorInfo]);



  // {
  //   "_id": {
  //     "$oid": "6b0c5163b8296e4357edab88"
  //   },
  //   "name": "mnmn",
  //   "email": "abror.md.05566771@gmail.com",
  //   "photoUrl": "https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //   "subject": "chemistry",
  //   "teachingMode": "both",
  //   "fee": 2,
  //   "slot": 3,
  //   "location": "tttt",
  //   "institutionAndExperience": "yyyyy",
  //   "startDate": "1111-11-11",
  //   "endDate": "1111-11-11",
  //   "startTime": "03:44",
  //   "endTime": "11:11",
  //   "days": [
  //     "Mon ",
  //     "Wed"
  //   ],
  //   "addedBy": "abror.md.01bbbbmmm@gmail.com",
  //   "slotContainer": []
  // }



  // const newTutor = {
  //   name: data.name,
  //   email: data.email,
  //   // password: data.password,
  //   photoUrl: data.photoUrl,
  //   subject: data.subject,
  //   teachingMode: data.teachingMode,
  //   fee: data.fee,
  //   slot: data.slot,
  //   location: data.location,
  //   institutionAndExperience: data.institutionAndExperience,
  //   startDate: data.startDate.toString(),
  //   endDate: data.endDate.toString(),
  //   startTime: data.startTime,
  //   endTime: data.endTime,
  //   days: data.days,
  //   addedBy: session?.user?.email || "unknown",
  //   slotContainer: [] ,





const handleUpdate = async (e) => {

  e.preventDefault();

  const formData = new FormData(e.currentTarget);
  
  const updatedTutor = Object.fromEntries(formData.entries());

  updatedTutor.days = selectedDays;
  updatedTutor.subject = subject;
  updatedTutor.teachingMode = teachingMode;

  updatedTutor.fee = Number(updatedTutor.fee);
updatedTutor.slot = Number(updatedTutor.slot);

const requiredFields = ["name", "email", "fee", "slot", "startDate", "endDate",
  "startTime", "endTime", "location", "institutionAndExperience", "photoUrl"];

const hasEmpty = requiredFields.some((key) => !String(updatedTutor[key] ?? "").trim());

if (hasEmpty || !subject || !teachingMode || selectedDays.length === 0) {
  toast.error("Please fill in all fields.");
  return;
}
if (!(updatedTutor.fee >= 1) || !(updatedTutor.slot >= 1)) {
  toast.error("Fee and slot must be at least 1.");
  return;
}



  console.log(updatedTutor , "updated tutor data in update form component HH+++ ");
  const result = await updateTutorAction(tutorInfo._id, updatedTutor);
  if (result.error) {
    console.error("Error updating tutor:", result.error);
    toast.error("Failed to update tutor. Please try again.");
  }
  if (result && !result.error) {
    console.log("Tutor updated successfully:", result);
    toast.success("Tutor updated successfully!");
      setIsOpen(false); 
    router.refresh(); // Refresh the page to reflect the updated data

  }

  // await updateTutorAction(tutorInfo._id, updatedTutor);
};








  return (
    <Modal>
      <Button variant="secondary" onPress={() => setIsOpen(true)} type="button" className="mr-2 bg-warning text-white hover:bg-warning-focus hover:text-white">
        Update
      </Button>
      <Modal.Backdrop  isOpen={isOpen} onOpenChange={setIsOpen}>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-warning text-base-100 hover:bg-warning-focus hover:text-white">
 <GrUpdate />
                {/* <Envelope className="size-5" /> */}
              </Modal.Icon>
              <Modal.Heading>Update {tutorInfo.name}</Modal.Heading>
              <p className="mt-1.5 text-sm leading-5 text-muted">
                Fill out the form below and we'll get back to you. The modal adapts automatically
                when the keyboard appears on mobile.
              </p>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form className="flex flex-col gap-4" id="update-form-for-tutor" onSubmit={handleUpdate}>

{/* name */}

                  <TextField isRequired className="w-full" name="name" type="text" variant="secondary" defaultValue={tutorInfo.name}>
                    <Label>Tutor's Name</Label>
                    <Input className={fieldBox}  />
                  </TextField>


{/* email */}
                  <TextField isRequired className="w-full" name="email" type="email" variant="secondary" defaultValue={tutorInfo.email}>
                    <Label>Tutor's Email</Label>
                    <Input className={fieldBox} />
                    <FieldError />
                  </TextField>

                  {/* <TextField className="w-full" name="phone" type="tel" variant="secondary">
                    <Label>Phone</Label>
                    <Input placeholder="Enter your phone number" />
                  </TextField> */}

                  {/* fee */}

                  <TextField isRequired className="w-full" name="fee" type="number" variant="secondary" defaultValue={tutorInfo.fee}>
                    <Label>Fee</Label>
                    <Input className={fieldBox} min={0} />
                    <FieldError />
                  </TextField>

{/* slot */}
                  <TextField isRequired className="w-full" name="slot" minValue="0" type="number" variant="secondary" defaultValue={tutorInfo?.slot}>
                    <Label>Slot</Label>
                    <Input className={fieldBox} min={1} />
                    <FieldError />
                  </TextField>



                  {/* days */}
      <Select
        className="w-full"
        selectionMode="multiple"
        // defaultValue={tutorInfo?.days}
        value={selectedDays}
  onChange={setSelectedDays} 
  variant="secondary"
  // placeholder="Select class days"
      >
        <Label>Class Days</Label>
        <Select.Trigger className={fieldBox}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox selectionMode="multiple">
            <ListBox.Item id="Sat" textValue="Sat">
              Sat
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Sun" textValue="Sun">
              Sun
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Mon" textValue="Mon">
              Mon
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Tue" textValue="Tue">
              Tue
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Wed" textValue="Wed">
              Wed
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Thu" textValue="Thu">
              Thu
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Fri" textValue="Fri">
              Fri
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>


      {/* <p className="text-sm text-muted"> */}
        {/* Selected: {selected.length > 0 ? selected.join(", ") : "None"} */}
      {/* </p> */}






                  {/* starting date */}
                  <TextField isRequired className="w-full" name="startDate" type="date" variant="secondary" defaultValue={tutorInfo?.startDate}>
                    <Label>Starting Date</Label>
                    <Input className={fieldBox} />
                  </TextField>

                  {/* ending date */}
                  <TextField isRequired className="w-full" name="endDate" type="date" variant="secondary" defaultValue={tutorInfo?.endDate}>
                    <Label>Ending Date</Label>
                    <Input className={fieldBox} />
                  </TextField>  

                  {/* class hours */}
                  <TextField isRequired className="w-full" name="startTime" type="time" variant="secondary" defaultValue={tutorInfo?.startTime}>
                    <Label>Starting Time</Label>
                    <Input className={fieldBox} />
                  </TextField>
                  
                  <TextField isRequired className="w-full" name="endTime" type="time" variant="secondary" defaultValue={tutorInfo?.endTime}>
                    <Label>Ending Time</Label>
                    <Input className={fieldBox} />
                  </TextField>

                  {/* location */}
                  <TextField isRequired className="w-full" name="location" variant="secondary" defaultValue={tutorInfo?.location}>
                    <Label>Location</Label>
                    <Input className={fieldBox} />
                  </TextField>

                  {/* institutionAndExperience */}
                  <TextField isRequired className="w-full" name="institutionAndExperience" variant="secondary" defaultValue={tutorInfo?.institutionAndExperience}>
                    <Label>Institution and Experience</Label>
                    <Input className={fieldBox} />
                  </TextField>  

                  {/* subject single selection */}
      <Select isRequired className="w-full" placeholder="Select one subject" variant="secondary" value={subject} onChange={setSubject}  >
        <Label>Subject</Label>
        <Select.Trigger className={fieldBox}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item id="chemistry" textValue="Chemistry">
              Chemistry
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="physics" textValue="Physics">
              Physics
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="math" textValue="Math">
              Math
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>



                  {/* teachingMode */}
      <Select isRequired className="w-full" placeholder="Select one mode" variant="secondary" value={teachingMode} onChange={setTeachingMode}>
        <Label>Teaching Mode</Label>
        <Select.Trigger className={fieldBox}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item id="online" textValue="online">
              Online
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="offline" textValue="offline">
              Offline
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
          <ListBox>
            <ListBox.Item id="both" textValue="both">
              Both
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>

                  {/* photoUrl */}
                  <TextField isRequired className="w-full" name="photoUrl" type="url" variant="secondary" defaultValue={tutorInfo?.photoUrl}>
                    <Label>Photo URL</Label>
                    <Input className={fieldBox} />
                  </TextField>  

                </form>
              </Surface>
            </Modal.Body>
            <Modal.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button type="submit" form="update-form-for-tutor" variant="primary" className="bg-warning text-white hover:bg-warning-focus hover:text-white">
                Confirm Update
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}