'use client';

import { useInView } from '@/hooks/useInView';
import Header from '@/components/Header';

function page() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <div>
      <Header />

      <section
        ref={ref}
        className="max-w-6xl mx-auto px-4 py-24 flex flex-col items-center"
      >
        <h2 className="text-5xl font-bold text-center mb-10 text-emerald-300">
          Contact Us
        </h2>
        <p className="text-xl text-gray-400 text-center max-w-2xl mb-16">
          We’d love to hear from you! Whether you have a question, want to
          collaborate, or need more information about our services — get in
          touch below.
        </p>

        {/* GRID - FORM + MAP */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full">
          {/* Contact Form */}
          <div
            className={`bg-white rounded-2xl shadow-lg p-10 flex flex-col gap-6 opacity-0 ${
              isInView
                ? '[animation:slideInLeft_0.8s_ease-out_forwards_0.2s]'
                : ''
            }`}
          >
            <h3 className="text-2xl font-semibold mb-2 text-gray-800">
              Send us a message
            </h3>

            <form className="flex flex-col gap-5">
              <div>
                <label className="block text-gray-600 mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-2">Message</label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-300 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="mt-2 w-full bg-emerald-300 text-white text-lg font-semibold rounded-xl py-3 hover:bg-emerald-400 transition-all"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Google Map */}
          <div
            className={`rounded-2xl overflow-hidden shadow-lg opacity-0 ${
              isInView
                ? '[animation:slideInRight_0.8s_ease-out_forwards_0.4s]'
                : ''
            }`}
          >
            <iframe
              title="New York Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24149.749223653177!2d-74.0060155!3d40.7127281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316aa0d1f1%3A0x35e5fbc1cfdc18a!2sNew%20York%2C%20USA!5e0!3m2!1sen!2sus!4v1696730215105!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '500px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

export default page;
