
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        height: "180vh",
        width: "100%",
        backgroundImage: "url('/pp.png')", // ✅ FIXED PATH
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        fontFamily: "Arial",
      }}
    >
      {/* 🔴 LOGIN / SIGNUP BUTTONS (TOP RIGHT) */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          display: "flex",
          gap: "10px",
          zIndex: 2,
        }}
      >
        {/* LOGIN BUTTON */}
        <Link to="/login">
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "red",
              color: "black",
              fontWeight: "bold",
            }}
          >
           User Login
          </button>
        </Link>

         <Link to="/admin-login">
          <button
            style={{
              padding: "10px 20px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "red",
              color: "black",
              fontWeight: "bold",
            }}
          >
           Admin Login
          </button>
        </Link>

       
      </div>

     

      {/* 🍕 MAIN TEXT */}
      <div
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          zIndex: 1,
        }}
      >
        <h1 style={{ fontSize: "55px", fontWeight: "bold" }}>
           Welcome to Pizza Palace
        </h1>

        <p style={{ fontSize: "20px", marginTop: "10px" }}>
          Fresh & Hot Pizza Delivered to Your Doorstep
        </p>
      </div>
    </div>
  );
}
