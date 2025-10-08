import caseStudys from '../data/caseStudys.json';
import Image from 'next/image';

function CaseStudys() {
  return (
    <div className="w-full flex flex-col items-center mt-25">
      {/* Titel */}
      <h2 className={`font-bold text-4xl mb-4 `}>Case Studies</h2>

      {/* Groene lijn */}
      <hr className={`z-30 w-24 border-t-4 border-emerald-400 rounded-full `} />

      {/* Paragraaf */}
      <p className={`text-base max-w-2xl mt-5 mb-25 text-center `}>
        SPECIAL FOR YOU
      </p>
      <div className="w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {caseStudys.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="relative w-full h-64">
              <Image
                src={item.image}
                className="object-cover"
                fill
                alt={item.title}
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.tekst}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default CaseStudys;
