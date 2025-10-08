'use client';
import Image from 'next/image';
import { useInView } from '@/hooks/useInView';
import Header from '@/components/Header';
import caseStudies from '@/data/caseStudysPage.json';

function Page() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <div>
      <Header />
      <section
        ref={ref}
        className="max-w-6xl mx-auto px-4 py-24 flex flex-col items-center"
      >
        <h2 className="text-5xl font-bold text-center mb-10 text-emerald-300">
          Our Case Studies
        </h2>
        <p className="text-xl text-gray-400 text-center max-w-2xl mb-16">
          Discover how we’ve helped our clients build smarter homes, offices,
          and experiences through intelligent design.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 w-full">
          {caseStudies.map((item, i) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                isInView ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                animation: isInView
                  ? `fadeUp 0.8s ease-out forwards ${i * 0.2}s`
                  : 'none',
              }}
            >
              <div className="relative w-full h-[250px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-400">{item.date}</p>
                <h3 className="text-2xl font-semibold mt-2 mb-3 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {item.description}
                </p>
                <button className="border border-emerald-300 rounded-xl px-5 py-2 text-emerald-700 hover:bg-emerald-300 hover:text-white transition">
                  Read more
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Page;
