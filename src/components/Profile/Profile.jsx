import React, { use } from "react";
import { AuthContext } from "../../Provider/AuthContext";

const Profile = () => {
  const { user, profileUpdate } = use(AuthContext);
  // console.log(user);

  const handleUpdateForm = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const profile = {
      displayName: name,
      photoURL: photo,
    };
    profileUpdate(profile);
  };

  return (
    <div className="w-11/12 mx-auto min-h-screen flex flex-col justify-center items-center bg-white ">
      <div className=" space-y-4 p-5 ">
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Name : {user.displayName}
          </h2>
          <p className="text-lg">Email : {user.email}</p>
        </div>
        <div>
          <img className="w-96 h-96 rounded-[50%]" src={user.photoURL} alt="" />
        </div>
      </div>
      <div className="card bg-base-100 w-full max-w-lg shrink-0 shadow-2xl p-5 mb-5">
        <h1 className="text-3xl font-bold my-5">Update Your Profile</h1>
        <div className="card-body w-full">
          <form onSubmit={handleUpdateForm}>
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input"
                placeholder="Enter Your Name"
                required
              />
              <label className="label">Photo URl</label>
              <input
                type="text"
                name="photo"
                className="input"
                placeholder="Enter Your Photo Link"
                required
              />
              <button className="btn btn-primary mt-4">Update</button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
