import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Products from "./Products";
import Cart from "./Cart";

function App() {
  return (
    <Router>
      <div
        style={{
          fontFamily: "Poppins, sans-serif",
          minHeight: "100vh",
          background: "linear-gradient(180deg, #e8f5e9 0%, #f1f8e9 100%)",
          color: "#2e7d32",
        }}
      >
        {}
        <nav
          style={{
            background: "linear-gradient(90deg, #388e3c, #2e7d32)",
            padding: "15px 30px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ color: "white", margin: 0 }}>🌿 Plant Store</h2>

          <div>
            <Link
              to="/"
              style={{
                color: "white",
                textDecoration: "none",
                marginRight: "20px",
                fontWeight: "500",
              }}
            >
              Home
            </Link>
            <Link
              to="/products"
              style={{
                color: "white",
                textDecoration: "none",
                marginRight: "20px",
                fontWeight: "500",
              }}
            >
              Products
            </Link>
            <Link
              to="/cart"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "500",
              }}
            >
              Cart 🛒
            </Link>
          </div>
        </nav>

        {}
        <div style={{ padding: "40px", textAlign: "center" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>

        {}
        <footer
          style={{
            backgroundColor: "#2e7d32",
            color: "white",
            textAlign: "center",
            padding: "10px 0",
            position: "fixed",
            bottom: 0,
            width: "100%",
            fontSize: "14px",
          }}
        >
          © {new Date().getFullYear()} PlanTito — Nurture Nature 🌱
        </footer>
      </div>
    </Router>
  );
}

export default App;
