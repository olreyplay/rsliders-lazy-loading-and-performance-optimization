import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";

export default function LazySwiper() {
  return (
    <div style={{ width: "600px", margin: "40px auto" }}>
      <Swiper spaceBetween={20} slidesPerView={1}>
        <SwiperSlide>
          <img
            src="https://picsum.photos/600/300?random=1"
            loading="lazy"
            alt="Slide 1"
            style={imgStyle}
          />
          <div className="swiper-lazy-preloader" />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://picsum.photos/600/300?random=2"
            loading="lazy"
            alt="Slide 2"
            style={imgStyle}
          />
          <div className="swiper-lazy-preloader" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

const imgStyle = {
  width: "100%",
  height: 300,
  objectFit: "cover",
  borderRadius: 12,
};
