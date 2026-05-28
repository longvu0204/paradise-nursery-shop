import React, { useState } from "react";
import ProductList from "./components/ProductList";
import AboutUs from "./components/AboutUs";
import "./App.css";

function App() {
  const [view, setView] = useState("landing"); // Trạng thái chuyển đổi giữa 'landing' và 'store'

  if (view === "landing") {
    return (
      <div className="landing-page">
        <h1 style={{ fontSize: "3.5rem", marginBottom: "10px" }}>
          Paradise Nursery
        </h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          Where Every Leaf Tells a Story
        </p>
        <AboutUs />
        <button className="get-started-btn" onClick={() => setView("store")}>
          Get Started
        </button>
      </div>
    );
  }

  return (
    <div className="App">
      <ProductList navigateToLanding={() => setView("landing")} />
    </div>
  );
}

export default App;
