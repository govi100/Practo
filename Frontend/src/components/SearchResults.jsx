import { useState, useEffect } from 'react';
import { Star, MapPin, Phone, Clock, Filter, ChevronDown } from 'lucide-react';
import { doctorAPI } from '../utils/api';

export default function SearchResults({ searchData, onBack }) {
  const [filters, setFilters] = useState(null);
  const [activeFilters, setActiveFilters] = useState({
    gender: 'all',
    experience: '',
    sortBy: 'relevance',
    minFee: '',
    maxFee: '',
    rating: '',
    availability: 'all'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(searchData);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const response = await doctorAPI.getFilters({
          location: searchData?.searchQuery?.location,
          doctorType: searchData?.searchQuery?.doctorType
        });
        if (response.success) {
          setFilters(response.data);
        }
      } catch (error) {
        console.error('Error loading filters:', error);
      }
    };
    loadFilters();
  }, [searchData]);

  const applyFilters = async () => {
    if (!searchData?.searchQuery) return;

    setIsLoading(true);
    try {
      const params = {
        location: searchData.searchQuery.location,
        doctorType: searchData.searchQuery.doctorType,
        ...Object.fromEntries(
          Object.entries(activeFilters).filter(([key, value]) => 
            value && value !== 'all' && value !== ''
          )
        )
      };

      const response = await doctorAPI.searchDoctors(params);
      if (response.success) {
        setResults(response);
      }
    } catch (error) {
      console.error('Filter error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    applyFilters();
  }, [activeFilters]);

  if (!searchData) return null;

  const { doctors = [], pagination = {} } = results?.data || {};

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <button
                onClick={onBack}
                className="text-practo-blue hover:text-practo-dark-blue mb-2"
              >
                ← Back to Search
              </button>
              <h1 className="text-2xl font-bold text-gray-800">
                {pagination.totalCount || 0} Doctors found in {searchData.searchQuery?.location}
              </h1>
              <p className="text-gray-600">
                Book appointments with minimum wait-time & verified doctor details
              </p>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden bg-practo-blue text-white px-4 py-2 rounded-lg flex items-center"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          <div className={`w-80 bg-white rounded-lg shadow-sm p-6 h-fit ${showFilters ? 'block' : 'hidden md:block'}`}>
            <h3 className="font-bold text-lg mb-4">Filters</h3>

            {filters?.genderOptions && (
              <div className="mb-6">
                <h4 className="font-medium mb-3">Gender</h4>
                {filters.genderOptions.map((option) => (
                  <label key={option.value} className="flex items-center mb-2">
                    <input
                      type="radio"
                      name="gender"
                      value={option.value}
                      checked={activeFilters.gender === option.value}
                      onChange={(e) => setActiveFilters(prev => ({...prev, gender: e.target.value}))}
                      className="mr-2"
                    />
                    <span className="flex-1">{option.label}</span>
                    <span className="text-sm text-gray-500">({option.count})</span>
                  </label>
                ))}
              </div>
            )}

            {filters?.experienceRanges && (
              <div className="mb-6">
                <h4 className="font-medium mb-3">Experience</h4>
                <select
                  value={activeFilters.experience}
                  onChange={(e) => setActiveFilters(prev => ({...prev, experience: e.target.value}))}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  <option value="">All Experience</option>
                  {filters.experienceRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label} ({range.count})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {filters?.feeRange && (
              <div className="mb-6">
                <h4 className="font-medium mb-3">Consultation Fee</h4>
                <div className="flex gap-2 mb-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={activeFilters.minFee}
                    onChange={(e) => setActiveFilters(prev => ({...prev, minFee: e.target.value}))}
                    className="flex-1 border rounded px-3 py-2"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={activeFilters.maxFee}
                    onChange={(e) => setActiveFilters(prev => ({...prev, maxFee: e.target.value}))}
                    className="flex-1 border rounded px-3 py-2"
                  />
                </div>
                <div className="text-sm text-gray-500">
                  Range: ₹{filters.feeRange.min} - ₹{filters.feeRange.max}
                </div>
              </div>
            )}

            {filters?.sortOptions && (
              <div className="mb-6">
                <h4 className="font-medium mb-3">Sort By</h4>
                <select
                  value={activeFilters.sortBy}
                  onChange={(e) => setActiveFilters(prev => ({...prev, sortBy: e.target.value}))}
                  className="w-full border rounded-lg px-3 py-2"
                >
                  {filters.sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mb-6">
              <h4 className="font-medium mb-3">Availability</h4>
              <label className="flex items-center mb-2">
                <input
                  type="radio"
                  name="availability"
                  value="all"
                  checked={activeFilters.availability === 'all'}
                  onChange={(e) => setActiveFilters(prev => ({...prev, availability: e.target.value}))}
                  className="mr-2"
                />
                All Doctors
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="availability"
                  value="today"
                  checked={activeFilters.availability === 'today'}
                  onChange={(e) => setActiveFilters(prev => ({...prev, availability: e.target.value}))}
                  className="mr-2"
                />
                Available Today
              </label>
            </div>
          </div>

          <div className="flex-1">
            {isLoading ? (
              <div className="text-center py-8">Loading...</div>
            ) : doctors.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600">No doctors found. Try adjusting your filters.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {doctors.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
            )}

            {pagination.totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex space-x-2">
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`px-3 py-2 rounded ${
                        page === pagination.currentPage
                          ? 'bg-practo-blue text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DoctorCard({ doctor }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex gap-4">
        <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
          {doctor.type === 'clinic' ? (
            <div className="text-2xl font-bold text-gray-600">
              {doctor.name.charAt(0)}
            </div>
          ) : (
            <div className="text-2xl font-bold text-gray-600">
              {doctor.name.split(' ')[1]?.charAt(0) || 'D'}
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-lg font-semibold text-practo-blue">
                {doctor.name}
              </h3>
              <p className="text-gray-600">{doctor.specialization}</p>
              <p className="text-sm text-gray-500">{doctor.experience}</p>
            </div>
            
            {doctor.available && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                Available Today
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {doctor.location}
            </div>
            {doctor.rating > 0 && (
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                {doctor.rating}% ({doctor.patientStories} stories)
              </div>
            )}
          </div>

          {doctor.clinics && (
            <p className="text-sm text-gray-600 mb-3">
              Practices at: {JSON.parse(doctor.clinics).join(', ')}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-gray-800">₹{doctor.consultationFee}</span>
              <span className="text-gray-600"> Consultation fee at clinic</span>
            </div>
            
            <div className="space-x-2">
              <button className="bg-white border border-practo-blue text-practo-blue px-4 py-2 rounded hover:bg-practo-light-blue">
                Contact Clinic
              </button>
              <button className="bg-practo-blue text-white px-4 py-2 rounded hover:bg-practo-dark-blue">
                Book Clinic Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}