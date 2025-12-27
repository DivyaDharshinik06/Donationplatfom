import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#8b008b', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
          Make a Difference Today
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#9370db', marginBottom: '2rem' }}>
          Join thousands of donors making positive change in communities worldwide
        </p>
        <Link to="/donate" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '15px 30px', boxShadow: '0 4px 15px rgba(255, 105, 180, 0.4)' }}>
          Donate Now
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <Link to="/donate/health" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Health</h3>
          <p>Support medical care for underserved communities</p>
        </Link>
        <Link to="/donate/education" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Education</h3>
          <p>Help provide quality education to children in need</p>
        </Link>
        <Link to="/donate/environment" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3>Environment</h3>
          <p>Contribute to environmental conservation efforts</p>
        </Link>
      </div>
    </div>
  );
}

export default Home;