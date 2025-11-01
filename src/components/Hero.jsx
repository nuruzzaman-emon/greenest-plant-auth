import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const Hero = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Scrollbar, A11y, EffectFade]}
      effect="flip"
      spaceBetween={50}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      scrollbar={{ draggable: true }}
    >
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={"https://i.ibb.co.com/PG6M3pPH/snakes3.jpg"}
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            A hardy plant that purifies indoor air and thrives in low light
          </p>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={"https://i.ibb.co.com/j93QZDkV/Monstera-Deliciosa.jpg"}
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            A tropical beauty with large split leaves. Adds a bold statement to
            any living space
          </p>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={"https://i.ibb.co.com/pBm6J2ky/Peace-Lily.jpg"}
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            Elegant white blooms and glossy leaves that help purify indoor air
          </p>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={"https://i.ibb.co.com/wr7StXJx/Aloe-Vera.jpg"}
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            A soothing succulent known for its healing gel. Great for sunny
            windowsills
          </p>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={"https://i.ibb.co.com/d0NTJFZQ/ZZ-Plant.jpg"}
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            Tolerates neglect and low light, perfect for busy plant lovers
          </p>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={
              "https://i.ibb.co.com/ccTfBqZ5/snake.jpghttps://i.ibb.co.com/nqnfb0Wb/Fiddle-Leaf-Fig.jpg"
            }
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            A trendy plant with large violin-shaped leaves. Prefers bright,
            indirect sunlight
          </p>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={"https://i.ibb.co.com/677XBYYy/Spider-Plant.jpg"}
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            Produces baby offshoots and cleans the air naturally. Great for
            hanging pots.
          </p>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={"https://i.ibb.co.com/r2sk9gzW/Rubber-Plant.jpg"}
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            A hardy plant that purifies indoor air and thrives in low light
          </p>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="relative w-full h-[50vh] ">
          <img
            className="absolute w-full h-full object-cover z-0"
            src={"https://i.ibb.co.com/FLF1F2pp/Pothos-Golden.jpg"}
            alt=""
          />
          <p className="text-3xl font-bold inset-0 absolute flex items-center justify-center text-[#f9ca24] z-10">
            Fast-growing vine that looks great in hanging baskets or on shelves
          </p>
        </div>
      </SwiperSlide>
      ...
    </Swiper>
  );
};

export default Hero;
