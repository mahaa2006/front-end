import React, { useEffect } from 'react';
const App = () => {
  const vehicles = [
    { name: "Honda Activa", type: "Scooter", price: 300, img: "https://via.placeholder.com/300x160?text=Activa" },
    { name: "Maruti Swift", type: "Car", price: 800, img: "https://via.placeholder.com/300x160?text=Swift" },
    { name: "Royal Enfield", type: "Bike", price: 500, img: "https://via.placeholder.com/300x160?text=Enfield" }
  ];

  const scrollToVehicles = () => {
    const section = document.getElementById('vehicles');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    document.title = "Vehicle Rental";
  }, []);

  return (
    <>
      {/* CSS Styles */}
      <style>{`
        * {
          margin: 0; padding: 0; box-sizing: border-box;
        }
        body {
          font-family: Arial, sans-serif;
          background: #f4f4f4;
          line-height: 1.6;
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
        .hero {
          background: url('https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1350&q=80') no-repeat center center/cover;
          height: 100vh;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 0 20px;
        }
        .hero h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          text-shadow: 2px 2px 5px rgba(0,0,0,0.5);
        }
        .hero p {
          font-size: 1.3rem;
          max-width: 600px;
          margin-bottom: 2rem;
          text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
        }
        .hero button {
          background: #ff9800;
          border: none;
          padding: 0.8rem 1.5rem;
          font-size: 1.2rem;
          color: white;
          border-radius: 30px;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.2s ease;
        }
        .hero button:hover {
          background: #e68900;
          transform: scale(1.05);
        }
        .vehicles {
          padding: 40px 20px;
          background: white;
        }
        .vehicles h2 {
          text-align: center;
          margin-bottom: 20px;
          font-size: 2rem;
          color: #333;
        }
        .vehicle-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }
        .vehicle-card {
          background: #fafafa;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          padding: 15px;
          text-align: center;
          transition: transform 0.3s ease;
        }
        .vehicle-card:hover {
          transform: translateY(-5px);
        }
        .vehicle-card img {
          max-width: 100%;
          height: 160px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 10px;
        }
        .vehicle-card h3 {
          margin-bottom: 5px;
          color: #333;
        }
        .vehicle-card p {
          margin-bottom: 5px;
          color: #666;
        }
        .price {
          color: green;
          font-weight: bold;
          font-size: 1.1rem;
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

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Vehicle Rental</h1>
        <p>Going away? Let your vehicle earn while you're away! Rent it safely and easily.</p>
        <button onClick={scrollToVehicles}>See Available Vehicles</button>
      </section>

      {/* Vehicles Section */}
      <section className="vehicles" id="vehicles">
        <h2>Available Vehicles</h2>
        <div className="vehicle-container">
          {vehicles.map((v, i) => (
            <div className="vehicle-card" key={i}>
              <img src={v.img} alt={v.name} />
              <h3>{v.name}</h3>
              <p>Type: {v.type}</p>
              <p className="price">₹{v.price} / day</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default App;
