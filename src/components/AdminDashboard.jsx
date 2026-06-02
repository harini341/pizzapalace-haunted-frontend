
import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);

  // Fetch orders from backend
  const fetchOrders = () => {
    fetch(" https://pp-backend-y1u7.onrender.com/api/orders", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error("Error fetching orders:", err));
  };

  // Load orders when page opens
  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const updateStatus = async (id, status) => {
    try {
      await fetch(
        ` https://pp-backend-y1u7.onrender.com/api/orders/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      fetchOrders(); // refresh orders
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={page}>
      <h1 style={heading}>👨‍💼 Admin Dashboard</h1>

      {orders.length === 0 ? (
        <p>No Orders Available</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={card}>
            <h3>Order ID: {order._id}</h3>

            <p>
              <strong>Items:</strong>{" "}
              {order.items.map((item) => item.name).join(", ")}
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
                      ? "lime"
                      : order.status === "Rejected"
                      ? "red"
                      : "orange",
                  fontWeight: "bold",
                }}
              >
                {order.status}
              </span>
            </p>

            <div style={btnContainer}>
              <button
                style={approveBtn}
                onClick={() =>
                  updateStatus(order._id, "Approved")
                }
              >
                ✅ Approve
              </button>

              <button
                style={rejectBtn}
                onClick={() =>
                  updateStatus(order._id, "Rejected")
                }
              >
                ❌ Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

/* STYLES */

const page = {
  minHeight: "100vh",
  background: "#3e0d0d",
  color: "white",
  padding: "20px",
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

const btnContainer = {
  display: "flex",
  gap: "10px",
  marginTop: "10px",
};

const approveBtn = {
  background: "green",
  color: "white",
  border: "none",
  padding: "10px 15px",
  cursor: "pointer",
  borderRadius: "5px",
};

const rejectBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "10px 15px",
  cursor: "pointer",
  borderRadius: "5px",
};