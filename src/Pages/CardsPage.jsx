import React, { useState, useEffect } from "react";
import CardList from "../components/CardList";
import { getBusinessCards } from "../services/api";

const CardsPage = () => {
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCards = async () => {
      setIsLoading(true);
      try {
        const data = await getBusinessCards();
        setCards(data.cards);
      } catch (error) {
        console.error("Error loading cards:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadCards();
  }, []);

  const handleCreateCard = () => {
    const name = prompt("Enter the cardholder's name:", "New Customer");
    if (name) {
      const newCard = {
        id: cards.length + 1,
        name: name,
        type: "New",
        amounts: ["0.00L", "0.00L"],
        codes: ["NEW", "00/00"],
        status: "PENDING",
        bank: "Spark",
        cardNumber: "**** *** " + Math.floor(1000 + Math.random() * 9000),
        authorizedBy: "System Admin",
        action: `Pay ${name}`,
      };
      setCards([...cards, newCard]);
      alert(`A new card has been created for ${name}`);
    }
  };

  if (isLoading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading cards...</p>
      </div>
    );
  }

  return (
    <div className="container py-5 text-center text-height ">
      <CardList
        className="text-center text-height"
        cards={cards}
        title="Create Actual and Virtual Business Cards "
        subtitle="📌 Design a page that works on all devices, set it up once and get great results forever"
      />

      <div className="cta-section text-center mt-5 p-5 bg-light rounded-3">
        <h2 className="mb-4">Get Your Own Card Now</h2>
        <p className="lead mb-4">
          Design a professional business card that fits your brand
        </p>

        <button
          className="btn btn-primary btn-lg px-5 py-3"
          onClick={handleCreateCard}
        >
          <i className="fas fa-plus-circle me-2"></i>
          Create New Card
        </button>

        <div className="mt-4">
          <a href="#" className="btn btn-outline-secondary">
            <i className="fas fa-book me-2"></i>
            Read the Documentation
          </a>
        </div>
      </div>
    </div>
  );
};

export default CardsPage;
