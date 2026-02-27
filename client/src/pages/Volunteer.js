import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Volunteer = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    area: "",
    phone: "",
    age: "",
    gender: "Male"   // default value added
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send data explicitly
      const payload = {
        name: formData.name,
        area: formData.area,
        phone: formData.phone,
        age: formData.age,
        gender: formData.gender
      };

      console.log("Sending Volunteer Data:", payload);

      await axios.post("http://localhost:5000/api/volunteer", payload);

      alert("Request submitted successfully!");
      navigate("/home");
    } catch (error) {
      console.error("Volunteer Error:", error);
      alert("Error submitting request");
    }
  };

  return (
    <>
      <style>{`
        .volunteer-page {
          min-height: 100vh;
          background: radial-gradient(circle at center, #0b1b3a, #020617);
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: Arial, sans-serif;
          color: white;
        }

        .form-card {
          background: rgba(255, 255, 255, 0.05);
          padding: 30px;
          border-radius: 14px;
          backdrop-filter: blur(20px);
          box-shadow: 0 0 30px rgba(79, 172, 254, 0.15);
          width: 360px;
          display: flex;
          flex-direction: column;
        }

        .title {
          text-align: center;
          font-size: 26px;
          margin-bottom: 20px;
          background: linear-gradient(90deg, #4facfe, #9b5cff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        label {
          margin-bottom: 5px;
          font-size: 14px;
          color: #cbd5e1;
        }

        input, select {
          margin-bottom: 12px;
          padding: 10px;
          border-radius: 6px;
          border: none;
          outline: none;
        }

        .btn {
          padding: 10px;
          border: none;
          border-radius: 6px;
          background: linear-gradient(90deg, #4facfe, #9b5cff);
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 20px rgba(79, 172, 254, 0.6);
        }
      `}</style>

      <div className="volunteer-page">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2 className="title">Volunteer Registration</h2>

          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Area</label>
          <input
            type="text"
            name="area"
            value={formData.area}
            onChange={handleChange}
            required
          />

          <label>Contact Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <button type="submit" className="btn" >
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default Volunteer;