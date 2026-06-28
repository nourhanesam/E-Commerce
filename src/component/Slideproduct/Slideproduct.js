import React from "react";
import Product from "./product";
import "./slideproduct.css";
import { useRef, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

function Slideproduct({ title, data}) {
  return (
    <div className="slideproduct slide">
      <div className="container">
        <div className="topslide">
          <h2>{title}</h2>
          <p>Add bestselling products to weekly line up</p>
        </div>
        <Swiper
          slidesPerView={5}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          navigation={true}
          modules={[Navigation, Autoplay]}
          className="mySwiper"
        >
          {data.map((item)=>{
            return   <SwiperSlide>   <Product item={item} /> </SwiperSlide>
          })}
       
    
        </Swiper>
      </div>
    </div>
  );
}

export default Slideproduct;
