'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import reviews from '../data/reviews.json';

export default function ReviewCarousel() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-2xl mt-50 flex flex-col items-center">
      {/* Titel */}
      <h2 className="font-bold text-4xl mb-4">What customers say</h2>

      {/* Groene lijn */}
      <hr className="z-30 w-24 border-t-4 mb-20 border-emerald-400 rounded-full" />

      <Swiper
        modules={[Autoplay]}
        spaceBetween={16}
        slidesPerView={3}
        loop={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="mb-20"
      >
        {reviews.map((rev, i) => (
          <SwiperSlide key={i}>
            <div className="flex-1 p-4 border rounded-xl shadow-sm bg-white h-full flex flex-col justify-between">
              <p className="italic mb-2 text-gray-700">"{rev.text}"</p>
              <p className="font-semibold text-gray-900">- {rev.name}</p>
              <p className="text-yellow-500 mt-1">
                {'★'.repeat(rev.rating)}
                {'☆'.repeat(5 - rev.rating)}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
