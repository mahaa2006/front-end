import React, { useState, useEffect } from "react";

const App = () => {
  const [formData, setFormData] = useState({
    ownerName: "",
    vehicleName: "",
    vehicleType: "",
    vehicleImage: "",
    price: "",
    contact: "",
    note: "",
  });

  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const storedVehicles = JSON.parse(localStorage.getItem("vehicles")) || [];
    setVehicles(storedVehicles);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { ownerName, vehicleName, vehicleType, vehicleImage, price, contact, note } = formData;

    // Validation
    if (!ownerName || !vehicleName || !vehicleType || !price || !contact) {
      alert("Please fill out all required fields.");
      return;
    }

    const contactPattern = /^[0-9]{10}$|^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contactPattern.test(contact)) {
      alert("Please enter a valid 10-digit phone number or email address.");
      return;
    }

    const newVehicle = { ownerName, vehicleName, vehicleType, vehicleImage, price, contact, note };

    const updatedVehicles = [...vehicles, newVehicle];
    localStorage.setItem("vehicles", JSON.stringify(updatedVehicles));
    setVehicles(updatedVehicles);

    alert("✅ Vehicle listed successfully!");
    setFormData({
      ownerName: "",
      vehicleName: "",
      vehicleType: "",
      vehicleImage: "",
      price: "",
      contact: "",
      note: "",
    });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f2f2f2", minHeight: "100vh" }}>
      {/* Header */}
      <header style={{
        background: "#222", color: "#fff", display: "flex", justifyContent: "space-between",
        alignItems: "center", padding: "15px 30px", position: "sticky", top: 0, zIndex: 10
      }}>
        <h1 style={{ fontSize: "1.5rem" }}>Vehicle Rental</h1>
        <nav>
          {["Home", "Vehicles", "How It Works", "For Owners", "Contact", "List Your Vehicle", "Sign Up"].map((item, index) => (
            <a
              key={index}
              href={`#${item.replace(/\s+/g, "").toLowerCase()}`}
              style={{
                color: "#fff",
                textDecoration: "none",
                marginLeft: "20px",
                fontSize: "1rem"
              }}
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      {/* Form */}
      <div style={{
        background: "white", maxWidth: "600px", margin: "2rem auto",
        padding: "2rem", borderRadius: "10px", boxShadow: "0 0 15px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ textAlign: "center" }}>List Your Vehicle</h2>
        <form onSubmit={handleSubmit}>
          {/* Owner Name */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label>Owner Name</label>
            <input
              type="text"
              name="ownerName"
              value={formData.ownerName}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              style={inputStyle}
            />
          </div>

          {/* Vehicle Name */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label>Vehicle Name</label>
            <input
              type="text"
              name="vehicleName"
              value={formData.vehicleName}
              onChange={handleChange}
              placeholder="e.g., Honda Activa, Maruti Swift"
              required
              style={inputStyle}
            />
          </div>

          {/* Vehicle Type */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label>Vehicle Type</label>
            <select
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="">Select Type</option>
              <option value="Car">Car</option>
              <option value="Bike">Bike</option>
              <option value="Scooter">Scooter</option>
              <option value="SUV">SUV</option>
              <option value="Jeep">Jeep</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Vehicle Image */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label>Vehicle Image URL</label>
            <input
              type="url"
              name="vehicleImage"
              value={formData.vehicleImage}
              onChange={handleChange}
              placeholder="Paste image URL"
              style={inputStyle}
            />
          </div>

          {/* Price */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label>Rental Price (per day ₹)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g., 500"
              required
              style={inputStyle}
            />
          </div>

          {/* Contact */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label>Contact Number or Email</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Enter phone or email"
              required
              style={inputStyle}
            />
          </div>

          {/* Note */}
          <div style={{ marginBottom: "1.2rem" }}>
            <label>Additional Notes</label>
            <textarea
              name="note"
              rows="4"
              value={formData.note}
              onChange={handleChange}
              placeholder="Add any special instructions or details"
              style={{ ...inputStyle, resize: "vertical" }}
            ></textarea>
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              type="submit"
              style={{
                backgroundColor: "#28a745", color: "#fff", border: "none",
                padding: "0.8rem 1.5rem", borderRadius: "6px", cursor: "pointer", fontSize: "1rem"
              }}
            >
              Submit Vehicle
            </button>
          </div>
        </form>
      </div>

      {/* Vehicle List */}
      <h2 style={{ textAlign: "center" }}>🚗 Available Vehicles</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px"
      }}>
        {vehicles.length === 0 ? (
          <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>No vehicles listed yet.</p>
        ) : (
          vehicles.map((v, index) => (
            <div
              key={index}
              style={{
                background: "white", borderRadius: "10px", padding: "15px",
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)", textAlign: "center"
              }}
            >
              <img
                src={v.vehicleImage || "https://via.placeholder.com/300x160?text=No+Image"}
                alt={v.vehicleName}
                style={{
                  width: "100%", height: "160px", objectFit: "cover", borderRadius: "8px"
                }}
              />
              <h3>{v.vehicleName}</h3>
              <p>Type: {v.vehicleType}</p>
              <p style={{ color: "green", fontWeight: "bold" }}>₹{v.price} / day</p>
              <p>Contact: {v.contact}</p>
              {v.note && <p><em>{v.note}</em></p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "0.6rem",
  border: "1px solid #ccc",
  borderRadius: "6px"
};

export default App;
