function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Plant Store 🌿</h1>
      <p>Find the perfect plants to brighten your home and garden!</p>
      <a href="/products">
        <button
          style={{
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Get Started
        </button>
      </a>
    </div>
  );
}

export default Home;
