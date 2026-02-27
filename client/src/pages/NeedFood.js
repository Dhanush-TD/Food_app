import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function NeedFood() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    persons: "",
    area: "",
    contact_number: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        persons: form.persons,
        area: form.area,
        contact_number: form.contact_number,
        trust_name: user.name   // AUTO from login
      };

      await axios.post("http://localhost:5000/api/need-food", payload);

      alert("Food request submitted successfully!");
      navigate("/home");
    } catch (err) {
      setTimeout(() => {
  navigate("/home");
}, 10);
    }

    
  };

  return (
    <>
      <style>{`
        .page {
          min-height: 100vh;
          background: radial-gradient(circle at center, #0b1b3a, #020617);
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
          font-family: Arial;
        }

        .card {
          background: rgba(255,255,255,0.05);
          padding: 30px;
          border-radius: 14px;
          backdrop-filter: blur(20px);
          width: 360px;
          box-shadow: 0 0 30px rgba(79,172,254,0.2);
        }

        h2 {
          text-align: center;
          margin-bottom: 20px;
          background: linear-gradient(90deg,#4facfe,#9b5cff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        label {
          font-size: 14px;
          color: #cbd5e1;
        }

        input {
          width: 100%;
          padding: 10px;
          margin: 8px 0 14px;
          border-radius: 6px;
          border: none;
          outline: none;
        }

        .readonly {
          background: #1e293b;
          color: #94a3b8;
        }

        button {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 6px;
          background: linear-gradient(90deg,#4facfe,#9b5cff);
          color: white;
          cursor: pointer;
        }
      `}</style>

      <div className="page">
        <form className="card" onSubmit={handleSubmit}>
          <h2>Food Requirement</h2>

          <label>Trust Name</label>
          <input
            value={user.name}
            readOnly
            className="readonly"
          />

          <label>Total Number of Persons</label>
          <input
            type="number"
            name="persons"
            value={form.persons}
            onChange={handleChange}
            required
          />

          <label>Area</label>
          <input
            name="area"
            value={form.area}
            onChange={handleChange}
            required
          />

          <label>Contact Number</label>
          <input
            name="contact_number"
            value={form.contact_number}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
}

export default NeedFood;