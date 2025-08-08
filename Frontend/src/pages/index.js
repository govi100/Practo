import { useState } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import SearchForm from '../components/SearchForm';
import ServiceCards from '../components/ServiceCards';
import SearchResults from '../components/SearchResults.jsx';

export default function Home() {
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
          <title>Search Results - Practo</title>
        </Head>
        <Header />
        <SearchResults searchData={searchResults} onBack={handleBackToSearch} />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Practo - Your home for health</title>
        <meta name="description" content="Find and book appointments with doctors" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-practo-blue via-practo-dark-blue to-indigo-800">
        <Header />
        
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-32 h-32 border-2 border-white rounded-full"></div>
            <div className="absolute top-40 right-20 w-24 h-24 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-white rounded-full"></div>
            <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-yellow-400 rounded-full"></div>
            
            {/* Medical icons pattern */}
            <div className="absolute top-1/4 left-1/5">
              <div className="w-16 h-16 border-2 border-white rounded-lg transform rotate-12"></div>
            </div>
            <div className="absolute bottom-1/4 right-1/4">
              <div className="w-12 h-12 border-2 border-white rounded-full"></div>
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">
                Your home for health
              </h1>
              
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
                  Find and Book
                </h2>
                <SearchForm onSearch={handleSearch} />
              </div>
            </div>
          </div>
        </section>

        {/* Service Cards Section */}
        <ServiceCards />
      </main>
    </>
  );
}