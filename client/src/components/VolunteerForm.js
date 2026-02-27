import React, { useState } from "react";
import axios from "axios";
import "../home.css";

const VolunteerForm = ({ closeForm }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    gender: "",
    city: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/volunteer", formData);
      alert("Volunteer Registered Successfully!");
      closeForm();
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h2>Volunteer Form</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" required onChange={handleChange} />
          <input name="phone" placeholder="Phone Number" required onChange={handleChange} />
          <input name="age" type="number" placeholder="Age" required onChange={handleChange} />

          <select name="gender" required onChange={handleChange}>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input name="city" placeholder="City" required onChange={handleChange} />

          <button className="btn" type="submit">Submit</button>
          <button className="btn cancel" type="button" onClick={closeForm}>Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default VolunteerForm;