import React, { useState, useEffect, useRef } from "react";
import { City } from "../types";
import WeatherIcon from "./WeatherIcon";

interface SearchBarProps {
  onSelectCity: (city: City) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSelectCity, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<City[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debouncing geocoding search
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    const delayDebounceFn = setTimeout(async () => {
      try {
        const response = await fetch(`/api/geocoding?q=${encodeURIComponent(query)}`);
        if (response.ok) {
          const data = await response.json();
          setResults(data.results || []);
        } else {
          setResults([]);
        }
      } catch (err) {
        console.error("Geocoding fetch failed:", err);
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 450);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  // Click outside listener to dismiss the search suggestions dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city: City) => {
    onSelectCity(city);
    setQuery("");
    setShowDropdown(false);
    setResults([]);
    setFocusedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown || results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (focusedIndex >= 0 && focusedIndex < results.length) {
        handleSelect(results[focusedIndex]);
      }
    } else if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  return (
    <div className="relative w-full max-w-xl mx-auto z-50" ref={dropdownRef} id="city-search-container">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
            setFocusedIndex(-1);
          }}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search for cities worldwide..."
          className="w-full pl-12 pr-12 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-base font-sans"
          id="city-search-input"
        />
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          {isSearching ? (
            <WeatherIcon name="Loader2" className="h-5 w-5 animate-spin text-blue-500" />
          ) : (
            <WeatherIcon name="Search" className="h-5 w-5" />
          )}
        </div>
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 focus:outline-none rounded-full"
            title="Clear search"
          >
            <span className="text-xs font-bold font-sans">✕</span>
          </button>
        )}
      </div>

      {showDropdown && results.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden animate-in fade-in duration-100 max-h-72 overflow-y-auto">
          <ul>
            {results.map((city, idx) => (
              <li key={city.id || idx}>
                <button
                  onClick={() => handleSelect(city)}
                  onMouseEnter={() => setFocusedIndex(idx)}
                  className={`w-full text-left px-5 py-3.5 flex items-center justify-between border-b border-slate-50 last:border-b-0 transition-colors ${
                    idx === focusedIndex ? "bg-slate-50 text-blue-600" : "bg-white text-slate-700"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <WeatherIcon name="MapPin" className={`h-4.5 w-4.5 ${idx === focusedIndex ? "text-blue-500" : "text-slate-400"}`} />
                    <div>
                      <span className="font-semibold text-slate-800">{city.name}</span>
                      {city.admin1 && <span className="text-xs text-slate-400 ml-2">{city.admin1}</span>}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 rounded text-slate-500 uppercase tracking-wider">
                      {city.country_code || "INT"}
                    </span>
                    <span className="text-xs text-slate-400 hidden sm:inline">{city.country}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showDropdown && query.trim().length >= 2 && results.length === 0 && !isSearching && (
        <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-100 shadow-xl p-5 text-center text-slate-500 animate-in fade-in">
          <WeatherIcon name="AlertCircle" className="h-6 w-6 text-slate-400 mx-auto mb-2" />
          <p className="font-sans font-medium text-sm">No cities found matching "{query}"</p>
          <p className="text-xs text-slate-400 mt-1">Please double-check the spelling or try another city name.</p>
        </div>
      )}
    </div>
  );
}
