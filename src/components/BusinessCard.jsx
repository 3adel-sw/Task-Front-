import React from "react";

const BusinessCard = ({ card, isVirtual = false, onClick }) => {
  const handleCardClick = () => {
    if (onClick) onClick(card);
  };

  const handlePayClick = (e) => {
    e.stopPropagation();
    alert(`Paying ${card.name}...Processing in progress!`);
  };

  return (
    <div
      className={`business-card ${isVirtual ? "virtual" : "physical"} ${
        onClick ? "clickable" : ""
      }`}
      onClick={onClick ? handleCardClick : undefined}
    >
      {isVirtual && (
        <div className="virtual-badge">
          <i className="fas fa-mobile-alt me-1"></i> Virtual
        </div>
      )}

      <div className="card-header">
        <div className="bank-name">{card.bank}</div>
        <div className="card-number">{card.cardNumber}</div>
      </div>

      <div className="card-body">
        <div className="card-holder">
          <h3 className="name">{card.name}</h3>
          <div className="type">{card.type}</div>
        </div>

        <div className="card-details">
          <div className="detail-row">
            {card.amounts.map((amount, index) => (
              <span key={index} className="amount">
                {amount}
              </span>
            ))}
          </div>
          <div className="detail-row">
            {card.codes.map((code, index) => (
              <span key={index} className="code">
                {code}
              </span>
            ))}
          </div>
          <div className="detail-row">
            <span className="status">{card.status}</span>
          </div>
        </div>

        <div className="card-footer">
          <div className="authorized">{card.authorizedBy}</div>
          <button className="action-btn" onClick={handlePayClick}>
            {card.action}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
