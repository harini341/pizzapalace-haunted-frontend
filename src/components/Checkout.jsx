import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, placeOrder } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => {
    return sum + (item.price || 0);
  }, 0);

  const handleOrder = async () => {
    try {
      // Create Razorpay Order
      const response = await fetch(
        " https://pp-backend-y1u7.onrender.com/api/payment/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: total,
          }),
        }
      );

      const data = await response.json();

      const options = {
        key: "rzp_test_SwY4dCktzc8eur",
        amount: data.amount,
        currency: data.currency,
        order_id: data.id,
        name: "Pizza Palace",
        description: "Pizza Order Payment",

        handler: async function (paymentResponse) {
          try {
            const orderData = {
              items: cart,
              totalAmount: total,
              status: "Pending",
              paymentId:
                paymentResponse.razorpay_payment_id,
            };

            const saveOrder = await fetch(
              " https://pp-backend-y1u7.onrender.com/api/orders",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
              }
            );

            if (saveOrder.ok) {
              placeOrder();

              alert(
                "🎉 Payment Successful & Order Placed!"
              );

              navigate("/myorders");
            }
          } catch (error) {
            console.error(error);
          }
        },

        prefill: {
          name: "Customer",
          email: "customer@example.com",
          contact: "9999999999",
        },

        theme: {
          color: "#e63946",
        },
      };

      const razorpay = new window.Razorpay(
        options
      );

      razorpay.open();
    } catch (error) {
      console.error(error);
      alert("Payment Failed");
    }
  };

  return (
    <div style={page}>
      <h1>🧾 Checkout Page</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty 🍕</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={card}>
              <img
                src={item.img}
                alt={item.name}
                style={img}
              />

              <div>
                <h3>{item.name}</h3>
                <p>⭐ {item.rating}</p>
                <p>₹{item.price}</p>
              </div>
            </div>
          ))}

          <h2 style={{ marginTop: "20px" }}>
            Total: ₹{total}
          </h2>

          <button
            onClick={handleOrder}
            style={btn}
          >
            Pay & Place Order 💳
          </button>
        </>
      )}
    </div>
  );
}

/* STYLES */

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
  alignItems: "center",
};

const img = {
  width: "80px",
  height: "80px",
  objectFit: "cover",
  borderRadius: "10px",
};

const btn = {
  marginTop: "20px",
  padding: "12px 25px",
  background: "green",
  color: "white",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
  borderRadius: "8px",
};