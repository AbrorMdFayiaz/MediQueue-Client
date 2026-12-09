"use client"
import { authClient } from '@/app/lib/auth-client';
import { Check } from '@gravity-ui/icons';
import { Select ,Button, Description, FieldError, Form, Input, Label, TextField, ListBox, TimeField, DateField, Calendar } from '@heroui/react';
import React from 'react'
import DatePicker from 'react-datepicker';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const FormPage = ({addTutorAction}) => {

//  for design equality 
const fieldBox =
  "w-full h-11 rounded-lg px-3 text-sm shadow-none " +
  // 1) for  visible: different bg from the card + darker border
  "bg-base-200 border border-base-content/30 " +
  // 2) for one focus style only: remove default outline, use ONE border color + soft ring
  "outline-none focus:outline-none! focus-visible:outline-none! " +
  "focus:border-primary focus:ring-2 focus:ring-primary/30 " +
  // it's same for wrapped components (Select trigger, DateField group)
  "focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30";



  
// session / user data from better-auth
const { data: session } = authClient.useSession()
// console.log(session,session?.user?.email, "session data in add tutor form page");
 
const {
  register,
  handleSubmit,
  control,
  reset,
  formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { email: "" , password: "" , name: "" , photoUrl: "" , subject: "" , teachingMode: "" , fee: "" , slot: "" , location: "" , institutionAndExperience: "" , startDate: "", endDate: "", startTime: "", endTime: "", days: [] },
  })
const onSubmit = async (data) => {
  try {
    console.log("SUBMIT BUTTON CLICKED!");
    console.log("Form data:", data);

    const newTutor = {
      name: data.name,
      email: data.email,
      photoUrl: data.photoUrl,
      subject: data.subject,
      teachingMode: data.teachingMode,
      fee: Number(data.fee),
      slot: Number(data.slot),
      location: data.location,
      institutionAndExperience: data.institutionAndExperience,
      startDate: data.startDate,
      endDate: data.endDate,
      startTime: data.startTime,
      endTime: data.endTime,

      // Ensure MongoDB receives an array
      days: data.days instanceof Set
        ? [...data.days]
        : data.days,

      addedBy: session?.user?.email || "unknown",
      slotContainer: [],
    };

    console.log("Sending tutor data:", newTutor);

    // Call your Next.js Server Action
    const result = await addTutorAction(newTutor);

    console.log("Server action response:", result);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);

    reset();

  } catch (error) {
    console.error("Submit error:", error);
    toast.error("Something went wrong. Please try again.");
  }
};


  return (
    <div className="container mx-auto py-10 px-5">
      <section className='pb-10 mx-auto w-fit '>
              <h1 className="text-3xl font-black text-left">Add a tutor</h1>
      <h3 className="text-lg font-medium text-gray-500">Fill in the profile students will see on the Tutors page.</h3>
      </section>
       <Form className="flex w-full flex-col gap-4  mx-auto shadow-xl p-10 rounded-lg bg-base-100" 
       onSubmit={handleSubmit(onSubmit)}
      //  validationBehaviour='aria'
      //  onSubmit={onSubmit}
       >
        {/* name */}
       <TextField
        isRequired
        name="name"
        type="text"
                
        // validate={(value) => {
        //   if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
        //     return "Please enter a valid email Institution and experience";
        //   }
        //   return null;
        // }}
      >
        <Label>Tutor's Name</Label>
        <Input placeholder="Kader Ali"  className={fieldBox}
        {...register("name", { required: "Name is required" })} 
        />
        <FieldError />
      </TextField>
{/* photo url */}
       <TextField
        isRequired
        name="photo"
        type="text"
                
        // validate={(value) => {
        //   if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
        //     return "Please enter a valid email Institution and experience";
        //   }
        //   return null;
        // }}
      >
        <Label>Photo URL</Label>
        <Input placeholder="https://img.com/" className={fieldBox}
        {...register("photoUrl", { required: "Photo URL is required" })}
        />
        <FieldError />
      </TextField>
{/* subject selection */}
<Controller 
name="subject"
control={control}
rules={{ required: "Subject is required" }}
render={({ field , fieldState }) => (
<>
      <Select 
      fullWidth 
      placeholder="Select one"
      value={field.value || "" }
      onChange={field.onChange}
      onBlur={field.onBlur}
      name={field.name}
      isValid={!!fieldState.error}
      >
        <Label>Subject</Label>
        <Select.Trigger className={fieldBox}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item id="Math" textValue="Math">
              Math
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Chemistry" textValue="Chemistry">
              Chemistry
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Physics" textValue="Physics">
              Physics
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
        <FieldError>
      {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
        </FieldError>
      </Select>
</>
)}
      />
      {/* teaching mode selection */}
      <Controller 
      name="teachingMode"
      control={control}
      rules={{ required: "Teaching mode is required" }} 
      render={({ field , fieldState }) => (
<>
      <Select 
      fullWidth 
      placeholder="Select one"
      value={field.value || "" }
      onChange={field.onChange}
      onBlur={field.onBlur}
      name={field.name}
      isValid={!!fieldState.error}
      >
        <Label>Teaching Mode</Label>
        <Select.Trigger className={fieldBox}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover>
          <ListBox>
            <ListBox.Item id="Online" textValue="Online">
              Online
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Offline" textValue="Offline">
              Offline
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="Both" textValue="Both">
              Both
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
      {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>} 
      </>
      )}   
      />
        {/* fee */}
       <TextField
        isRequired
        // validate={(value) => {
        //   if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
        //     return "Please enter a valid email Institution and experience";
        //   }
        //   return null;
        // }}
      >
        <Label>Hourly Fee</Label>
        <Input className={fieldBox} placeholder="10 or 20"
        type="number" min={1}
                        {...register("fee",

                           { required: "Fee is required",
                            valueAsNumber: true,
      min: {
        value: 1,
        message: "At least one fee is required",
      }
                            },
                          )}
        />
        <FieldError />
      </TextField>

        {/* slots */}
       <TextField
        isRequired
        // validate={(value) => {
        //   if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
        //     return "Please enter a valid email Institution and experience";
        //   }
        //   return null;
        // }}
      >
        <Label>Total slots</Label>
        <Input className={fieldBox} placeholder="10 or 20" 
         type="number" min={1}
                        {...register("slot",

                           { required: "Slot is required",
                            valueAsNumber: true,
      min: {
        value: 1,
        message: "At least one slot is required",
      }
                            },
                          )}
        />
        <FieldError />
      </TextField> 

        {/* location */}
       <TextField
        isRequired
      >
        <Label>Location</Label>
        <Input className={fieldBox} placeholder="Mirpur, Dhaka." 
        type="text"
        {...register("location", { required: "Location is required" })}
        />
        <FieldError />
      </TextField>


        {/* Institution and experience */}
       <TextField
        isRequired
      >
        <Label>Institution and experience</Label>
        <Input className={fieldBox} placeholder="KU , 2 years experience."
        type="text"
         {...register("institutionAndExperience", { required: "Institution and experience is required" })}
        />
        <FieldError />
      </TextField>


        {/* email */}
      <TextField
        isRequired
      >
        <Label>Email</Label>
        <Input className={fieldBox} placeholder="john@example.com"
        type="email"
         {...register("email", { required: "Email is required" , pattern: {
          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
          message: "Please enter a valid email",
        } })}
        />
        <FieldError />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}
      </TextField>
      {/* password */}
      {/* <TextField
        isRequired
      >
        <Label>Password</Label>
        <Input 
        placeholder="Enter your password"
        type="password"
        {...register("password", { required: "Password is required" , minLength: {
          value: 8,
          message: "Password must be at least 8 characters",
        }, pattern: {
          value: /^(?=.*[A-Z])(?=.*\d).+$/,
          message: "Password must contain at least 1 uppercase letter and 1 number",
        } })}
        />
        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
        <FieldError />
      </TextField> */}






      
      {/* date  */}

      {/* start date */}
    


<TextField isRequired>
  <Label>Starting Date</Label>
  <Input className={fieldBox} type="date"
    {...register("startDate", { required: "Starting date is required" })}
  />
  {errors.startDate && <p className="text-red-500">{errors.startDate.message}</p>}
</TextField>

{/* end date */}
<TextField isRequired>
  <Label>Ending Date</Label>
  <Input className={fieldBox} type="date"
    {...register("endDate", { required: "Ending date is required" })}
  />
  {errors.endDate && <p className="text-red-500">{errors.endDate.message}</p>}
</TextField>



{/* time duration */}

{/* start time */}
<TextField name="startTime">
  <Label>Start time</Label>

  <Input className={fieldBox}
    type="time"
    placeholder="Select time"
    {...register("startTime", { required: "Start time is required" })}
  />
</TextField>



      {/* <TimeField className="w-[256px]" name="time" isRequired>
        <Label>Start time</Label>
        <TimeField.Group>
          <TimeField.Input>{(segment) => <TimeField.Segment segment={segment} />}</TimeField.Input>
        </TimeField.Group>
        <Description>Enter the start time</Description>
      </TimeField> */}



{/* end time */}
<TextField name="endTime">
  <Label>End time</Label>

  <Input className={fieldBox}
    type="time"
    placeholder="Select time"
    {...register("endTime", { required: "End time is required" })}
  />
</TextField>



      {/* <TimeField className="w-[256px]" name="end-time" isRequired>
        <Label>End time</Label>
        <TimeField.Group>
          <TimeField.Input>{(segment) => <TimeField.Segment segment={segment} />}</TimeField.Input>
        </TimeField.Group>
        <Description>Enter the end time</Description>
      </TimeField> */}






      {/* day selection - multiple or single selection */}
      <Controller 
      name="days"
      control={control}
      rules={{ validate: (value) => value.length > 0 || "Please select at least one day" }}
      render={({ field , fieldState }) => (
      
      <>
      <Select
        className=""
        placeholder="Select Days"
        selectionMode="multiple"
        value={field.value || []}
        onChange ={(keys) => field.onChange(keys)}
        onBlur={field.onBlur}
        name={field.name}
        isValid={!!fieldState.error}
        // value={selected}
        // onChange={(keys) => setSelected(keys)}
      >
        <Label>Class days</Label>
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
          </ListBox>
        </Select.Popover>
      </Select>
      {fieldState.error && <p className="text-red-500">{fieldState.error.message}</p>}
      </>
      )}   
      />  

      {/* below buttons */}
      {/* <p className="text-sm text-muted">
        Selected: {selected.length > 0 ? selected.join(", ") : "None"}
      </p> */}


      <div className="flex gap-2 p-2 rounded-lg justify-end">
        <Button   isDisabled={isSubmitting} type="submit" className="bg-warning text-white hover:bg-warning-focus" variant="primary">
          <Check />
            {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
        <Button type="button" variant="secondary"
        onClick={() => reset()}>
          Reset
        </Button>
      </div>
    </Form>
    </div>
  )
}

export default FormPage