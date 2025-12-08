import React from "react";
import BusinessCard from "./BusinessCard";
import VirtualCard from "./VirtualCard";

const CardList = ({ cards, title, subtitle }) => {
  return (
    <div className="card-list-container">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold mb-3">
          <i className="fas fa-credit-card me-2"></i>
          {title}
        </h2>
        <p className="lead text-muted mb-4">{subtitle}</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-header bg-dark text-white">
              <h4 className="mb-0">
                <i className="fas fa-id-card me-2"></i>
                Actual cards
              </h4>
            </div>
            <div className="card-body">
              <div className="physical-cards-grid">
                {cards.map((card) => (
                  <BusinessCard
                    key={`physical-${card.id}`}
                    card={card}
                    isVirtual={false}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-header bg-info text-white">
              <h4 className="mb-0">
                <i className="fas fa-mobile-alt me-2"></i>
                Virtual cards
              </h4>
            </div>
            <div className="card-body">
              <div className="virtual-cards-grid">
                {cards.map((card) => (
                  <VirtualCard key={`virtual-${card.id}`} card={card} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardList;
