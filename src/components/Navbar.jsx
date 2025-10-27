import React from "react";
import logo from "../assets/leaf.png";
import { NavLink } from "react-router";
const Navbar = () => {
  return (
    <div className="w-11/12 mx-auto navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <NavLink className="text-2xl font-medium m-3" to={"/"}>
              Home
            </NavLink>
            <NavLink className="text-2xl font-medium m-3" to={"/"}>
              Plants
            </NavLink>
            <NavLink className="text-2xl font-medium m-3" to={"/"}>
              My Profile
            </NavLink>
          </ul>
        </div>
         <div className="flex gap-1">
            <img className="w-8 h-8" src={logo} alt="" />
            <h2 className="text-2xl font-bold text-green-600">GreenNest</h2>
         </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <NavLink className="text-2xl font-medium m-3" to={"/"}>
            Home
          </NavLink>
          <NavLink className="text-2xl font-medium m-3" to={"/"}>
            Plants
          </NavLink>
          <NavLink className="text-2xl font-medium m-3" to={"/"}>
            My Profile
          </NavLink>
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn">Logout</a>
      </div>
    </div>
  );
};

export default Navbar;
