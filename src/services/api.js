import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export const searchProducts = async (query) => {
  if (!query.trim()) return { products: [] };

  try {
    const response = await axios.get(`${BASE_URL}/products/search`, {
      params: {
        q: query,
        select: "id,title",
        limit: 20,
      },
    });
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
// Mock function to simulate fetching business cards
export const getBusinessCards = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        cards: [
          {
            id: 1,
            name: "Lisa Perell",
            type: "Indiv",
            amounts: ["7.24L", "0.04L"],
            codes: ["COM", "UB/70"],
            status: "EVAN",
            bank: "Spark",
            cardNumber: "**** *** 7328",
            authorizedBy: "Mark McNamara",
            action: "Pay Lisa",
          },
          {
            id: 2,
            name: "John Smith",
            type: "Business",
            amounts: ["12.50L", "1.20L"],
            codes: ["CORP", "AC/45"],
            status: "ACTIVE",
            bank: "Spark",
            cardNumber: "**** *** 8912",
            authorizedBy: "Sarah Johnson",
            action: "Pay John",
          },
          {
            id: 3,
            name: "Emma Wilson",
            type: "Premium",
            amounts: ["25.00L", "2.50L"],
            codes: ["VIP", "GD/90"],
            status: "GOLD",
            bank: "Spark",
            cardNumber: "**** *** 4567",
            authorizedBy: "Michael Brown",
            action: "Pay Emma",
          },
        ],
      });
    }, 300);
  });
};
