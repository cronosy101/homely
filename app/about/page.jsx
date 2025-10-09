'use client';

import Header from '@/components/Header';
import Image from 'next/image';
import { useInView } from '@/hooks/useInView';

function Page() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <div>
      <Header />

      <div className="w-full flex justify-center px-4 sm:px-6 lg:px-10">
        <div
          ref={ref}
          className="max-w-7xl grid grid-cols-1 md:grid-cols-2 my-20 gap-10 md:gap-20 items-center"
        >
          {/* Tekstblok */}
          <div
            className={`flex flex-col gap-5 opacity-0 ${
              isInView
                ? '[animation:slideInLeft_1s_ease-out_forwards_0.3s]'
                : ''
            }`}
          >
            <p className="text-emerald-300 text-xl sm:text-2xl font-semibold">
              About us
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold leading-snug">
              We are Homely — we make your home & offices smart
            </h3>
            <hr className="border-emerald-300 w-1/2" />
            <p className="text-lg sm:text-xl leading-relaxed text-gray-600">
              Eventbrite is a global platform for live experiences that allows
              anyone to create, share, find and attend events that fuel their
              passions and enrich their lives. From music festivals, marathons,
              conferences, community rallies, and fundraisers, to gaming
              competitions and air guitar contests. Our mission is to bring the
              world together through live experiences.
            </p>
            <button className="w-fit border rounded-2xl px-6 py-2 bg-emerald-300 hover:bg-emerald-300/50 transition">
              Contact us
            </button>
          </div>

          {/* Afbeelding */}
          <div
            className={`relative w-full h-[250px] sm:h-[350px] lg:h-[400px] opacity-0 ${
              isInView
                ? '[animation:slideInRight_1s_ease-out_forwards_0.5s]'
                : ''
            }`}
          >
            <Image
              src="/about-us.jpg"
              alt="Smart home illustration"
              fill
              className="object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
