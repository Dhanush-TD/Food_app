import { useState } from "react";
import api from "../api";

function RequestFood() {
  const [data, setData] = useState({
    people_count: "",
    location: "",
    region: ""
  });

  const handleSubmit = async () => {
    await api.post("/request", {
      user_id: 1,
      ...data
    });
    alert("Request Posted");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Request Food</h2>

      <input placeholder="Number of People"
        onChange={e => setData({ ...data, people_count: e.target.value })} /><br />

      <input placeholder="Location"
        onChange={e => setData({ ...data, location: e.target.value })} /><br />

      <input placeholder="Region"
        onChange={e => setData({ ...data, region: e.target.value })} /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default RequestFood;