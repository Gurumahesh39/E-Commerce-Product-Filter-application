import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section
      className="text-light text-center d-flex align-items-center"
      style={{
        minHeight: "90vh",
        background: "linear-gradient(135deg, #141E30, #243B55)",
      }}
    >
      <div className="container">
        <h1 className="display-3 fw-bold">
          Welcome to <span className="text-warning">ShopEasy</span> 🛍
        </h1>
        <p className="lead mt-3 mb-4">
          Discover premium products at the best prices.
        </p>

        <Link to="/products" className="btn btn-warning btn-lg">
          Shop Now
        </Link>
      </div>
    </section>
  );
}

export default Home;