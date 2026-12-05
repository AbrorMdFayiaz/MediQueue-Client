"use client";
import { authClient } from "@/app/lib/auth-client";
import { Card } from "@heroui/react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaArrowRight,
  FaSign,
  FaSignInAlt,
  FaStar,
  FaUserEdit,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { IoIosMail } from "react-icons/io";
import { PiSignInBold } from "react-icons/pi";
import { toast } from "react-toastify";
import { CiMail } from "react-icons/ci";

const ProfilePage = () => {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  console.log(session?.user, "see");

  const params= usePathname();


  if (!session) {
    return (
      <div className="bg-base-200  p-10 ">
        <section className="container mx-auto text-center bg-base-100 card w-fit p-15">
          <h1 className="text-orange-400 font-black text-3xl">
            No User Data Exists !!
          </h1>
          <p className="text-gray-500 font-bold pt-16 pb-2">
            Sign In Below to Get User Info.
          </p>
          <Link
            href={`/signin?callbackUrl=${encodeURIComponent(params)}`}
            className="btn btn-primary rounded-2xl bg-linear-to-br from-orange-300 to-violet-600 border-none p-6 text-white font-bold text-base"
          >
            <PiSignInBold />
            Sign In
          </Link>
        </section>
      </div>
    );
  }

  // signout functionality
  const signOutHandler = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.replace("/");
          router.refresh(); // redirect to login page
          toast.success("Logged out successfully.");
        },
      },
    });
  };

  const user = session?.user;
  return (
    <div>
      <div className="bg-base-200  p-10 ">
        <article className="card bg-base-100 shadow-sm container mx-auto max-w-200 rounded-2xl">
          <div className="card-body ">
            <article className="flex sm:flex-row flex-col items-center gap-5">
              <div className="rounded-full border-6 border-orange-500 w-40 h-40 overflow-hidden shrink-0">
                <Image
                  className="rounded-full object-contain"
                  src={user?.image}
                  width={400}
                  height={400}
                  alt="profile picture"
                ></Image>
              </div>
              <section className="space-y-3">
                <br />
                <h1 className="text-base-content font-black text-base sm:text-2xl my-auto pb-5">
                  {user?.name}
                </h1>
                <span className="text-gray-500 font-bold text-sm sm:text-base my-auto inline">
                  <CiMail className="inline-block text-orange-400 text-2xl my-auto inline" />{" "}
                  {user?.email}
                </span>
              </section>
            </article>

            <div className="divider"></div>

            {/* <article className="grid grid-cols-3 gap-4"> */}
            {/* 1 */}
            {/* <div className="">
                <Card className=" gap-2  bg-orange-50 p-6 rounded-2xl">
                  <Card.Header>
                    <Card.Description className="text-orange-600 font-bold">
                      Saved Addresses
                    </Card.Description>
                    <Card.Title className="text-xl font-bold pt-2 pb-3.5">
                      2 Locations
                    </Card.Title>
                  </Card.Header>
                </Card>
              </div> */}

            {/* 2 */}
            {/* <div className="">
                <Card className=" gap-2 bg-base-200 p-6 rounded-2xl">
                  <Card.Header>
                    <Card.Description className="font-medium text-gray-500">
                      Saved Addresses
                    </Card.Description>
                    <Card.Title className="text-xl font-bold pt-2 pb-3.5">
                      2 Locations
                    </Card.Title>
                  </Card.Header>
                </Card>
              </div> */}
            {/* 3 */}
            {/* <div className="">
                <Card className=" gap-2 bg-base-200 p-6 rounded-2xl">
                  <Card.Header>
                    <Card.Description className="font-medium text-gray-500">
                      Saved Addresses
                    </Card.Description>
                    <Card.Title className="text-xl font-bold pt-2 pb-3.5">
                      2 Locations
                    </Card.Title>
                  </Card.Header>
                </Card>
              </div>
            </article> */}

            {/* <div className="divider"></div> */}

            <section className="flex justify-between sm:flex-row flex-col gap-4">
              <Link
                href={"/updateprofile"}
                className="btn btn-primary rounded-2xl bg-warning border-none p-6 text-white font-bold text-xs sm:text-base"
              >
                {" "}
                <FaUserEdit /> Update Information
              </Link>

              <button
                onClick={() => signOutHandler()}
                className="flex gap-1.5 justify-center items-center rounded-xl bg-white border border-red-300 text-red-500 hover:bg-red-50 whitespace-nowrap border-2 p-4 px-8 rounded-2xl text-orange-600 font-bold text-xs sm:text-base"
              >
                Logout
              </button>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
};

export default ProfilePage;
