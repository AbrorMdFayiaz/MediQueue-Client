import React, { Suspense } from "react";
import NavLeftPortion from "./NavLeftPortion";
import NavMiddlePortion from "./NavMiddlePortion";
import NavRightPortion from "./NavRightPortion";
import Link from "next/link";

const Navbar = () => {
  return (
    <>
    <section className="  shadow-sm bg-base-100 sticky top-0 z-50">
      <div className="max-xl:collapse  w-full rounded-md py-3 container mx-auto">
  <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
  <label htmlFor="navbar-1-toggle" className="fixed inset-0 hidden max-xl:peer-checked:block"></label>
  <div className="collapse-title navbar ">
    {/* navbar start */}
    <div className="navbar-start">
      <label htmlFor="navbar-1-toggle" className="btn btn-ghost xl:hidden">
        <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
      </label>
        <NavLeftPortion></NavLeftPortion>
    </div>
{/* navbar center */}
    <div className="navbar-center hidden xl:flex">
      <ul className="flex gap-3">
          <NavMiddlePortion></NavMiddlePortion>
      </ul>
    </div>
    {/* navbar end */}
    <div className="navbar-end pl-6">
              <Suspense fallback={null}>
                <NavRightPortion />
              </Suspense>
    </div>
  </div>
{/* navbar collapse */}
  <div className="collapse-content xl:hidden z-1">
    <ul className="menu flex gap-3">
<NavMiddlePortion></NavMiddlePortion>
    </ul>
  </div>
</div>
    </section>
    </>
  );
};

export default Navbar;
