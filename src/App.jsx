import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import CardsPage from "./pages/CardsPage";
import "./App.css";
import heroIllustration from "./imgs/hero-illustration.svg";
import Footer from "./components/Footer";

function AppContent() {
  const location = useLocation();
  const isCardsPage = location.pathname === "/cards";

  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark ">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img
              src={heroIllustration}
              alt="Hero Illustration"
              width="40px"
              height="40px"
            />
          </Link>
          <button
            className="navbar-toggler "
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse " id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {!isCardsPage && (
                <Link to="/cards" className="but-get-card">
                  <span>Get your Card</span>
                  <i
                    className="fa-solid fa-arrow-right "
                    style={{ color: "blue" }}
                  ></i>
                </Link>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cards" element={<CardsPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
