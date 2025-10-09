'use client';

import {
  Lightbulb,
  ShieldCheck,
  Thermometer,
  Cctv,
  Wifi,
  BellRing,
} from 'lucide-react';
import gridItems from '../data/services.json';
import { useInView } from '@/hooks/useInView';

function MainServices() {
  const icons = {
    Lightbulb,
    ShieldCheck,
    Thermometer,
    Cctv,
    Wifi,
    BellRing,
  };

  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <div className="w-full flex justify-center pt-20 px-4 sm:px-6 lg:px-20 mb-20">
      <div ref={ref} className="w-full max-w-7xl flex flex-col items-center">
        <h2
          className={`font-bold text-3xl sm:text-4xl lg:text-5xl mb-8 sm:mb-20 text-center opacity-0 ${
            isInView ? '[animation:fadeDown_1s_ease-out_forwards_0.5s]' : ''
          }`}
        >
          Our Main Services
        </h2>

        <p
          className={`mb-8 sm:mb-12 text-center text-gray-600 max-w-2xl opacity-0 ${
            isInView ? '[animation:fadeUp_1s_ease-out_forwards_0.7s]' : ''
          }`}
        >
          We are designers who create intelligent illustrations which boost your
          business and aesthetics.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 w-full">
          {gridItems.map((item, i) => {
            const IconComponent = icons[item.icon];
            return (
              <div
                key={i}
                className={`flex flex-col items-center text-center p-6 shadow-xs rounded-lg transition-all duration-700 bg-white ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${1500 + i * 200}ms` }} // 1.5s wachttijd + staggered effect
              >
                <IconComponent
                  size={48}
                  strokeWidth={1.5}
                  className="mb-4 text-emerald-300"
                />
                <h1 className="text-xl sm:text-2xl font-semibold mb-2">
                  {item.title}
                </h1>
                <p className="text-gray-500">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MainServices;
