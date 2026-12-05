"use client";
import { authClient } from "@/app/lib/auth-client";
import { Button, Card, Form, Input, Label, TextField } from "@heroui/react";
import { router } from "better-auth/api";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { FaSun } from "react-icons/fa";

const page = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "" },
  });
  const onSubmit = async (formHookData) => {
    // react hook form
    console.log(formHookData, "kl");

    // better auth
      await authClient.updateUser({
        image: formHookData.photo,
        name: formHookData.name,
      });
    };

  return (
    <div className="">
      <Card className="mx-auto max-w-md text-center">
        <Card.Header className="space-y-5 pb-5">
          {/*  */}
          <Card.Title className="text-3xl font-black leading-tight pt-10">
            Update Profile Information
          </Card.Title>
          <Card.Description>
            Modify your name and profile image link below.
          </Card.Description>
        </Card.Header>
        <Form onSubmit={handleSubmit(onSubmit)} className="text-left">
          <Card.Content>
            <div className="flex flex-col gap-4 ">
              {/* name */}
              <TextField name="name" type="text">
                <Label>Full Name</Label>
                <Input
                  className="w-full"
                  placeholder="Alex Roy"
                  variant="secondary"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs" role="warning">
                    {errors.name.message}
                  </p>
                )}
              </TextField>
              {/* photo */}
              <TextField name="photo" type="text">
                <Label>Photo URL (Link)</Label>
                <Input
                  className="w-full"
                  placeholder="https://photo.com"
                  variant="secondary"
                  {...register("photo", { required: "Photo Url is required" })}
                />
                {errors.photo && (
                  <p className="text-red-500 text-xs" role="warning">
                    {errors.photo.message}
                  </p>
                )}
              </TextField>
            </div>
          </Card.Content>
          <Card.Footer>
            <section className="mt-4 flex gap-4 text-center w-full">
              <Button
                className=" w-full rounded-2xl bg-warning border-none"
                type="submit"
              >
                Save Changes
              </Button>
              <Link
                href={"/profile"}
                className="bg-base-200 h-full my-auto rounded-xl hover:bg-base-300"
              >
                <div className="block my-auto py-1.5 px-4  h-full       rounded-xl bg-white border border-red-300 text-red-500 hover:bg-red-50 whitespace-nowrap border-2">Cancel</div>
              </Link>
            </section>
          </Card.Footer>
        </Form>
      </Card>
    </div>
  );
};

export default page;
