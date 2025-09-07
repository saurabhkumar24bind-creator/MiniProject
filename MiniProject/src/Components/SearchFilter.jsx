

import { React, useState, useEffect, useContext } from 'react'
import { Search, Filter, X } from 'lucide-react';
import PropertyCard from './PropertyCard';
import { PropertyContext } from '../utils/PropertyContext'


export default function SearchFilter({ onSearchStateChange }) {
  const { properties } = useContext(PropertyContext);

  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [priceMin, setPriceMin] = useState();
  const [priceMax, setPriceMax] = useState();
  const [filteredData, setFilteredData] = useState([]); // ✅ start with empty array
  const [hasActiveSearch, setHasActiveSearch] = useState(false);

  // Notify parent component about search state
  useEffect(() => {
    onSearchStateChange?.(hasActiveSearch);
  }, [hasActiveSearch, onSearchStateChange]);

  //  Filtering logic
  const handleSearch = () => {
    let results = properties.filter((property) => {
      const matchesQuery =
        property.title.toLowerCase().includes(query.toLowerCase()) ||
        property.location.toLowerCase().includes(query.toLowerCase()) ||
        property.description.toLowerCase().includes(query.toLowerCase());

      const matchesPrice =
        (!priceMin || property.price >= priceMin) &&
        (!priceMax || property.price <= priceMax);

      return matchesQuery && matchesPrice;
    });
    setFilteredData(results);
    setHasActiveSearch(true);
  };

  const clearFilters = () => {
    setQuery("");
    setPriceMin(undefined);
    setPriceMax(undefined);
    setFilteredData([]);
    setHasActiveSearch(false); // Mark that search is not active
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by location, title, or description..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                }}
                onKeyPress={handleKeyPress}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
          >
            <Filter className="h-5 w-5 mr-2" />
            Filters
          </button>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-medium"
          >
            Search
          </button>

          {/* Clear Button */}
          {(query || priceMin || priceMax || hasActiveSearch) && (
            <button
              onClick={clearFilters}
              className="flex items-center px-4 py-3 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <X className="h-5 w-5 mr-1" />
              Clear
            </button>
          )}
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Price (₹)
                </label>
                <input
                  type="number"
                  placeholder="e.g., 1000000"
                  value={priceMin || ""}
                  onChange={(e) =>
                    setPriceMin(e.target.value ? Number(e.target.value) : undefined)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Price (₹)
                </label>
                <input
                  type="number"
                  placeholder="e.g., 5000000"
                  value={priceMax || ""}
                  onChange={(e) =>
                    setPriceMax(e.target.value ? Number(e.target.value) : undefined)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 🏡 Show Filtered Properties - Only when search is active */}
      {hasActiveSearch && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.length > 0 ? (
            filteredData.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              No properties found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}