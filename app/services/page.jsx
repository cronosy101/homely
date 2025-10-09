'use client';

import Header from '@/components/Header';
import MainServices from '@/components/MainServices';
import { useInView } from '@/hooks/useInView';
import Image from 'next/image';

function Page() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <div>
      <Header />
      <MainServices />

      <section
        ref={ref}
        className="relative mt-20 flex flex-col items-center px-4 sm:px-6 lg:px-10 py-16 max-w-7xl mx-auto"
      >
        {/* Grid 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 mt-12 gap-10 md:gap-20 items-center">
          <div
            className={`flex flex-col gap-4 opacity-0 ${
              isInView
                ? '[animation:slideInLeft_0.6s_ease-out_forwards_0.2s]'
                : ''
            }`}
          >
            <p className="text-emerald-300 text-xl sm:text-2xl font-semibold">
              Smart light
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold leading-snug">
              Control your lights and appliances from anywhere, anytime
            </h3>
            <hr className="border-emerald-300 w-1/2" />
            <p className="text-lg sm:text-xl leading-relaxed text-gray-600">
              Easily manage your home lighting and appliances with our smart
              app. Set schedules, dim lights, and save energy without leaving
              your couch.
            </p>
            <button className="w-fit border rounded-2xl px-6 py-2 bg-emerald-300 hover:bg-emerald-300/50 transition">
              Contact us
            </button>
          </div>

          <div
            className={`relative w-full h-[250px] sm:h-[350px] lg:h-[400px] opacity-0 ${
              isInView
                ? '[animation:slideInRight_0.6s_ease-out_forwards_0.4s]'
                : ''
            }`}
          >
            <Image
              src="/services-page/service-page-001.jpg"
              alt="Smart home illustration"
              fill
              className="object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Grid 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 mt-20 gap-10 md:gap-20 items-center">
          <div
            className={`relative w-full h-[250px] sm:h-[350px] lg:h-[400px] opacity-0 ${
              isInView
                ? '[animation:slideInLeft_0.6s_ease-out_forwards_0.2s]'
                : ''
            }`}
          >
            <Image
              src="/services-page/service-page-002.jpg"
              alt="Smart home illustration"
              fill
              className="object-cover rounded-2xl shadow-lg"
            />
          </div>

          <div
            className={`flex flex-col gap-4 opacity-0 ${
              isInView
                ? '[animation:slideInRight_0.6s_ease-out_forwards_0.4s]'
                : ''
            }`}
          >
            <p className="text-emerald-300 text-xl sm:text-2xl font-semibold">
              Smart ecosystem
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold leading-snug">
              Connect all your devices seamlessly
            </h3>
            <hr className="border-emerald-300 w-1/2" />
            <p className="text-lg sm:text-xl leading-relaxed text-gray-600">
              Our smart ecosystem integrates lights, cameras, thermostats, and
              more, allowing you to control everything from a single intuitive
              platform.
            </p>
            <button className="w-fit border rounded-2xl px-6 py-2 bg-emerald-300 hover:bg-emerald-300/50 transition">
              Contact us
            </button>
          </div>
        </div>

        {/* Grid 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 mt-20 gap-10 md:gap-20 items-center">
          <div
            className={`flex flex-col gap-4 opacity-0 ${
              isInView
                ? '[animation:slideInLeft_0.6s_ease-out_forwards_0.2s]'
                : ''
            }`}
          >
            <p className="text-emerald-300 text-xl sm:text-2xl font-semibold">
              Smart CCTV
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold leading-snug">
              Monitor your home in real-time
            </h3>
            <hr className="border-emerald-300 w-1/2" />
            <p className="text-lg sm:text-xl leading-relaxed text-gray-600">
              Keep your home safe with intelligent CCTV cameras that detect
              motion, alert you instantly, and allow live streaming from
              anywhere in the world.
            </p>
            <button className="w-fit border rounded-2xl px-6 py-2 bg-emerald-300 hover:bg-emerald-300/50 transition">
              Contact us
            </button>
          </div>

          <div
            className={`relative w-full h-[250px] sm:h-[350px] lg:h-[400px] opacity-0 ${
              isInView
                ? '[animation:slideInRight_0.6s_ease-out_forwards_0.4s]'
                : ''
            }`}
          >
            <Image
              src="/services-page/service-page-003.jpg"
              alt="Smart home illustration"
              fill
              className="object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Page;
