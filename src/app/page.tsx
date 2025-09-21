export default function Page() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1 style={{ color: "#ef4444" }}>🏍 My Bike Website</h1>

      <img
        src="https://via.placeholder.com/400x200?text=Awesome+Bike"
        alt="Bike Example"
        style={{ margin: "20px auto", borderRadius: "8px" }}
      />

      <p style={{ fontSize: "16px", color: "#374151" }}>
        Welcome to my simple bike website!  
        Here you will find popular bikes, sports bikes, and future bike technology.
      </p>

      <h2 style={{ marginTop: "20px", color: "#16a34a" }}>Popular Bikes</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>🏍 Honda CG 125</li>
        <li>🚲 Yamaha YBR 125</li>
        <li>⚡ Electric Bike</li>
        <li>🏍 Suzuki GS 150</li>
        <li>🔥 Kawasaki Ninja</li>
      </ul>

      <h2 style={{ marginTop: "20px", color: "#2563eb" }}>Future Bikes</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>⚡ Tesla Electric Bike</li>
        <li>🌍 Eco-Friendly Hybrid Bike</li>
        <li>🚀 Self-Balancing Smart Bike</li>
      </ul>

      <footer style={{ marginTop: "30px", fontSize: "14px", color: "#6b7280" }}>
        © {new Date().getFullYear()} My Bike Website
      </footer>
    </main>
  )
}
