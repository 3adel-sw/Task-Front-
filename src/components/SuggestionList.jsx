import React from "react";
import HighlightedText from "./HighlightedText";

const SuggestionList = ({
  suggestions,
  query,
  selectedIndex,
  isLoading,
  error,
  onSelect,
  isVisible,
}) => {
  if (!isVisible) return null;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="dropdown-item text-muted">
          <div className="spinner-border spinner-border-sm me-2" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          Search in progress...
        </div>
      );
    }

    if (error) {
      return (
        <div className="dropdown-item text-danger">
          <i className="fas fa-exclamation-triangle me-2"></i>
          An error occurred during the search
        </div>
      );
    }

    if (suggestions.length === 0 && query) {
      return (
        <div className="dropdown-item text-muted">
          No results found for "{query}"
        </div>
      );
    }

    return suggestions.map((product, index) => (
      <button
        key={product.id}
        className={`dropdown-item ${index === selectedIndex ? "active" : ""}`}
        onClick={() => onSelect(product)}
        type="button"
      >
        <HighlightedText text={product.title} highlight={query} />
      </button>
    ));
  };

  return (
    <div
      className="dropdown-menu show w-100 position-absolute"
      style={{
        zIndex: 1000,
        maxHeight: "300px",
        overflowY: "auto",
      }}
    >
      {renderContent()}
    </div>
  );
};

export default SuggestionList;
