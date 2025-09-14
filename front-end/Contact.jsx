import React from 'react';

const App = () => {
  const showThanks = () => {
    alert("✅ Thank you for contacting Vehicle Rental! Our team will respond soon.");
  };

  return (
    <>
      {/* Embedded CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, sans-serif;
          background: linear-gradient(-45deg, #004e92, #000428, #1a2a6c, #0072ff);
          background-size: 400% 400%;
          animation: gradientBG 12s ease infinite;
          color: white;
        }

        @keyframes gradientBG {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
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
          margin-right: 20px;
        }

        nav a {
          color: white;
          text-decoration: none;
          margin-left: 14px;
          font-size: 1rem;
          transition: color 0.3s ease;
        }

        nav a:hover {
          color: #ff9800;
        }

        .contact {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 60px 20px;
        }

        .contact-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.4);
          max-width: 400px;
          width: 100%;
          text-align: center;
        }

        .contact-card h2 {
          font-size: 2rem;
          margin-bottom: 15px;
        }

        .contact-card p {
          font-size: 1.1rem;
          line-height: 1.6;
          margin: 10px 0;
        }

        button {
          margin-top: 20px;
          padding: 12px 25px;
          font-size: 1rem;
          background: #ffcc00;
          color: black;
          font-weight: bold;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.2s ease;
        }

        button:hover {
          background: #ffaa00;
          transform: scale(1.05);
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

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="contact-card">
          <h2>Contact Us</h2>
          <p><strong>Email:</strong> support@vehiclerental.com</p>
          <p><strong>Phone:</strong> +91-9876543210</p>
          <p><strong>Address:</strong> Vadlamudi, Guntur, India</p>
          <button onClick={showThanks}>Send Message</button>
        </div>
      </section>
    </>
  );
};

export default App;
