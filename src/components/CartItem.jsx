import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateQuantity, removeItem } from "../store/CartSlice";

const CartItem = ({ onContinueShopping }) => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cartItems.reduce(
      (total, item) => total + item.cost * item.quantity,
      0,
    );
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity === 1) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  return (
    <div style={{ padding: "30px", maxWidth: "850px", margin: "0 auto" }}>
      <h2
        style={{ textAlign: "center", marginBottom: "30px", color: "#2e7d32" }}
      >
        Your Shopping Cart
      </h2>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p style={{ fontSize: "18px", color: "#666" }}>
            Your cart is currently empty.
          </p>
          <button
            onClick={onContinueShopping}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Shop Plants Now
          </button>
        </div>
      ) : (
        <div>
          <h3
            style={{
              textAlign: "right",
              color: "#4CAF50",
              fontSize: "22px",
              marginBottom: "20px",
            }}
          >
            Total Amount: ${calculateTotalAmount()}
          </h3>
          <div>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #e0e0e0",
                  padding: "20px 0",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "90px",
                    height: "90px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
                <div style={{ flex: 1, marginLeft: "25px" }}>
                  <h4 style={{ margin: "0 0 5px 0", fontSize: "18px" }}>
                    {item.name}
                  </h4>
                  <p style={{ margin: "0", color: "#666" }}>
                    Unit Price: ${item.cost}
                  </p>
                  <p
                    style={{
                      margin: "5px 0 0 0",
                      fontWeight: "bold",
                      color: "#2e7d32",
                    }}
                  >
                    Subtotal: ${item.cost * item.quantity}
                  </p>
                </div>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <button
                    onClick={() => handleDecrement(item)}
                    style={{
                      padding: "5px 12px",
                      fontSize: "16px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    -
                  </button>
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: "bold",
                      minWidth: "20px",
                      textAlign: "center",
                    }}
                  >
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleIncrement(item)}
                    style={{
                      padding: "5px 12px",
                      fontSize: "16px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    +
                  </button>
                  <button
                    onClick={() => dispatch(removeItem(item.id))}
                    style={{
                      padding: "7px 14px",
                      backgroundColor: "#ef4444",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      marginLeft: "20px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "40px",
            }}
          >
            <button
              onClick={onContinueShopping}
              style={{
                padding: "12px 25px",
                background: "#2196F3",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "16px",
              }}
            >
              Continue Shopping
            </button>
            <button
              onClick={() => alert("Checkout functionality is Coming Soon!")}
              style={{
                padding: "12px 25px",
                background: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "16px",
              }}
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItem;
