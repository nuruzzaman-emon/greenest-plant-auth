import React, { use, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";
import { toast, ToastContainer } from "react-toastify";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { signUp, profileUpdate ,signInWithGoogle} = use(AuthContext);
  const navigate = useNavigate();

  const handleShowPasswordBtn = () => {
    setShowPassword(!showPassword);
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const profile = {
      displayName: name,
      photoURL: photo,
    };
    const email = e.target.email.value;
    const password = e.target.password.value;
    const strongPassword = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!strongPassword.test(password)) {
      return setError(
        "Please Provide a Strong Password With One Uppercase, One Lowercase and Al Least 6 Digits"
      );
    }

    signUp(email, password)
      .then((result) => {
        const user = result.user;
        profileUpdate(profile);
        // console.log(user);
        navigate("/");
      })
      .catch((error) => {
        setError("");
        setError(error.message);
        console.log(error);
      });

  };

  const hanldeGoogleSignIn = () => { 
    signInWithGoogle().then(result => { 
      console.log(result.user)
      toast.success("Successfully sign in with Google")
    }).catch(error => { 
      setError(error.message)
      console.log(error.message)
    })
  }

  return (
    <div>
      <div className="flex justify-center items-center min-h-screen">
        <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl px-8 py-4">
          <h1 className="text-3xl font-bold text-center mt-5">
            Please Sign Up Your Account!
          </h1>
          <div className="card-body mt-7">
            <form onSubmit={handleSignUp}>
              <fieldset className="fieldset">
                <label className="label text-xl font-medium">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input mt-3"
                  placeholder="Your Name"
                  required
                />
                <label className="label text-xl font-medium">Photo URL</label>
                <input
                  type="text"
                  name="photo"
                  className="input mt-3"
                  placeholder="Your Photo URL"
                  required
                />
                <label className="label text-xl font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input mt-3"
                  placeholder="Email"
                  required
                />
                <label className="label text-xl font-medium">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="input mt-3"
                    placeholder="Password"
                    required
                  />
                  <a
                    onClick={handleShowPasswordBtn}
                    className="btn btn-xs absolute top-5 right-6"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </a>
                </div>
                <button className="btn btn-primary mt-4">Sign Up</button>
                {error && <p className="text-red-500">{error}</p>}
              </fieldset>
            </form>
            <div className="flex flex-col items-center justify-center space-y-5">
              <p className="mt-6">
                Already have an account?
                <Link to={"/auth/login"} className=" text-blue-500 font-bold ">
                  Login
                </Link>
              </p>
              <h2 className="text-xl text-gray-400 font-medium">
                -------OR-------
              </h2>
              {/* Google */}
              <button onClick={hanldeGoogleSignIn} className="btn bg-white text-black border-[#e5e5e5]">
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </button>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="top-center" />
    </div>
  );
};

export default SignUp;
