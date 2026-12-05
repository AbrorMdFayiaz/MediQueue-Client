import Link from "next/link";
import React from "react";

const notfound = () => {
  return (
    <section className="text-center my-auto  flex flex-col items-center px-4 py-20">
      <h1 className="text-8xl md:text-9xl font-black text-warning leading-none">404</h1>
      <div className="mt-4 font-extrabold text-2xl md:text-3xl">Page Not Found.</div>
      <h1 className="pt-3 pb-6 text-sm md:text-base text-base-content/60">Go to HomePage to Continue.</h1>
      <Link
        href={"/"}
        className="btn rounded-xl border-none bg-warning hover:bg-amber-500 text-white px-8"
      >
        Home
      </Link>
    </section>
  );
};

export default notfound;
