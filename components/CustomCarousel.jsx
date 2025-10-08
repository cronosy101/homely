'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const images = [
  'jahanzeb-ahsan-C_ZR3XqXxO8-unsplash.jpg',
  //   'jakob-owens-oVEIpgX0K7I-unsplash.jpg',
  'k-b-ijlKbS-3MRc-unsplash.jpg',
  'nick-karvounis-3_ZGrsirryY-unsplash.jpg',
  'trnava-university-uYaX8Owwhis-unsplash.jpg',
];

export default function CustomCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute top-0 z-0 w-full h-[40rem] overflow-hidden  ">
      {images.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={`/citys/${src}`}
            alt={`Slide ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}
    </div>
  );
}
