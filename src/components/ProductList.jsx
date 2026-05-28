import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/CartSlice";
import CartItem from "./CartItem";

const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        image:
          "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=200",
        description: "Produces oxygen at night.",
        cost: 15,
      },
      {
        id: 2,
        name: "Spider Plant",
        image:
          "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=200",
        description: "Filters formaldehyde.",
        cost: 12,
      },
      {
        id: 3,
        name: "Peace Lily",
        image:
          "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=200",
        description: "Beautiful white blooms.",
        cost: 18,
      },
      {
        id: 4,
        name: "Boston Fern",
        image:
          "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?q=80&w=200",
        description: "Thrives in high humidity.",
        cost: 14,
      },
      {
        id: 5,
        name: "Aloe Vera",
        image:
          "https://images.unsplash.com/photo-1596547610111-e6bf764f6916?q=80&w=200",
        description: "Healing and air cleaning.",
        cost: 10,
      },
      {
        id: 6,
        name: "English Ivy",
        image:
          "https://images.unsplash.com/photo-1587334206496-ec9f441604a0?q=80&w=200",
        description: "Great for hanging baskets.",
        cost: 16,
      },
    ],
  },
  {
    category: "Low Maintenance",
    plants: [
      {
        id: 7,
        name: "ZZ Plant",
        image:
          "https://images.unsplash.com/photo-1632207691143-643c2a9a9361?q=80&w=200",
        description: "Tolerates low light.",
        cost: 20,
      },
      {
        id: 8,
        name: "Pothos",
        image:
          "https://images.unsplash.com/photo-1597055181300-e3633a207518?q=80&w=200",
        description: "Hard to kill vine.",
        cost: 11,
      },
      {
        id: 9,
        name: "Cast Iron Plant",
        image:
          "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=200",
        description: "Extremely resilient.",
        cost: 22,
      },
      {
        id: 10,
        name: "Jade Plant",
        image:
          "https://images.unsplash.com/photo-1598880940375-4a4eb1ece1a5?q=80&w=200",
        description: "Symbol of good luck.",
        cost: 13,
      },
      {
        id: 11,
        name: "Succulent Mix",
        image:
          "https://images.unsplash.com/photo-1520302832353-0648db0aa8e1?q=80&w=200",
        description: "Needs minimal water.",
        cost: 8,
      },
      {
        id: 12,
        name: "Chinese Evergreen",
        image:
          "https://images.unsplash.com/photo-1616690710400-a16d146927c5?q=80&w=200",
        description: "Thrives in poor light.",
        cost: 19,
      },
    ],
  },
  {
    category: "Aromatic Plants",
    plants: [
      {
        id: 13,
        name: "Lavender",
        image:
          "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=200",
        description: "Calming scent.",
        cost: 15,
      },
      {
        id: 14,
        name: "Mint",
        image:
          "https://images.unsplash.com/photo-1536882240095-0379873feb4e?q=80&w=200",
        description: "Fresh fragrance.",
        cost: 7,
      },
      {
        id: 15,
        name: "Rosemary",
        image:
          "https://images.unsplash.com/photo-1515549832467-8c23423052b3?q=80&w=200",
        description: "Great for cooking.",
        cost: 12,
      },
      {
        id: 16,
        name: "Basil",
        image:
          "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?q=80&w=200",
        description: "Sweet and aromatic.",
        cost: 6,
      },
      {
        id: 17,
        name: "Jasmine",
        image:
          "https://images.unsplash.com/photo-1508717272800-9fff97c1130b?q=80&w=200",
        description: "Exotic floral scent.",
        cost: 25,
      },
      {
        id: 18,
        name: "Thyme",
        image:
          "https://images.unsplash.com/photo-1563223552-30d01fda3eae?q=80&w=200",
        description: "Subtle earthy aroma.",
        cost: 9,
      },
    ],
  },
];

const ProductList = ({ navigateToLanding }) => {
  const [showCart, setShowCart] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalItemsCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      {/* Navbar xuất hiện xuyên suốt */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "15px 30px",
          background: "#4CAF50",
          color: "white",
          alignItems: "center",
        }}
      >
        <h2
          style={{ cursor: "pointer", margin: 0 }}
          onClick={navigateToLanding}
        >
          Paradise Nursery
        </h2>
        <div
          style={{
            display: "flex",
            gap: "25px",
            alignItems: "center",
            fontSize: "18px",
          }}
        >
          <span style={{ cursor: "pointer" }} onClick={navigateToLanding}>
            Home
          </span>
          <span
            style={{
              cursor: "pointer",
              fontWeight: !showCart ? "bold" : "normal",
            }}
            onClick={() => setShowCart(false)}
          >
            Plants
          </span>
          <div
            style={{ cursor: "pointer", position: "relative" }}
            onClick={() => setShowCart(true)}
          >
            🛒 Giỏ hàng{" "}
            <span
              style={{
                background: "#ef4444",
                color: "white",
                borderRadius: "50%",
                padding: "2px 8px",
                fontSize: "14px",
                marginLeft: "5px",
              }}
            >
              {totalItemsCount}
            </span>
          </div>
        </div>
      </nav>

      {!showCart ? (
        <div style={{ padding: "30px" }}>
          {plantsArray.map((categoryGroup, index) => (
            <div key={index} style={{ marginBottom: "50px" }}>
              <h2
                style={{
                  borderBottom: "3px solid #4CAF50",
                  paddingBottom: "8px",
                  color: "#2e7d32",
                }}
              >
                {categoryGroup.category}
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                  gap: "25px",
                  marginTop: "20px",
                }}
              >
                {categoryGroup.plants.map((plant) => {
                  const isInCart = cartItems.some(
                    (item) => item.id === plant.id,
                  );
                  return (
                    <div
                      key={plant.id}
                      style={{
                        border: "1px solid #e0e0e0",
                        padding: "20px",
                        borderRadius: "10px",
                        textAlign: "center",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                      }}
                    >
                      <img
                        src={plant.image}
                        alt={plant.name}
                        style={{
                          width: "100%",
                          height: "180px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                      <h3 style={{ margin: "15px 0 5px 0" }}>{plant.name}</h3>
                      <p
                        style={{
                          color: "#757575",
                          fontSize: "14px",
                          height: "40px",
                          overflow: "hidden",
                        }}
                      >
                        {plant.description}
                      </p>
                      <p
                        style={{
                          fontWeight: "bold",
                          fontSize: "18px",
                          color: "#2e7d32",
                          margin: "10px 0",
                        }}
                      >
                        ${plant.cost}
                      </p>
                      <button
                        disabled={isInCart}
                        onClick={() => handleAddToCart(plant)}
                        style={{
                          padding: "10px 20px",
                          backgroundColor: isInCart ? "#9e9e9e" : "#4CAF50",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: isInCart ? "default" : "pointer",
                          width: "100%",
                          fontWeight: "bold",
                        }}
                      >
                        {isInCart ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
};

export default ProductList;
