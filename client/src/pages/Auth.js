import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Auth() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Donator"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const res = await axios.post("http://localhost:5000/api/login", {
          email: form.email,
          password: form.password,
          role: form.role
        });

        localStorage.setItem("user", JSON.stringify(res.data));
        navigate("/home");
      } else {
        await axios.post("http://localhost:5000/api/signup", form);
        alert("Signup successful");
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
     <style>{`
/* Page Background */
.auth-page {
  min-height: 100vh;
  background: radial-gradient(circle at center, #0b1b3a, #020617);
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Arial, sans-serif;
  color: white;
}

/* Glass Card (same as ExtraFood) */
.auth-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  padding: 35px;
  border-radius: 16px;
  width: 380px;
  box-shadow: 0 0 40px rgba(79, 172, 254, 0.2);
  display: flex;
  flex-direction: column;
  max-height: 90vh;
}

/* Gradient Title */
.title {
  text-align: center;
  font-size: 28px;
  margin-bottom: 20px;
  background: linear-gradient(90deg, #4facfe, #9b5cff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Labels */
.auth-card label {
  font-size: 14px;
  margin-bottom: 5px;
  color: #cbd5e1;
}

/* Inputs */
.auth-card input,
.auth-card select {
  margin-bottom: 14px;
  padding: 12px;
  border-radius: 8px;
  border: none;
  outline: none;
  background: rgba(15, 23, 42, 0.7);
  color: #fff;
  font-size: 14px;
  transition: 0.3s;
}

/* Focus Effect */
.auth-card input:focus,
.auth-card select:focus {
  background: rgba(15, 23, 42, 0.9);
  box-shadow: 0 0 10px rgba(79, 172, 254, 0.6);
}

/* Fix Windows white dropdown */
.auth-card select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  color-scheme: dark;
  cursor: pointer;
}

/* Dropdown options */
.auth-card select option {
  background: #020617;
  color: #ffffff;
}

/* Button (same as ExtraFood) */
.btn {
  margin-top: 5px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(90deg, #4facfe, #9b5cff);
  color: white;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(79, 172, 254, 0.7);
}

/* Switch text */
.switch-text {
  margin-top: 15px;
  text-align: center;
  font-size: 14px;
  color: #cbd5e1;
  cursor: pointer;
}

.switch-text span {
  color: #4facfe;
  font-weight: bold;
}
`}</style>

      <div className="auth-page">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h2 className="title">
            {isLogin ? "Login" : "Create Account"}
          </h2>

          {!isLogin && (
            <>
              <label>Name</label>
              <input
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                required
              />
            </>
          )}

          <label>Email</label>
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <label>Role</label>
          <select name="role" value={form.role} onChange={handleChange}>
            <option>Donator</option>
            <option>Food Donator</option>
            <option>Volunteer</option>
            <option>Need Help</option>
            <option>Admin</option>
          </select>

          <button type="submit" className="btn">
            {isLogin ? "Login" : "Register"}
          </button>

          <div
            className="switch-text"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin
              ? <>Don't have an account? <span>Register</span></>
              : <>Already have an account? <span>Login</span></>}
          </div>
        </form>
      </div>
    </>
  );
}

export default Auth;