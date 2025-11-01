import React from "react";
import { FaStar } from "react-icons/fa";
import { Link, useLoaderData, useParams } from "react-router";

const AllPlants = () => {
  const allPlants = useLoaderData();
  const allCardPlants = allPlants.slice(0, 12);
  const params = useParams();
  console.log(params, allCardPlants);
  return (
    <div className="w-11/12 mx-auto">
      <h2 className="text-5xl text-primary font-bold text-center mt-20 mb-16">
        All Plants Are Here
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-7 mt-12">
        {allCardPlants.map((plant) => (
          <div
            key={plant.plantId}
            className="bg-white shadow-md  rounded-lg hover:shadow-lg p-5"
          >
            <img
              src={plant.image}
              alt={plant.plantName}
              className="w-full h-56 object-cover rounded-lg"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-800">
                {plant.plantName}
              </h2>

              <div className="flex items-center justify-between mt-2">
                <p className="text-green-600 font-bold text-lg">
                  ${plant.price}
                </p>
                <div className="flex items-center text-yellow-500">
                  <FaStar className="mr-1" />
                  <span className="text-sm font-medium">{plant.rating}</span>
                </div>
              </div>
              <Link to={`/plant-details/${plant.plantId}`}>
                <button className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllPlants;
