'use client';
import { useState, useEffect } from 'react';
import reviews from '../data/reviews.json';

export default function ReviewCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 3) % reviews.length);
    }, 2000); // scroll elke 2 seconden
    return () => clearInterval(interval);
  }, []);

  const visibleReviews = [
    reviews[index],
    reviews[(index + 1) % reviews.length],
    reviews[(index + 2) % reviews.length],
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-2xl mt-25 flex flex-col items-center">
      {/* Titel */}
      <h2 className={`font-bold text-4xl mb-4 `}>What customers say</h2>

      {/* Groene lijn */}
      <hr
        className={`z-30 w-24 border-t-4 mb-20 border-emerald-400 rounded-full `}
      />

      <div className="flex gap-4 transition-all duration-500 mb-20">
        {visibleReviews.map((rev, i) => (
          <div
            key={i}
            className="flex-1 p-4 border rounded-xl shadow-sm bg-white"
          >
            <p className="italic mb-2 text-gray-700">"{rev.text}"</p>
            <p className="font-semibold text-gray-900">- {rev.name}</p>
            <p className="text-yellow-500 mt-1">
              {'★'.repeat(rev.rating)}
              {'☆'.repeat(5 - rev.rating)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
