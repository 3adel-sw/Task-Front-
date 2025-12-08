import React, { useState, useEffect, useRef, useCallback } from "react";
import { searchProducts } from "../services/api";
import { useDebounce } from "../hooks/useDebounce";
import { useClickOutside } from "../hooks/useClickOutside";
import SuggestionList from "./SuggestionList";

const AutoCompleteInput = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const debouncedQuery = useDebounce(query, 400);
  const wrapperRef = useRef(null);

  useClickOutside(wrapperRef, () => {
    setShowSuggestions(false);
  });

  // Search when changing query
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!debouncedQuery) {
        setSuggestions([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const data = await searchProducts(debouncedQuery);
        setSuggestions(data.products || []);
        setShowSuggestions(true);
        setSelectedIndex(-1);
      } catch (err) {
        setError("Failed to fetch data from server");
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestions();
  }, [debouncedQuery]);

  // Handling the keyboard
  const handleKeyDown = useCallback(
    (e) => {
      if (!showSuggestions) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < suggestions.length - 1 ? prev + 1 : prev
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
          break;
        case "Enter":
          if (selectedIndex >= 0 && suggestions[selectedIndex]) {
            handleSelect(suggestions[selectedIndex]);
          }
          break;
        case "Escape":
          setShowSuggestions(false);
          break;
        default:
          break;
      }
    },
    [showSuggestions, suggestions, selectedIndex]
  );

  const handleSelect = (product) => {
    setQuery(product.title);
    setShowSuggestions(false);
    alert(`  Product Selected: ${product.title}`);
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    setShowSuggestions(true);
  };

  return (
    <div className="card shadow-lg border-0" ref={wrapperRef}>
      <div className="card-header bg-primary text-white">
        <h3 className="mb-0">
          <i className="fas fa-search me-2"></i>
          Automatic product search
        </h3>
      </div>

      <div className="card-body">
        <div className="mb-4">
          <label htmlFor="searchInput" className="form-label fw-bold">
            Search for a product:
          </label>
          <div className="position-relative">
            <div className="input-group">
              <span className="input-group-text bg-light">
                <i className="fas fa-shopping-cart"></i>
              </span>
              <input
                id="searchInput"
                type="text"
                className="form-control form-control-lg"
                placeholder="Write to search (e.g., phone, laptop, watch...)"
                value={query}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                aria-label="Search products"
                autoComplete="off"
              />
              {query && (
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSuggestions([]);
                    setShowSuggestions(false);
                  }}
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>

            <SuggestionList
              suggestions={suggestions}
              query={query}
              selectedIndex={selectedIndex}
              isLoading={isLoading}
              error={error}
              onSelect={handleSelect}
              isVisible={showSuggestions && query.length > 0}
            />
          </div>

          {query && !isLoading && (
            <div className="form-text mt-2">
              {suggestions.length > 0
                ? `It was found ${suggestions.length} products`
                : "   Write to search for products"}
            </div>
          )}
        </div>

        <div className="alert alert-info">
          <h6 className="alert-heading">
            <i className="fas fa-info-circle me-2"></i>
            Instructions for use:
          </h6>
          <ul className="mb-0">
            <li>
              Use the arrows <kbd>↑</kbd> <kbd>↓</kbd> to navigate through the
              results
            </li>
            <li>
              Press <kbd>Enter</kbd> to select the result
            </li>
            <li>
              Press <kbd>Escape</kbd> to close the list
            </li>
            <li>Clicking outside the field automatically closes the list</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AutoCompleteInput;
