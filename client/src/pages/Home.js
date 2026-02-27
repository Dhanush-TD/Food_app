import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [data, setData] = useState([]);
  const [counts, setCounts] = useState({
    need: 0,
    extra: 0
  });


  const [showProfile, setShowProfile] = useState(false);
  const ref = useRef();

  const assignPickup = async (need_id, extra_id) => {
  try {
    await axios.post("http://localhost:5000/api/assign", {
      need_id,
      extra_id,
      volunteer_name: user.name
    });

    alert("Pickup assigned!");
    fetchData("/api/match-food");
  } catch (err) {
    console.error(err);
    alert("Assignment failed");
  }
};

  // Redirect if not logged
  useEffect(() => {
    if (!user) navigate("/");
  }, [user, navigate]);

  // Close profile
  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  // ===== LOAD LIVE COUNTS (Hackathon Feature) =====
  useEffect(() => {
    const loadCounts = async () => {
      try {
        const need = await axios.get("http://localhost:5000/api/need-food");
        const extra = await axios.get("http://localhost:5000/api/extra-food");

        setCounts({
          need: need.data.length,
          extra: extra.data.length
        });
      } catch (err) {
        console.log("Count load error");
      }
    };

    loadCounts();
  }, []);

  if (!user) return null;

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // ===== FETCH TABLE DATA =====
  const fetchData = async (endpoint) => {
    try {
      const res = await axios.get(`http://localhost:5000${endpoint}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
      alert("Server not reachable or route missing");
    }
  };

  // ===== ROLE BASED CARDS =====
  let cards = [];

  if (user.role === "Admin") {
    cards = [
      { title: "Total Need Requests: " + counts.need, endpoint: "/api/admin/need-food" },
      { title: "Total Extra Food: " + counts.extra, endpoint: "/api/admin/extra-food" },
      { title: "Volunteers", endpoint: "/api/admin/volunteers" },
      { title: "Donations", endpoint: "/api/admin/donations" }
    ];
  }

  else if (user.role === "Volunteer") {
    cards = [
      { title: "Need Food (" + counts.need + ")", endpoint: "/api/need-food" },
      { title: "Extra Food (" + counts.extra + ")", endpoint: "/api/extra-food" }
    ];
  }

  else if (user.role === "Food Donator") {
    cards = [
      { title: "Add Extra Food", path: "/extra-food" },
      { title: "View Extra Food (" + counts.extra + ")", endpoint: "/api/extra-food" }
    ];
  }

  else if (user.role === "Need Help") {
    cards = [
      { title: "Request Food", path: "/need-food" },
      { title: "View Requests (" + counts.need + ")", endpoint: "/api/need-food" }
    ];
  }

  else if (user.role === "Donator") {
    cards = [
      { title: "Donate Money", path: "/donate" }
    ];
  }

  else if (user.role === "Volunteer") {
  cards = [
    { title: "Matched Requests", endpoint: "/api/match-food" },
    { title: "All Need Food", endpoint: "/api/need-food" },
    { title: "All Extra Food", endpoint: "/api/extra-food" }
  ];
}

  return (
    <>
      <style>{`
        .home-page {
          min-height: 100vh;
          background: radial-gradient(circle at center, #0b1b3a, #020617);
          font-family: Arial;
          color: white;
          padding: 40px;
          position: relative;
        }

        .home-title {
          text-align: center;
          font-size: 36px;
          margin-top: 80px;
          margin-bottom: 50px;
          background: linear-gradient(90deg,#4facfe,#9b5cff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .card-grid {
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
        }

        .card {
          width: 420px;
          height: 110px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(20px);
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          cursor: pointer;
          box-shadow: 0 0 30px rgba(79,172,254,0.15);
          transition: 0.3s;
          text-align: center;
          padding: 10px;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 0 40px rgba(79,172,254,0.4);
        }

        .profile-wrapper {
          position: absolute;
          top: 20px;
          right: 30px;
        }

        .profile-circle {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(90deg,#4facfe,#9b5cff);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          cursor: pointer;
        }

        .profile-menu {
          position: absolute;
          top: 60px;
          right: 0;
          width: 220px;
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(20px);
          border-radius: 14px;
          padding: 16px;
        }

        table {
          margin-top: 40px;
          width: 100%;
          border-collapse: collapse;
          background: rgba(255,255,255,0.05);
        }

        th, td {
          border: 1px solid rgba(255,255,255,0.1);
          padding: 10px;
          text-align: center;
        }

        th {
          background: rgba(79,172,254,0.2);
        }
      `}</style>

      <div className="home-page">

        {/* Profile */}
        <div className="profile-wrapper" ref={ref}>
          <div
            className="profile-circle"
            onClick={() => setShowProfile(!showProfile)}
          >
            {user.name.charAt(0).toUpperCase()}
          </div>

          {showProfile && (
            <div className="profile-menu">
              <p><b>{user.name}</b></p>
              <p>{user.role}</p>
              <button onClick={logout}>Logout</button>
            </div>
          )}
        </div>

        <h1 className="home-title">Welcome {user.name}</h1>

        {/* Cards */}
        <div className="card-grid">
          {cards.map((c, i) => (
            <div
              key={i}
              className="card"
              onClick={() => {
                if (c.endpoint) fetchData(c.endpoint);
                else navigate(c.path);
              }}
            >
              {c.title}
            </div>
          ))}
        </div>

        {/* Data Table */}
    {data.length > 0 && (
  <table>
    <thead>
      <tr>
        <th>Trust</th>
        <th>Area</th>
        <th>Persons</th>
        <th>Contact</th>
        <th>Provider</th>
        <th>Food</th>
        <th>Expiry</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {data.map((row, i) => (
        <tr key={i}>
          <td>{row.trust_name}</td>
          <td>{row.area}</td>
          <td>{row.persons}</td>
          <td>{row.contact_number}</td>
          <td>{row.provider_name || "-"}</td>
          <td>{row.food_name || "-"}</td>
          <td>{row.expiry_time || "-"}</td>

          <td>
            {row.volunteer_name ? (
              <span>
                Assigned to {row.volunteer_name}
              </span>
            ) : (
              <button
                onClick={() =>
                  assignPickup(row.need_id, row.extra_id)
                }
              >
                Accept
              </button>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)}
      </div>
    </>
  );
}

export default Home;