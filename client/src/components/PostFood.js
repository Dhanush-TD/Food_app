import { useState } from "react";
import api from "../api";

function PostFood() {
  const [data, setData] = useState({
    food_name: "",
    quantity: "",
    location: "",
    region: ""
  });

  const handleSubmit = async () => {
    await api.post("/food", {
      user_id: 1,
      ...data
    });
    alert("Food Posted");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Post Extra Food</h2>

      <input placeholder="Food Name"
        onChange={e => setData({ ...data, food_name: e.target.value })} /><br />

      <input placeholder="Quantity"
        onChange={e => setData({ ...data, quantity: e.target.value })} /><br />

      <input placeholder="Location"
        onChange={e => setData({ ...data, location: e.target.value })} /><br />

      <input placeholder="Region"
        onChange={e => setData({ ...data, region: e.target.value })} /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default PostFood;