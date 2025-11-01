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
    toast.info("Plsease check your email and verify the password");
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
            {user && <p>{user.email}</p>}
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
            <a onClick={handleLogOut} className="btn">
              Logout
            </a>
          ) : (
            <Link to={"/auth/login"} className="btn">
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
