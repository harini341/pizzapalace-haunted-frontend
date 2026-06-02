
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
export default function Cart() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => {
    return sum + item.price; // ✅ no replace needed
  }, 0);

  return (
    <div style={page}>
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty 🍕</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} style={card}>
            <img src={item.img} style={{ width: "80px" }} />

            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <p>⭐ {item.rating}</p>

              <button onClick={() => removeFromCart(index)} style={btn}>
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      <h2>Total: ₹{total}</h2>
      <Link to="/checkout">
  <button style={{
    marginTop: "20px",
    padding: "10px 20px",
    background: "green",
    color: "white",
    border: "none",
    cursor: "pointer"
  }}>
    Proceed to Checkout
  </button>
</Link>
    </div>
  );
}

/* styles */
const page = {
  background: "#3e0d0d",
  color: "white",
  minHeight: "100vh",
  padding: "20px",
};

const card = {
  display: "flex",
  gap: "15px",
  margin: "10px 0",
  background: "#222",
  padding: "10px",
  borderRadius: "10px",
};

const btn = {
  background: "red",
  color: "black",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer",
};