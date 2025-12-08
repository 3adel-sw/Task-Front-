import React, { useState } from "react";
import BusinessCard from "./BusinessCard";

const VirtualCard = ({ card }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFullNumber, setShowFullNumber] = useState(false);

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  const handleMouseEnter = () => {
    setShowFullNumber(true);
  };

  const handleMouseLeave = () => {
    setShowFullNumber(false);
  };

  const cardWithFullNumber = showFullNumber
    ? { ...card, cardNumber: "1234 5678 9012 7328" }
    : card;

  return (
    <div
      className="virtual-card-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`card-flipper ${isFlipped ? "flipped" : ""}`}>
        <div className="card-front">
          <BusinessCard
            card={cardWithFullNumber}
            isVirtual={true}
            onClick={handleCardClick}
          />
        </div>

        <div className="card-back">
          <div className="back-content">
            <div className="magnetic-strip"></div>
            <div className="signature-panel">
              <div className="signature-label">the signature</div>
              <div className="signature-line"></div>
            </div>
            <div className="cvv-code">
              <span className="cvv-label">CVV</span>
              <span className="cvv-number">***</span>
            </div>
            <div className="contact-info">
              <p>For inquiries:+201014919047</p>
              <p>www.businesscards.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card-instructions">
        <small className="text-muted">
          <i className="fas fa-mouse-pointer me-1"></i>
          Click to flip • Hover to reveal number
        </small>
      </div>
    </div>
  );
};

export default VirtualCard;
