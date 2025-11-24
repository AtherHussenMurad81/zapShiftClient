import React from "react";
import "swiper/css";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import amazon from "../../../assets/brands/amazon.png";
import casio from "../../../assets/brands/casio.png";
import moonstar from "../../../assets/brands/moonstar.png";
import startPlus from "../../../assets/brands/star.png";
import startPeople from "../../../assets/brands/start_people.png";
import randStart from "../../../assets/brands/randstad.png";

const Brands = () => {
  const brankLogo = [
    amazon,
    startPeople,
    startPlus,
    casio,
    moonstar,
    randStart,
  ];
  return (
    <Swiper
      slidesPerView={4}
      centeredSlides={true}
      spaceBetween={30}
      grabCursor={true}
      pagination={{
        clickable: true,
      }}
      loop={true}
      autoplay={{
        delay: 1000,
        disableOnInteraction: false,
      }}
      modules={[Pagination, Autoplay]}
      className="mySwiper"
    >
      {brankLogo.map((logo, index) => (
        <SwiperSlide>
          <img src={logo} key={index} alt="" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Brands;
