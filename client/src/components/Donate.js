import { useState } from "react";
import api from "../api";

function Donate() {
  const [data, setData] = useState({
    amount: "",
    region: ""
  });

  const handleSubmit = async () => {
    await api.post("/donate", {
      user_id: 1,
      ...data
    });
    alert("Donation Successful");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Donate Money</h2>

      <input placeholder="Amount"
        onChange={e => setData({ ...data, amount: e.target.value })} /><br />

      <input placeholder="Region"
        onChange={e => setData({ ...data, region: e.target.value })} /><br />

      <button onClick={handleSubmit}>Donate</button>
    </div>
  );
}

export default Donate;