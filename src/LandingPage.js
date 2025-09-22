import React from "react";
import "./styles.css"; // you already have this file

function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <h1>Be Someone’s Hero – Donate Blood, Save Lives</h1>
        <p>Every drop of blood you donate can give someone another chance at life.</p>
        <a href="/donor" className="btn">Become a Donor</a>
      </div>

      {/* Why Donate Section */}
      <div className="section">
        <h2>Why Donate Blood?</h2>
        <div className="benefits">
          <div className="card">
            <h3>💖 Save Lives</h3>
            <p>One donation can save up to 3 lives.</p>
          </div>
          <div className="card">
            <h3>🩺 Boost Health</h3>
            <p>Improves heart health & reduces excess iron.</p>
          </div>
          <div className="card">
            <h3>🤝 Community Impact</h3>
            <p>Helps accident victims, cancer patients, and more.</p>
          </div>
          <div className="card">
            <h3>⚡ Free Health Check-up</h3>
            <p>Every donation includes a mini screening.</p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="stats">
        <h2>Did You Know?</h2>
        <p>🩸 Every 2 seconds, someone needs blood.</p>
        <p>🩸 1 unit of blood can save 3 lives.</p>
        <p>🩸 Blood cannot be manufactured – only donated.</p>
      </div>

      {/* Quote */}
      <div className="quote">
        <p>“The blood you donate today could be the reason someone smiles tomorrow.”</p>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>© 2025 Blood Bank | Donate Blood, Save Life</p>
      </div>
    </div>
  );
}

export default LandingPage;
