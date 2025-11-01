import React from "react";

const PlantTips = ({ plantTips }) => {
  // console.log(plantTips);

  return (
    <div>
      <h2 className="text-5xl text-primary font-bold text-center mt-20 mb-16">
        Follow These Tips
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-12">
        {plantTips.map((plantTip) => (
          <div
            key={plantTip.id}
            className=" bg-white rounded-2xl shadow-md p-5"
          >
            <img
              src={plantTip.image}
              alt={plantTip.title}
              className="w-full h-76 object-cover rounded-2xl"
            />
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{plantTip.icon}</span>
                <h3 className="text-lg font-semibold text-gray-800">
                  {plantTip.title}
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {plantTip.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlantTips;
