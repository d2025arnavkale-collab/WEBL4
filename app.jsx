import { useState } from "react";

function App() {
  const [flowers] = useState([
    {
      id: 1,
      name: "Rose",
      species: "Rosa",
      family: "Rosaceae",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4xJeTH371Ls6yleCo1GJvEJbBsST3_gySXA&s",
      description: "Roses are popular garden flowers known for their fragrance."
    },
    {
      id: 2,
      name: "Sunflower",
      species: "Helianthus",
      family: "Asteraceae",
      image: "https://images.pexels.com/photos/1169084/pexels-photo-1169084.jpeg?cs=srgb&dl=pexels-suju-1169084.jpg&fm=jpg",
      description: "Sunflowers turn toward the sun and are used for oil and seeds."
    },
    {
      id: 3,
      name: "Tulip",
      species: "Tulipa",
      family: "Liliaceae",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfy1SFITdgmUR8SVEIlUDX1pvGA4JJGUzY34yEhUZvvZnMDZ8geSgpKJcMVKGZY7vLDOdFQro_OY929AeMuud-4qmCN2QNldd7AgjY1g&s=10",
      description: "Tulips are spring-blooming flowers popular for their bright colors."
    },
    {
      id: 4,
      name: "Lavender",
      species: "Lavandula",
      family: "Lamiaceae",
      image: "https://m.media-amazon.com/images/I/61bSeIuAO5L._AC_UF350,350_QL80_.jpg",
      description: "Lavender is a fragrant purple flower often used in aromatherapy."
    }
  ]);

  const [likes, setLikes] = useState({});
  const [showDesc, setShowDesc] = useState({});

  const handleLike = (id) => setLikes(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleDesc = (id) => setShowDesc(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={{
      fontFamily: "sans-serif",
      minHeight: "100vh",
      width: "100vw",
      padding: "20px",
      background: "#111",
      color: "#eee",
      boxSizing: "border-box"
    }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Flower Catalog 🌸</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        height: "calc(100vh - 80px)",
        overflowY: "auto"
      }}>
        {flowers.map(flower => (
          <div key={flower.id} style={{
            background: "#222",
            padding: "12px",
            borderRadius: "10px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <img src={flower.image} alt={flower.name} style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
              borderRadius: "10px",
              marginBottom: "10px"
            }} />
            <h2 style={{ margin: "6px 0" }}>{flower.name}</h2>
            <p style={{ margin: "4px 0", fontSize: "0.9rem" }}>Species: {flower.species}</p>

            <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
              <button onClick={() => handleLike(flower.id)} style={{
                padding: "6px 12px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                background: likes[flower.id] ? "#22c55e" : "#444",
                color: "#fff",
                fontWeight: 600
              }}>
                {likes[flower.id] ? "Liked ❤️" : "Like ♡"}
              </button>

              <button onClick={() => toggleDesc(flower.id)} style={{
                padding: "6px 12px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                background: "#555",
                color: "#fff",
                fontWeight: 600
              }}>
                {showDesc[flower.id] ? "Hide Info" : "Show Info"}
              </button>
            </div>

            {showDesc[flower.id] && (
              <div style={{
                marginTop: "10px",
                background: "#333",
                padding: "8px",
                borderRadius: "8px",
                width: "100%",
                fontSize: "0.85rem"
              }}>
                <p style={{ margin: "4px 0" }}>Family: {flower.family}</p>
                <p style={{ margin: "4px 0" }}>Description: {flower.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
