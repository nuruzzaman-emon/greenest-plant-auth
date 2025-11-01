import React from "react";
import logoImg from '/plant.png'
import { Link } from "react-router";
import { FaFacebook, FaInstagram, FaPinterest } from "react-icons/fa";

const Footer = () => {
  return (
    <div className=" bg-black text-white py-10">
        <div className="w-8/12 mx-auto flex  justify-between items-center">
      <div className="flex gap-1">
        <img className="w-8 h-8" src={logoImg} alt="" />
        <h2 className="text-2xl font-bold text-primary">GreenNest</h2>
      </div>
      <div>
        <p><Link to={"/about"}>About</Link></p>
        <p><Link to={"/contact"}>Contact</Link></p>
        <p><Link to={"/privacy-policy"}>Privacy Policy</Link></p>
      </div>
      <div> 
        <p><Link className="flex items-center gap-1" to={"https://web.facebook.com/?_rdc=1&_rdr#"} target="_blank"><FaFacebook/> <span>Facebook</span></Link></p>
        <p>        <Link className="flex items-center gap-1" to={"https://www.instagram.com/"} target="_blank"><FaInstagram/> <span>Instagram</span></Link></p>
        <p>        <Link className="flex items-center gap-1" to={"https://www.pinterest.com/"} target="_blank"><FaPinterest/> <span>Pinterest</span></Link></p>
      </div>
    </div>
    <p className="font-medium text-center mt-7">© 2025 GreenNest. All rights reserved.</p>
    </div>
  );
};

export default Footer;
