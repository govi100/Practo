import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-practo-blue rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-2xl font-bold text-gray-800">practo</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/find-doctors" className="text-gray-700 hover:text-practo-blue font-medium">
              Find Doctors
            </Link>
            <Link href="/video-consult" className="text-gray-700 hover:text-practo-blue font-medium">
              Video Consult
            </Link>
            <Link href="/surgeries" className="text-gray-700 hover:text-practo-blue font-medium">
              Surgeries
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
                NEW
              </span>
              <span className="text-gray-700">For Corporates</span>
            </div>
            <div className="text-gray-700">For Providers</div>
            <div className="text-gray-700">Security & help</div>
            <button className="text-practo-blue hover:text-practo-dark-blue font-medium">
              Login / Signup
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/find-doctors" className="block py-2 text-gray-700">Find Doctors</Link>
            <Link href="/video-consult" className="block py-2 text-gray-700">Video Consult</Link>
            <Link href="/surgeries" className="block py-2 text-gray-700">Surgeries</Link>
            <Link href="/login" className="block py-2 text-practo-blue">Login / Signup</Link>
          </div>
        )}
      </div>
    </header>
  );
}