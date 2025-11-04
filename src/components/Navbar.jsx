import React from "react";
import logoImg from "/plant.png";
import { Link, NavLink } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../Provider/AuthContext";
import { toast } from "react-toastify";
const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut();
    toast.info("Log out Successfully");
    return;
  };
  // console.log(user)
  return (
    <div>
      <div className="w-11/12 mx-auto navbar bg-base-100 shadow-sm py-5">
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
              <NavLink className="text-2xl font-medium m-3" to={"/allplants"}>
                Plants
              </NavLink>
              <NavLink className="text-2xl font-medium m-3" to={"/"}>
                My Profile
              </NavLink>
            </ul>
          </div>
          <div className="flex gap-1">
            <img className="w-8 h-8" src={logoImg} alt="" />
            <h2 className="text-2xl font-bold text-primary">GreenNest</h2>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <NavLink to={"/"} className="text-2xl font-medium m-3">
              Home
            </NavLink>
            <NavLink className="text-2xl font-medium m-3" to={"/allplants"}>
              Plants
            </NavLink>
            <NavLink className="text-2xl font-medium m-3" to={"/profile"}>
              My Profile
            </NavLink>
          </ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <div className="flex items-center gap-2">
              <img
                className="h-10 w-10 rounded-[50%]"
                src={user.photoURL}
                alt=""
              />
              <button
                className="btn"
                popoverTarget="popover-1"
                style={
                  { anchorName: "--anchor-1" } /* as React.CSSProperties */
                }
              >
                click
              </button>

              <ul
                className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
                popover="auto"
                id="popover-1"
                style={
                  { positionAnchor: "--anchor-1" } /* as React.CSSProperties */
                }
              >
                <li>
                  <a>DisplayName</a>
                </li>
                <li>
                  <a onClick={handleLogOut}>Log Out</a>
                </li>
              </ul>
            </div>
          ) : (
            <div>
              {/* change popover-1 and --anchor-1 names. Use unique names for each dropdown */}
              {/* For TSX uncomment the commented types below */}
              <button
                className="btn"
                popoverTarget="popover-1"
                style={
                  { anchorName: "--anchor-1" } /* as React.CSSProperties */
                }
              >
                click
              </button>

              <ul
                className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
                popover="auto"
                id="popover-1"
                style={
                  { positionAnchor: "--anchor-1" } /* as React.CSSProperties */
                }
              >
                <li>
                  <Link to={"/auth/login"}>Login</Link>
                </li>
                <li>
                  <Link to={"/auth/signup"}>Sign Up</Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
