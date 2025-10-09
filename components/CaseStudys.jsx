import caseStudys from '../data/caseStudys.json';
import Image from 'next/image';

function CaseStudys() {
  return (
    <div className="w-full flex flex-col items-center mt-16 px-4 sm:px-6 lg:px-10">
      {/* Titel */}
      <h2 className="font-bold text-3xl sm:text-4xl mb-4 text-center">
        Case Studies
      </h2>

      {/* Groene lijn */}
      <hr className="z-30 w-24 border-t-4 border-emerald-400 rounded-full mb-6" />

      {/* Paragraaf */}
      <p className="text-base sm:text-lg max-w-2xl mt-2 mb-12 text-center text-gray-600">
        SPECIAL FOR YOU
      </p>

      {/* Grid */}
      <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {caseStudys.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="relative w-full h-56 sm:h-64 md:h-72">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">{item.tekst}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CaseStudys;
