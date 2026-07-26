"use client";

import { testimonials } from "@/data/testimonial";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  return (
    <section className="bg-black py-36 text-white">

      <div className="mx-auto max-w-5xl px-8">

        <p className="uppercase tracking-[0.35em] text-neutral-500">
          Testimonials
        </p>

        <h2 className="mt-5 text-6xl font-bold">
          What People Say
        </h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          autoplay={{
            delay: 5000,
          }}
          pagination={{
            clickable: true,
          }}
          loop
          className="mt-20"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.name}>
              <div className="mx-auto max-w-3xl rounded-[32px] border border-white/10 bg-white/5 p-14 text-center backdrop-blur-xl shadow-[0_40px_120px_rgba(0,0,0,0.3)]">
                <img
                  src={item.image}
                  className="mx-auto h-20 w-20 rounded-full object-cover"
                  alt={item.name}
                />

                <p className="mt-10 text-2xl leading-10 text-neutral-300 italic">
                  "{item.review}"
                </p>

                <h3 className="mt-10 text-xl font-semibold text-white">
                  {item.name}
                </h3>

                <span className="text-neutral-500">
                  {item.role}
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
}