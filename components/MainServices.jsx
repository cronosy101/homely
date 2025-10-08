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
    <div className="h-[600px] w-full flex justify-center pt-20 mb-70">
      <div ref={ref} className="w-6xl flex flex-col items-center">
        <h2
          className={`font-bold text-4xl mb-20 opacity-0 ${
            isInView ? '[animation:fadeDown_1s_ease-out_forwards_0.5s]' : ''
          }`}
        >
          Our Main Services
        </h2>

        <p
          className={`mb-30 opacity-0 ${
            isInView ? '[animation:fadeUp_1s_ease-out_forwards_0.7s]' : ''
          }`}
        >
          We are designers who create intelligent illustrations which boost your
          business and aesthetics.
        </p>

        <div className="grid grid-cols-3 gap-10">
          {gridItems.map((item, i) => {
            const IconComponent = icons[item.icon];
            return (
              <div
                key={i}
                className={`flex flex-col items-center text-center p-4 shadow-xs transition-all duration-700 ${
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
                <h1 className="text-2xl font-semibold mb-2">{item.title}</h1>
                <p className="text-gray-500 w-[80%]">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default MainServices;
