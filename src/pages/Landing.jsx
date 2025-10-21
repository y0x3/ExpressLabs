import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Bienvenido a mi landing</h1>
      <Link to="/demo1">
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "18px",
            fontWeight: "bold",
            color: "#fff",
            backgroundColor: "#0070f3",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "background-color 0.3s",
          }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = "#005bb5"}
          onMouseOut={e => e.currentTarget.style.backgroundColor = "#0070f3"}
        >
          Ir a Demo 1
        </button>
      </Link>
    </div>
  );
}
