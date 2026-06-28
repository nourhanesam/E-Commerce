import React from "react";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from 'swiper/modules';
import { Link } from "react-router-dom";
function Heroslider() {
  return (
    <>
      <div className="hero">
        <div className="container">
          <Swiper
          loop={true}
            pagination={true}
          autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            modules={[Pagination, Autoplay]}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="content">
                <h4>Introduction The New </h4>
                <h3>
                  Microsoft Xbox <br /> 360 Controller{" "}
                </h3>
                <p>Windows Xp/10/7/8 Ps3, Tv Box </p>
                <Link to="/" className="btn">
                  Shop Now
                </Link>
              </div>
              <img src={process.env.PUBLIC_URL + "/img/banner_Hero1.jpg"} alt="hero1"></img>
            </SwiperSlide>
            <SwiperSlide>
              {" "}
              <div className="content">
                <h4>New arrival </h4>
                <h3>
                 xiaomi air 75 <br /> earbuds{" "}
                </h3>
                <p>AAC HD Sound Quality </p>
                <Link to="/" className="btn">
                  Shop Now
                </Link>
              </div>
              <img src={process.env.PUBLIC_URL + "/img/banner_Hero2.jpg"} alt="hero2"></img>
            </SwiperSlide>
            <SwiperSlide>
              {" "}
              <div className="content">
                <h4>mini-x6u speaker </h4>
                <h3>
                  Led bluetooth  <br /> speaker lamp{" "}
                </h3>
                <p>Upport 3.5 mm jack audio input </p>
                <Link to="/" className="btn">
                  Shop Now
                </Link>
              </div>
              <img src={process.env.PUBLIC_URL + "/img/banner_Hero3.jpg"} alt="hero3"></img>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default Heroslider;
