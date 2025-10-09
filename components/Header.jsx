'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

function Header() {
  const [offsetY, setOffsetY] = useState(0);
  const pathname = usePathname();

  const handleScroll = () => setOffsetY(window.scrollY * 0.5);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerConfig = {
    '/services': {
      image: '/header-image-003.jpg',
      h2: 'We make smart homes for smart people, like you',
      p: 'We are designers who create intelligent illustrations which boost your business and aesthetic',
    },
    '/about': {
      image: '/header-image.jpg',
      h2: 'Learn more about our journey',
      p: 'Discover how we build innovative solutions for modern homes',
    },
    '/caseStudy': {
      image: '/header-image-002.jpeg',
      h2: 'Learn more about our journey',
      p: 'Discover how we build innovative solutions for modern homes',
    },
    '/contactUs': {
      image: '/header-image-003.jpg',
      h2: 'Get in touch with us',
      p: 'We are here to answer your questions and discuss your projects',
    },
    default: {
      image: '/header-image-002.jpeg',
      h2: 'Welcome to Homely',
      p: 'Creating beautiful, intelligent homes for everyone',
    },
  };

  const { image, h2, p } = headerConfig[pathname] || headerConfig.default;

  return (
    <div className="relative w-full h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
      {/* Parallax image */}
      <div
        className="absolute inset-0 z-10"
        style={{ transform: `translateY(${offsetY}px)` }}
      >
        <Image alt="header image" src={image} fill className="object-cover" />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 z-20 pointer-events-none" />

      {/* Content gecentreerd */}
      <div className="relative z-30 h-full flex flex-col items-center justify-center gap-6 sm:gap-10">
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center max-w-full px-4 sm:px-6 md:px-10 opacity-0 [animation:fadeUp_1s_ease-out_forwards_0s]">
          {h2}
        </h2>
        <p className="text-white text-lg sm:text-xl md:text-2xl text-center max-w-xl px-4 sm:px-6 md:px-0 opacity-0 [animation:fadeUp_1s_ease-out_forwards_0.5s]">
          {p}
        </p>
        <div className="text-white flex flex-col sm:flex-row gap-4 sm:gap-10 text-2xl opacity-0 [animation:fadeUp_1s_ease-out_forwards_1s]">
          <button className="border rounded-2xl px-6 py-2 bg-emerald-300 hover:cursor-pointer hover:bg-emerald-300/50">
            get started
          </button>
          <button className="border rounded-2xl px-6 py-2 hover:cursor-pointer hover:bg-emerald-300/50">
            info
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;
