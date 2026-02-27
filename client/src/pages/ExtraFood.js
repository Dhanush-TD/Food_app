import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ExtraFood() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    area: "",
    quantity: "",
    food_type: "Veg",
    food_count: 1,
    expiry_time: "",
    contact_number: ""
  });

  const [foodNames, setFoodNames] = useState([""]);

  // Allow only Food Donator
  useEffect(() => {
    if (!user || user.role !== "Food Donator") {
      navigate("/home");
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "food_count") {
      const count = Math.max(1, parseInt(value) || 1);
      setFormData({ ...formData, food_count: count });
      setFoodNames(Array(count).fill(""));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFoodNameChange = (index, value) => {
    const updated = [...foodNames];
    updated[index] = value;
    setFoodNames(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (foodNames.some(name => name.trim() === "")) {
      alert("Please enter all food names");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/extra-food", {
        provider_name: user.name,
        area: formData.area,
        quantity: formData.quantity,
        food_type: formData.food_type,
        food_names: foodNames,
        expiry_time: formData.expiry_time,
        contact_number: formData.contact_number
      });

      alert("Extra food added successfully!");

      // Reset form
      setFormData({
        area: "",
        quantity: "",
        food_type: "Veg",
        food_count: 1,
        expiry_time: "",
        contact_number: ""
      });
      setFoodNames([""]);

      navigate("/home");

    } catch (err) {
      console.error(err);
      alert("Server not reachable or route missing");
    }
  };

  return (
    <>
      <style>{`
.extra-page {
  min-height: 100vh;
  background: radial-gradient(circle at center, #0b1b3a, #020617);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Arial;
  color: white;
}

.form-card {
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  padding: 30px;
  border-radius: 14px;
  width: 380px;
  box-shadow: 0 0 30px rgba(79,172,254,0.15);
  display: flex;
  flex-direction: column;
  max-height: 90vh;
  overflow-y: auto;
}

.title {
  text-align: center;
  font-size: 26px;
  margin-bottom: 20px;
  background: linear-gradient(90deg,#4facfe,#9b5cff);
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
  background: rgba(15,23,42,0.7);
  color: white;
}

.btn {
  padding: 12px;
  border: none;
  border-radius: 6px;
  background: linear-gradient(90deg,#4facfe,#9b5cff);
  color: white;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(79,172,254,0.6);
}
`}</style>

      <div className="extra-page">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2 className="title">Add Extra Food</h2>

          <label>Provider</label>
          <input value={user?.name} disabled />

          <label>Contact Number</label>
          <input
            name="contact_number"
            placeholder="Enter phone number"
            value={formData.contact_number}
            onChange={handleChange}
            required
          />

          <label>Area / Location</label>
          <input
            name="area"
            placeholder="Example: Porur, Chennai"
            value={formData.area}
            onChange={handleChange}
            required
          />

          <label>Quantity (Persons)</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />

          <label>Food Type</label>
          <select
            name="food_type"
            value={formData.food_type}
            onChange={handleChange}
          >
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>

          <label>Number of Food Items</label>
          <input
            type="number"
            name="food_count"
            min="1"
            value={formData.food_count}
            onChange={handleChange}
          />

          {foodNames.map((food, index) => (
            <div key={index}>
              <label>Food Name {index + 1}</label>
              <input
                value={food}
                placeholder="Example: Rice, Sambar"
                onChange={(e) =>
                  handleFoodNameChange(index, e.target.value)
                }
                required
              />
            </div>
          ))}

          <label>Expiry Time</label>
          <input
            name="expiry_time"
            placeholder="Example: 2 hours / Today 8 PM"
            value={formData.expiry_time}
            onChange={handleChange}
            required
          />

          <button className="btn">Submit</button>
        </form>
      </div>
    </>
  );
}

export default ExtraFood;