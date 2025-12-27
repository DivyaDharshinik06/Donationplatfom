import React from 'react';

function About() {
  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>About Us</h1>
      <div className="card">
        <h2>Our Mission</h2>
        <p>We connect generous donors with meaningful causes to create positive change in the world.</p>
      </div>
      <div className="card">
        <h2>Our Impact</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#da70d6' }}>$2M+</h3>
            <p>Raised</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#ff69b4' }}>10K+</h3>
            <p>Donors</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#ba55d3' }}>50+</h3>
            <p>Projects</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;