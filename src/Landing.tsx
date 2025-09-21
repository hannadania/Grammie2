import React from "react";
import { useNavigate } from "react-router-dom";

const Landing: React.FC = () => {
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://q17d7ggx54.execute-api.ap-southeast-1.amazonaws.com/dev/grsmmie",
        { method: "GET" }
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      console.log("Fetched items:", data.items); // you can alert or display later
      alert("Check console for fetched data!");
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Error fetching data. Check console.");
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      gap: "20px"
    }}>
      <h1>Landing Page</h1>
      <button
        onClick={() => navigate("/Home")}
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
      >
        Start
      </button>
      <button
        onClick={fetchData}
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
      >
        Fetch Data
      </button>
    </div>
  );
};

export default Landing;
