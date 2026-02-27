import { useEffect, useState } from "react";
import api from "../api";

function Analytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/analytics").then(res => setData(res.data));
  }, []);

  const getStatus = (item) => {
    const score = item.requests - item.food_posts - item.total_donations / 100;
    if (score > 50) return "High Need";
    if (score > 20) return "Medium";
    return "Low";
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Region Analytics</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Region</th>
            <th>Requests</th>
            <th>Food Posts</th>
            <th>Donations</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.region}</td>
              <td>{item.requests}</td>
              <td>{item.food_posts}</td>
              <td>{item.total_donations}</td>
              <td>{getStatus(item)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Analytics;