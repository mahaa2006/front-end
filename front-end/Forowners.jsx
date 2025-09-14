import React, { useState } from 'react';

const App = () => {
  const [showContent, setShowContent] = useState(true);

  const toggleContent = () => {
    setShowContent(prev => !prev);
  };

  return (
    <>
      {/* Embedded CSS */}
      <style>{`
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          background-color: #f4f6f9;
        }

        header {
          background: #222;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 30px;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        header h1 {
          font-size: 1.5rem;
        }

        nav a {
          color: white;
          text-decoration: none;
          margin-left: 20px;
          font-size: 1rem;
          transition: color 0.3s ease;
        }

        nav a:hover {
          color: #ff9800;
        }

        section.for-owners {
          padding: 50px 20px;
          background: linear-gradient(135deg, #e9f0ff, #ffffff);
        }

        section.for-owners h2 {
          font-size: 32px;
          margin-bottom: 25px;
          color: #1f3b73;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
          text-align: center;
        }

        .section-content {
          max-width: 900px;
          margin: auto;
          font-size: 18px;
          line-height: 1.6;
          color: #333;
          background: white;
          padding: 25px 30px;
          border-radius: 12px;
          box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.1);
        }

        .section-content h3 {
          color: #2e5aa7;
          margin-top: 20px;
        }

        .section-content ul {
          margin-top: 10px;
          padding-left: 20px;
        }

        .section-content li {
          margin-bottom: 10px;
        }

        .toggle-btn {
          background-color: #2e5aa7;
          color: white;
          padding: 12px 18px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          margin-top: 20px;
          font-size: 16px;
          box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
          transition: background-color 0.3s;
        }

        .toggle-btn:hover {
          background-color: #1f3b73;
        }
      `}</style>

      {/* Header */}
      <header>
        <h1>Vehicle Rental</h1>
        <nav>
          <a href="home.html">Home</a>
          <a href="vehicles.html">Vehicles</a>
          <a href="howitworks.html">How It Works</a>
          <a href="forowners.html">For Owners</a>
          <a href="contact.html">Contact</a>
          <a href="listurvehicles.html">List Your Vehicle</a>
          <a href="signup.html">Sign Up</a>
        </nav>
      </header>

      {/* For Owners Section */}
      <section id="for-owners" className="for-owners">
        <h2>For Owners</h2>

        {showContent && (
          <div className="section-content">
            <p>
              Going abroad or out of station for weeks or months? Don’t just park your vehicle — put it to work.
              With <strong>RideAway</strong>, you can easily list your vehicle, ensure its safety, and earn
              passive income while you’re away.
            </p>

            <h3>Why List Your Vehicle?</h3>
            <ul>
              <li>Earn money while your vehicle is not in use.</li>
              <li>Comprehensive insurance coverage for peace of mind.</li>
              <li>Choose your own rental price and availability dates.</li>
              <li>Real-time notifications whenever your vehicle is booked.</li>
            </ul>

            <h3>How to Get Started</h3>
            <ul>
              <li>Click on <strong>“List Your Vehicle”</strong> in the navigation bar.</li>
              <li>Fill in your vehicle details — type, model, photos, and daily price.</li>
              <li>Set the dates when your vehicle is available for rent.</li>
              <li>Publish your listing and start receiving rental requests instantly.</li>
            </ul>

            <h3>Safety & Security</h3>
            <p>
              We verify every renter before approving a booking. GPS tracking and optional insurance add an extra
              layer of security to ensure your vehicle returns to you in perfect condition.
            </p>
          </div>
        )}

        <center>
          <button className="toggle-btn" onClick={toggleContent}>
            {showContent ? 'Hide Details' : 'Show Details'}
          </button>
        </center>
      </section>
    </>
  );
};

export default App;
