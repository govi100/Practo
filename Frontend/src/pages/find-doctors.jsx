import { useState } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import SearchForm from '../components/SearchForm';
import SearchResults from '../components/SearchResults.jsx';

export default function FindDoctors() {
  const [searchResults, setSearchResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (results) => {
    setSearchResults(results);
    setShowResults(true);
  };

  const handleBackToSearch = () => {
    setShowResults(false);
    setSearchResults(null);
  };

  if (showResults) {
    return (
      <>
        <Head>
          <title>Search Results - Find Doctors | Practo</title>
        </Head>
        <Header />
        <SearchResults searchData={searchResults} onBack={handleBackToSearch} />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Find Doctors - Practo</title>
        <meta name="description" content="Find and book appointments with doctors near you" />
      </Head>

      <main className="min-h-screen">
        <Header />
        
        <div className="bg-gradient-to-br from-practo-blue via-practo-dark-blue to-indigo-800 py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Find Doctors Near You
            </h1>
            <SearchForm onSearch={handleSearch} />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-3">Popular Specialties</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Dermatologist</li>
                <li>• Gynecologist</li>
                <li>• General Physician</li>
                <li>• Pediatrician</li>
                <li>• Orthopedist</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-3">Popular Locations</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• JP Nagar</li>
                <li>• Koramangala</li>
                <li>• Indiranagar</li>
                <li>• Whitefield</li>
                <li>• Electronic City</li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-3">Why Choose Practo?</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Verified doctors</li>
                <li>• Instant booking</li>
                <li>• Patient reviews</li>
                <li>• Easy rescheduling</li>
                <li>• Secure payments</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}