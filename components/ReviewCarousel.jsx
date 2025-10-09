'use client';
import { useState, useEffect } from 'react';
import reviews from '../data/reviews.json';

export default function ReviewCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 3) % reviews.length);
    }, 3000); // scroll elke 3 seconden
    return () => clearInterval(interval);
  }, []);

  const visibleReviews = [
    reviews[index],
    reviews[(index + 1) % reviews.length],
    reviews[(index + 2) % reviews.length],
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 bg-white shadow-lg rounded-2xl mt-16 flex flex-col items-center">
      {/* Titel */}
      <h2 className="font-bold text-3xl sm:text-4xl mb-4 text-center">
        What customers say
      </h2>

      {/* Groene lijn */}
      <hr className="w-24 border-t-4 mb-10 border-emerald-400 rounded-full" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 w-full mb-10">
        {visibleReviews.map((rev, i) => (
          <div
            key={i}
            className="p-6 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
          >
            <p className="italic mb-3 text-gray-700 text-sm sm:text-base">
              "{rev.text}"
            </p>
            <p className="font-semibold text-gray-900 text-sm sm:text-base">
              - {rev.name}
            </p>
            <p className="text-yellow-500 mt-2 text-base">
              {'★'.repeat(rev.rating)}
              {'☆'.repeat(5 - rev.rating)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
