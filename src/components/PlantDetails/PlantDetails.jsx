import React from "react";
import { FaStar } from "react-icons/fa";
import { useLoaderData, useParams } from "react-router";
import { toast, ToastContainer } from "react-toastify";

const PlantDetails = () => {
  const allData = useLoaderData();
  const { id } = useParams();
  const findPlant = allData.find((plant) => plant.plantId == id);
  // console.log(findPlant);
  // console.log(allData, id);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    toast.success("Plant Booked Successfully", {
      position: "top-center",
      style: {
        fontSize: "24px",
        fontWeight: "600",
        color: "green",
        Width: "350px",
      },
    });
    // console.log("clicked");
  };

  return (
    <div>
      <div className="w-11/12 mx-auto flex items-center gap-10 bg-white rounded-2xl shadow-lg  my-8 p-5">
        {/* Image Section */}
        <div className="w-full h-full">
          <img
            src={findPlant.image}
            alt={findPlant.plantName}
            className="w-full h-[400px] object-cover rounded-2xl "
          />
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4">
          <h2 className="text-3xl font-bold text-green-800 flex items-center gap-2">
            {findPlant.plantName}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {findPlant.description}
          </p>

          {/* Price & Rating */}
          <div className="flex justify-between items-center pt-2">
            <div>
              <p className="text-lg font-semibold text-green-700">
                Price: ${findPlant.price}
              </p>
              <p className="text-sm text-gray-600">
                Stock Available: {findPlant.availableStock}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <FaStar className="text-yellow-500" />
              <span className="font-medium text-gray-700">
                {findPlant.rating}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Booking Form */}
      <div className="w-6/12 mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-green-50 p-5 mt-6 rounded-xl border border-green-200"
        >
          <h3 className="text-xl font-semibold text-green-800 mb-3">
            Book Consultation
          </h3>

          <div className="card bg-base-100 w-full  shrink-0 shadow-2xl">
            <div className="card-body">
              <fieldset className="fieldset space-y-3">
                <label className="label text-xl font-medium">Name</label>
                <input
                  type="text"
                  className="input w-full text-lg"
                  placeholder="Your Name"
                  required
                />
                <label className="label text-xl font-medium">Email</label>
                <input
                  type="email"
                  className="input w-full text-lg"
                  placeholder="Your Email"
                  required
                />
                <button className="btn btn-primary text-xl font-medium mt-4">
                  Book Now
                </button>
              </fieldset>
            </div>
          </div>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default PlantDetails;
