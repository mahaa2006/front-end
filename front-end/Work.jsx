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

        section.how-it-works {
          padding: 50px 20px;
          background: linear-gradient(135deg, #e9f0ff, #ffffff);
          min-height: 100vh;
        }

        section.how-it-works h2 {
          font-size: 28px;
          margin-bottom: 25px;
          color: #1f3b73;
          text-align: left;
          padding-left: 10%;
        }

        .section-content {
          max-width: 900px;
          margin: auto;
          font-size: 16px;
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

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works">
        <h2>How It Works</h2>

        {showContent && (
          <div className="section-content">
            <p>
              This webpage connects vehicle owners with customers looking to rent cars, bikes, or other vehicles. Here’s the process:
            </p>

            <h3>For Owners</h3>
            <ul>
              <li>Click on <strong>"List Your Vehicle"</strong> in the navigation menu.</li>
              <li>Fill in details such as vehicle type, description, rental price, and availability.</li>
              <li>Your vehicle will instantly appear in the <strong>Available Vehicles</strong> section for customers to view.</li>
              <li>If your vehicle gets rented, it will automatically show as <strong>Unavailable</strong>.</li>
            </ul>

            <h3>For Customers</h3>
            <ul>
              <li>Browse the <strong>Available Vehicles</strong> section to find your preferred ride.</li>
              <li>Click <strong>Rent Now</strong> on the vehicle you want.</li>
              <li>A form will appear where you can enter your name, email, phone number, and rental days.</li>
              <li>Once confirmed, the vehicle status will change to <strong>Unavailable</strong> until the rental period ends.</li>
            </ul>

            <h3>Features</h3>
            <ul>
              <li>Real-time vehicle availability updates.</li>
              <li>Secure customer data handling.</li>
              <li>Easy-to-use interface for both owners and renters.</li>
            </ul>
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