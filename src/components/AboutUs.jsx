import React from "react";

const AboutUs = () => {
  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center",
        maxWidth: "800px",
        margin: "0 auto",
        color: "#fff",
        backgroundColor: "rgba(0,0,0,0.6)",
        borderRadius: "10px",
      }}
    >
      <h2>About Paradise Nursery</h2>
      <p style={{ fontStyle: "italic", color: "#a3e635" }}>
        "Bringing nature closer to your living space."
      </p>
      <p>
        Welcome to Paradise Nursery, where green dreams come true. We are
        dedicated to providing a wide variety of high-quality, carefully
        nurtured houseplants. Whether you are looking for air-purifying plants,
        low-maintenance succulents, or aromatic herbs, we have something perfect
        to turn your home into a vibrant indoor jungle.
      </p>
    </div>
  );
};

export default AboutUs;
