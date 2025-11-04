import React, { use } from "react";
import { AuthContext } from "../../Provider/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router";

const ForgetPassword = () => {
  const { resetPassword } = use(AuthContext);

  const handleforgetPassword = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    resetPassword(email)
      .then(() => {
        console.log("email", email);
        toast.info("Please go to your email and type a new password");
        e.target.reset();
      })
      .catch((error) => console.log(error));
  };
  return (
    <div>
      <form onSubmit={handleforgetPassword}>
        <fieldset className="max-w-md mx-auto min-h-[50vh] bg-white m-8 p-9">
          <div className="flex flex-col space-y-4 p-5">
            <label className="label text-xl font-medium">Email</label>
            <input
              className="max-w-sm p-4 input"
              name="email"
              type="email"
              placeholder="Enter Your Email"
              required
            />
            <button className="btn btn-primary w-[200px]  mt-6">Sent</button>
          </div>
        <p className="text-lg text-blue-500"><Link to={"/auth/login"}>Login</Link></p>
        </fieldset>
      </form>
      <ToastContainer position="top-center" />
    </div>
  );
};

export default ForgetPassword;
