import React from "react";


function Donate() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    window.location.href = "/";
    return null;
  }

  return (
    <>
      <style>{`
        .donate-page {
          min-height: 100vh;
          background: radial-gradient(circle at center, #0b1b3a, #020617);
          color: white;
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          text-align: center;
        }

        .donate-box {
          background: rgba(255,255,255,0.05);
          padding: 40px;
          border-radius: 16px;
          backdrop-filter: blur(20px);
          box-shadow: 0 0 40px rgba(79,172,254,0.2);
          max-width: 400px;
          width: 100%;
        }

        .donate-title {
          font-size: 32px;
          margin-bottom: 10px;
          background: linear-gradient(90deg, #4facfe, #9b5cff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .donate-text {
          color: #cbd5e1;
          margin-bottom: 20px;
        }

        .qr-img {
          width: 220px;
          margin: 20px 0;
          border-radius: 12px;
          background: white;
          padding: 10px;
        }

        .note {
          font-size: 14px;
          color: #94a3b8;
          margin-top: 10px;
        }

        .back-btn {
          margin-top: 20px;
          padding: 10px 20px;
          border: none;
          border-radius: 8px;
          background: linear-gradient(90deg, #4facfe, #9b5cff);
          color: white;
          cursor: pointer;
        }
      `}</style>

      <div className="donate-page">
        <div className="donate-box">
          <h1 className="donate-title">Support a Cause</h1>
          <p className="donate-text">
            Scan the QR code below to contribute. Your donation helps provide
            food and support to people in need.
          </p>

          <img src="/qr.png" alt="QR Code" className="qr-img" />

          <p className="note">
            After payment, your contribution will help serve meals and support
            our community.
          </p>

          <button
            className="back-btn"
            onClick={() => (window.location.href = "/home")}
          >
            Back to Home
          </button>
        </div>
      </div>
    </>
  );
}

export default Donate;