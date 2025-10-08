'use client';

import Link from 'next/link';
import { Github, Twitter, Linkedin, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'About us', path: '/about' },
    { label: 'Case Study', path: '/caseStudy' },
    { label: 'Contact Us', path: '/contactUs' },
  ];

  return (
    <nav className="w-full bg-transparent border-b border-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 text-white">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="font-extrabold text-3xl">
            Homely
          </Link>
        </div>

        {/* Links in het midden */}
        <div className="hidden md:flex flex-1 justify-center gap-4 items-center">
          {links.map((link, i) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={i}
                href={link.path}
                className={`text-xl py-1 px-4 rounded hover:bg-emerald-300 transition ${
                  isActive ? 'font-semibold bg-emerald-300 shadow-md' : ''
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Social Icons */}
        <div className="hidden md:flex flex-shrink-0 gap-3">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300"
          >
            <Github size={24} />
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300"
          >
            <Twitter size={24} />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300"
          >
            <Linkedin size={24} />
          </a>
        </div>

        {/* Hamburger menu voor mobiel */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/80 text-white px-4 py-4 space-y-3">
          {links.map((link, i) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={i}
                href={link.path}
                className={`block text-lg py-2 px-2 rounded hover:bg-emerald-300 transition ${
                  isActive ? 'font-semibold bg-emerald-300 shadow-md' : ''
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="flex gap-4 mt-2">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300"
            >
              <Github size={24} />
            </a>
            <a
              href="https://twitter.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300"
            >
              <Twitter size={24} />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
