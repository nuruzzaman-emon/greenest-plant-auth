import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const Experts = ({ experts }) => {
  // console.log(experts);
  return (
    <div>
      <h2 className="text-5xl text-primary font-bold text-center mt-20 mb-16">
        Meet Our Green Experts
      </h2>
      <Swiper
        modules={[Navigation, Pagination, Scrollbar, A11y, EffectFade]}
        effect="flip"
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
      >
        {experts.map((expert) => (
          <SwiperSlide>
            <div className="flex flex-col md:flex-row items-center gap-6 bg-white rounded-2xl shadow-md  p-4">
              {/* Left: Image */}
              <div className="w-full md:w-1/3 shrink-0">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-full h-64 md:h-96 object-cover rounded-xl md:rounded-l-2xl"
                />
              </div>

              {/* Right: Info */}
              <div className="w-full md:w-2/3 flex flex-col justify-center text-left px-12">
                <h2 className="text-2xl font-semibold text-gray-800 mb-1">
                  {expert.name}
                </h2>
                <p className="text-green-600 font-medium mb-3">
                  {expert.specialization}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {expert.bio}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
        ...
      </Swiper>
    </div>
  );
};

export default Experts;
