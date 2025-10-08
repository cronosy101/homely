'use client';

import Header from '@/components/Header';
import Image from 'next/image';
import { useInView } from '@/hooks/useInView';

function Page() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <div>
      <Header />

      {/* Grid 1 */}
      <div className="w-full flex justify-center">
        <div
          ref={ref}
          className="w-6xl grid grid-cols-1 md:grid-cols-2 my-50 gap-20 items-center "
        >
          {/* Tekstblok */}
          <div
            className={`flex flex-col gap-5 opacity-0 ${
              isInView
                ? '[animation:slideInLeft_1s_ease-out_forwards_0.5s]'
                : ''
            }`}
          >
            <p className="text-emerald-300 text-2xl font-semibold">About us</p>
            <h3 className="text-3xl font-semibold leading-snug">
              We are Homely, we make your home & offices smart
            </h3>
            <hr className="border-emerald-300 w-1/2" />
            <p className="text-2xl leading-relaxed text-gray-600">
              Eventbrite is a global platform for live experiences that allows
              anyone to create, share, find and attend events that fuel their
              passions and enrich their lives. From music festivals, marathons,
              conferences, community rallies, and fundraisers, to gaming
              competitions and air guitar contests. Our mission is to bring the
              world together through live experiences.
            </p>
            <button className="w-50 border rounded-2xl px-6 py-2 bg-emerald-300 hover:cursor-pointer hover:bg-emerald-300/50">
              Contact us
            </button>
          </div>

          {/* Afbeelding */}
          <div
            className={`relative w-full h-[400px] opacity-0 ${
              isInView
                ? '[animation:slideInRight_1s_ease-out_forwards_0.7s]'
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
