import { useState, useEffect } from "react";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(" https://pp-backend-y1u7.onrender.com/api/orders/myorders", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={page}>
      <h1 style={heading}>📦 My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={card}>
            <p>
              <strong>Order ID:</strong> {order._id}
            </p>

            <p>
              <strong>Items:</strong>{" "}
              {order.items?.map((item) => item.name).join(", ")}
            </p>

            <p>
              <strong>Total:</strong> ₹{order.totalAmount}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                style={{
                  color:
                    order.status === "Approved"
                      ? "limegreen"
                      : order.status === "Rejected"
                      ? "red"
                      : "orange",
                  fontWeight: "bold",
                }}
              >
                {order.status}
              </span>
            </p>
          </div>
        ))
      )}
    </div>
  );
}

const page = {
  minHeight: "100vh",
  background: "#3e0d0d",
  color: "white",
  
};

const heading = {
  textAlign: "center",
  marginBottom: "20px",
};

const card = {
  background: "#222",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "15px",
};