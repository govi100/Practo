import { useState, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';
import { doctorAPI } from '../utils/api';

export default function SearchForm({ onSearch, initialLocation = 'Bangalore' }) {
  const [location, setLocation] = useState(initialLocation);
  const [doctorType, setDoctorType] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const popularSearches = [
    'Dermatologist',
    'Pediatrician', 
    'Gynecologist/Obstetrician',
    'Other'
  ];

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const response = await doctorAPI.getFilters();
        if (response.success) {
          setSuggestions(response.data.specializations || []);
        }
      } catch (error) {
        console.error('Error loading filters:', error);
      }
    };
    loadFilters();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!location.trim() || !doctorType.trim()) {
      alert('Please enter both location and doctor type');
      return;
    }

    setIsLoading(true);
    try {
      const response = await doctorAPI.searchDoctors({
        location: location.trim(),
        doctorType: doctorType.trim(),
        page: 1,
        limit: 10
      });
      
      if (onSearch) {
        onSearch(response);
      }
    } catch (error) {
      console.error('Search error:', error);
      alert('Search failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePopularSearch = (specialty) => {
    setDoctorType(specialty);
    setShowSuggestions(false);
  };

  const filteredSuggestions = suggestions.filter(s => 
    s.value && s.value.toLowerCase().includes(doctorType.toLowerCase())
  ).slice(0, 5);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSearch} className="bg-white rounded-lg shadow-lg p-2 flex flex-col md:flex-row gap-2">
        <div className="flex items-center flex-1 border-r border-gray-200 px-4 py-3">
          <MapPin className="w-5 h-5 text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Bangalore"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 outline-none text-gray-700 placeholder-gray-400"
          />
        </div>

        <div className="flex items-center flex-1 px-4 py-3 relative">
          <Search className="w-5 h-5 text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search doctors, clinics, hospitals, etc."
            value={doctorType}
            onChange={(e) => {
              setDoctorType(e.target.value);
              setShowSuggestions(e.target.value.length > 0);
            }}
            onFocus={() => setShowSuggestions(doctorType.length > 0)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            className="flex-1 outline-none text-gray-700 placeholder-gray-400"
          />

          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white border rounded-lg shadow-lg z-50 mt-1">
              {filteredSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setDoctorType(suggestion.value);
                    setShowSuggestions(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex justify-between"
                >
                  <span>{suggestion.value}</span>
                  <span className="text-sm text-gray-500">({suggestion.count})</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-practo-blue hover:bg-practo-dark-blue text-white px-8 py-3 rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-white mb-3">Popular searches:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {popularSearches.map((search, index) => (
            <button
              key={index}
              onClick={() => handlePopularSearch(search)}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-full text-sm transition-all"
            >
              {search}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}