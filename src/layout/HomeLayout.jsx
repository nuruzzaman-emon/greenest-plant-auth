import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer/Footer";
import { Outlet } from "react-router";

const HomeLayout = () => {
  
  
  return (
    <div className="bg-base-300 min-h-screen">
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;
