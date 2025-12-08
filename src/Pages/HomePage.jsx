import React from "react";
import { Link } from "react-router-dom";
import heroImage from "../imgs/hero-image.png";
import circle from "../imgs/circle.svg";

const HomePage = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-between align-items-center">
        <div className="content-section-left col-md-6">
          <div className="content px-4"></div>
          <h1 className="mb-4 text-light">
            Create Physical and Virtual Cards for Your Business
          </h1>
          <p className="mb-4 text-light">
            <img src={circle} className="img-circle" alt="circle" />
            Our landing page template works on all devices, so you only have to
            set it up once, and get beautiful results forever.
          </p>
          <div className=" d-flex gap-3">
            <Link to="/cards" className="but-get-card">
              <span>Get your Card</span>
              <i
                className="fa-solid fa-arrow-right "
                style={{ color: "blue" }}
              ></i>
            </Link>
            <a href="/cards" className="but-documentation">
              Read documentation
            </a>
          </div>
        </div>
        <div className="content-section-right col-md-6 mb-5">
          <img
            src={heroImage}
            className="img-fluid position-absolute hero-image right-0 top-0 z-1"
            alt="Hero Illustration"
            style={{
              filter: "drop-shadow(0 10px 20px rgba(255, 255, 255, 1.3))",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
