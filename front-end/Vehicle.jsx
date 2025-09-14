import React, { useState } from "react";
const vehiclesData = [
  {
    name: "Hyundai i20",
    desc: "Comfortable hatchback, perfect for city rides.",
    price: 1500,
    img: "https://static.toiimg.com/thumb/msid-78782044,width-1280,height-720,imgsize-326198,resizemode-6,overlay-toi_sw,pt-32,y_pad-40/photo.jpg",
    available: true,
  },
  {
    name: "Toyota Fortuner",
    desc: "Powerful SUV, great for long journeys.",
    price: 5250,
    img: "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/44709/fortuner-exterior-right-front-three-quarter-21.jpeg?isig=0&q=80&q=80",
    available: true,
  },
  {
    name: "Royal Enfield Classic",
    desc: "Iconic bike for adventure lovers.",
    price: 1000,
    img: "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/new-classic-350/studio-shots/new-360/jodhpur-blue/01.png",
    available: true,
  },
  {
    name: "Mahindra Thar",
    desc: "Rugged jeep for off-road drives.",
    price: 5999,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Mahindra_Thar_Photoshoot_At_Perupalem_Beach_%28West_Godavari_District%2CAP%2CIndia_%29_Djdavid.jpg/960px-Mahindra_Thar_Photoshoot_At_Perupalem_Beach_%28West_Godavari_District%2CAP%2CIndia_%29_Djdavid.jpg",
    available: true,
  },
  {

  name: "Honda Activa",
  desc: "Reliable and easy to handle.",
  price: 1009,
  img: "https://palacehonda.com/wp-content/uploads/2020/09/active-6g.png",
  available: true,  
},
  
  {
    name: "KTM Duke 390",
    desc: "Thrilling ride with powerful engine.",
    price: 1199,
    img: "https://tse4.mm.bing.net/th/id/OIP.OkgzNj95lX4_XepFaAtFaAHaF5?pid=Api&P=0&h=180",
    available: true,
  },
  {
    name: "Mini Cooper",
    desc: "Stylish convertible for weekend drives.",
    price: 3999,
    img: "https://tse2.mm.bing.net/th/id/OIP.2tKmxT9bicO7d6qHDm52mQHaF2?pid=Api&P=0&h=180",
    available: true,
  },
  {
    name: "Isuzu D-Max",
    desc: "Pickup truck for rough terrains.",
    price: 1500,
    img: "https://tse3.mm.bing.net/th/id/OIP.w7FDsse5FRtzIhYF2a0_6QHaEK?pid=Api&P=0&h=180",
    available: true,
  },
  {
    name: "Tesla Model 3",
    desc: "Modern electric car with autopilot features.",
    price: 7000,
    img: "https://tse4.mm.bing.net/th/id/OIP.XaKocJBc36IrolMbAcmm4QHaEK?pid=Api&P=0&h=180",
    available: true,
  },
  {
    name: "Yamaha FZ",
    desc: "Sporty and economical city bike.",
    price: 1599,
    img: "https://tse4.mm.bing.net/th/id/OIP.sPh_-mO635V6gkruqDBdtQHaFj?pid=Api&P=0&h=180",
    available: true,
  },
];

const styles = {
  body: {
    fontFamily: "Arial, sans-serif",
    margin: 0,
    backgroundColor: "#f4f4f4",
  },
  header: {
    backgroundColor: "#333",
    color: "white",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  navLink: {
    color: "white",
    margin: "0 10px",
    textDecoration: "none",
  },
  vehicles: {
    padding: "20px",
    textAlign: "center",
  },
  vehicleList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  vehicle: {
    background: "white",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  vehicleImg: {
    maxWidth: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  price: {
    fontWeight: "bold",
    color: "green",
  },
  btnRent: {
    padding: "10px 15px",
    border: "none",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: "blue",
  },
  btnUnavailable: {
    padding: "10px 15px",
    border: "none",
    color: "white",
    borderRadius: "5px",
    cursor: "not-allowed",
    backgroundColor: "gray",
  },
  modal: {
    display: "flex",
    position: "fixed",
    zIndex: 999,
    left: 0,
    top: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
    position: "relative",
  },
  close: {
    position: "absolute",
    top: "10px",
    right: "15px",
    fontSize: "20px",
    cursor: "pointer",
  },
  input: {
    width: "100%",
    padding: "8px",
    margin: "5px 0",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  btnConfirm: {
    background: "green",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    width: "100%",
    cursor: "pointer",
  },
};

function VehicleRental() {
  const [vehicles, setVehicles] = useState(vehiclesData);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVehicleIndex, setSelectedVehicleIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    days: "",
  });

  const openModal = (index) => {
    setSelectedVehicleIndex(index);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setFormData({ name: "", email: "", phone: "", days: "" });
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedVehicleIndex !== null) {
      setVehicles((prevVehicles) => {
        const newVehicles = [...prevVehicles];
        newVehicles[selectedVehicleIndex].available = false;
        return newVehicles;
      });
      closeModal();
    }
  };

  return (
    <div style={styles.body}>
      <header style={styles.header}>
        <h1 style={{ margin: 0, fontSize: "24px" }}>Vehicle Rental</h1>
        <nav>
          {[
            { href: "home.html", label: "Home" },
            { href: "vehicles.html", label: "Vehicles" },
            { href: "howitworks.html", label: "How It Works" },
            { href: "forowners.html", label: "For Owners" },
            { href: "contact.html", label: "Contact" },
            { href: "listurvehicles.html", label: "List Your Vehicle" },
            { href: "signup.html", label: "Sign Up" },
          ].map(({ href, label }) => (
            <a key={label} href={href} style={styles.navLink}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="vehicles" style={styles.vehicles}>
        <h2>🚗 Available Vehicles</h2>
        <div style={styles.vehicleList}>
          {vehicles.map((v, index) => (
            <div key={index} style={styles.vehicle}>
              <img src={v.img} alt={v.name} style={styles.vehicleImg} />
              <h3>{v.name}</h3>
              <p>{v.desc}</p>
              <p style={styles.price}>₹{v.price} / day</p>
              <button
                style={v.available ? styles.btnRent : styles.btnUnavailable}
                disabled={!v.available}
                onClick={() => v.available && openModal(index)}
              >
                {v.available ? "Rent Now" : "Unavailable"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {modalOpen && (
        <div style={styles.modal} onClick={closeModal}>
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <span style={styles.close} onClick={closeModal} aria-label="Close">
              &times;
            </span>
            <h2>Rent Vehicle</h2>
            <form onSubmit={handleSubmit} id="rentalForm">
              <input
                type="text"
                id="name"
                placeholder="Name"
                required
                value={formData.name}
                onChange={handleChange}
                style={styles.input}
              />
              <input
                type="email"
                id="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
              />
              <input
                type="tel"
                id="phone"
                placeholder="Phone"
                required
                value={formData.phone}
                onChange={handleChange}
                style={styles.input}
              />
              <input
                type="number"
                id="days"
                placeholder="Rental Days"
                required
                min="1"
                value={formData.days}
                onChange={handleChange}
                style={styles.input}
              />
              <button type="submit" style={styles.btnConfirm}>
                Confirm Rental
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default VehicleRental;
