import React, { useEffect, useState } from "react";
import axios from "axios";
import "./styles.css";
import bloodDonor from "./assets/bloodbank.png";
import bloodbank1 from "./assets/bloodbank1.png";
import bloodbank2 from "./assets/bloodbank2.png";

function App() {
  const [donors, setDonors] = useState([]);
  const [name, setName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [showLanding, setShowLanding] = useState(true);

  // modal state
  const [modalContent, setModalContent] = useState(null);

  // search state
  const [searchGroup, setSearchGroup] = useState("");
  const [found, setFound] = useState(null);

  const API_URL = "http://localhost:8081/api/donors";

  useEffect(() => {
    if (!showLanding) {
      fetchDonors();
    }
  }, [showLanding]);

  const fetchDonors = () => {
    axios
      .get(API_URL)
      .then((res) => setDonors(res.data))
      .catch((err) => console.log(err));
  };

  const handleAddDonor = () => {
    if (!name || !bloodGroup) return;
    axios.post(API_URL, { name, bloodGroup }).then(() => {
      setName("");
      setBloodGroup("");
      fetchDonors();
    });
  };

  // handle search
  const handleSearch = () => {
    if (!searchGroup) return;
    const match = donors.some(
      (d) => d.bloodGroup.toLowerCase() === searchGroup.toLowerCase()
    );
    setFound(match);
  };

  // content for modal
  const benefitDetails = {
    "Save Lives":
      "Every donation can save up to 3 lives by helping accident victims, surgery patients, and those with critical illnesses.",
    "Boost Health":
      "Donating blood can reduce harmful iron stores, lower cancer risk, and improve cardiovascular health.",
    "Community Impact":
      "Your donation supports hospitals, blood banks, and ensures communities never face shortages.",
    "Free Health Check-up":
      "Donors get a mini health check-up (blood pressure, hemoglobin, infections) absolutely free."
  };

  // --- Landing Page ---
  if (showLanding) {
    return (
      <div>
        {/* Hero Section */}
        <div className="hero">
          <img
            src={bloodbank1}
            alt="Blood Donation Awareness"
            style={{ width: "500px", marginBottom: "20px" }}
          />
          <h1>Be Someone’s Hero – Donate Blood, Save Lives</h1>
          <p>
            Every drop of blood you donate can give someone another chance at
            life.
          </p>
          <button className="btn" onClick={() => setShowLanding(false)}>
            Become a Donor
          </button>
        </div>

        {/* Why Donate Section */}
        <div className="section">
          <h2>Why Donate Blood?</h2>
          <img
            src={bloodbank2}
            alt="Why Donate"
            style={{
              width: "100px",
              marginBottom: "10px",
              borderRadius: "10px"
            }}
          />
          <div className="benefits">
            {Object.keys(benefitDetails).map((benefit) => (
              <div
                key={benefit}
                className="card clickable"
                onClick={() =>
                  setModalContent({ title: benefit, text: benefitDetails[benefit] })
                }
              >
                <h3>{benefit}</h3>
                <p>{benefitDetails[benefit].substring(0, 40)}...</p>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        {modalContent && (
          <div className="modal">
            <div className="modal-content">
              <h2>{modalContent.title}</h2>
              <p>{modalContent.text}</p>
              <button onClick={() => setModalContent(null)}>Close</button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="footer">
          <marquee
            behavior="scroll"
            direction="left"
            scrollamount="6"
            className="quote-scroll"
          >
            "❤️ Donate blood, and be the reason for someone’s heartbeat."
          </marquee>
          <p>© 2025 Blood Bank | Donate Blood, Save Life</p>
        </div>
      </div>
    );
  }

  return (
  <div className="container">
    {/* Top Bar */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Bigger Logo (top-left) */}
      <img
        src={bloodDonor}
        alt="Small Logo"
        style={{ width: "70px", height: "70px", objectFit: "contain" }}
      />

      {/* Smaller Back to Home button (top-right) */}
      <button
        className="btn"
        onClick={() => setShowLanding(true)}
        style={{
          padding: "6px 14px",
          fontSize: "14px",
          borderRadius: "15px",
        }}
      >
        ⬅ Back to Home
      </button>
    </div>

    <h1>Blood Bank Donors</h1>
    <div className="quote">"Donate blood, save a life!"</div>

    <div className="form">
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Blood Group"
        value={bloodGroup}
        onChange={(e) => setBloodGroup(e.target.value)}
      />
      <button onClick={handleAddDonor}>Add Donor</button>
    </div>

    {/* Search for Blood Group */}
    <div className="form">
      <input
        placeholder="Search Blood Group"
        value={searchGroup}
        onChange={(e) => setSearchGroup(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      {found !== null && (
        <p>{found ? "Yes, donor found!" : "No donor found."}</p>
      )}
    </div>

    <h2>All Donors</h2>
    <ul>
      {donors.map((d) => (
        <li key={d.id}>
          {d.name} - {d.bloodGroup}
        </li>
      ))}
    </ul>
  </div>
);


}

export default App;
