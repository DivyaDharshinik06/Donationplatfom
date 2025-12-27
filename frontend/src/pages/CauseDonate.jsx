import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function CauseDonate() {
  const { cause } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    amount: '',
    donorName: '',
    donorEmail: ''
  });

  const causeInfo = {
    health: {
      title: 'Health & Medical Care',
      description: 'Support medical care and health programs for underserved communities',
      image: '🏥'
    },
    education: {
      title: 'Education',
      description: 'Help provide quality education and learning resources to children in need',
      image: '📚'
    },
    environment: {
      title: 'Environment',
      description: 'Contribute to environmental conservation and sustainability efforts',
      image: '🌱'
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login to make a donation');
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/donations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          cause: causeInfo[cause]?.title || cause,
          amount: parseFloat(formData.amount)
        })
      });

      if (response.ok) {
        alert('Donation successful! Thank you for your contribution.');
        navigate('/dashboard');
      } else {
        alert('Donation failed. Please try again.');
      }
    } catch (error) {
      alert('Error processing donation');
    }
  };

  const currentCause = causeInfo[cause] || { title: cause, description: '', image: '💝' };

  return (
    <div className="container" style={{ padding: '2rem 0', maxWidth: '600px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{currentCause.image}</div>
        <h1>{currentCause.title}</h1>
        <p style={{ color: '#666', fontSize: '1.1rem' }}>{currentCause.description}</p>
      </div>

      <form onSubmit={handleSubmit} style={{ background: '#f9f9f9', padding: '2rem', borderRadius: '8px' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Make Your Donation</h3>
        
        <div style={{ marginBottom: '1rem' }}>
          <label>Donation Amount ($)</label>
          <input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            required
            min="1"
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label>Your Name</label>
          <input
            type="text"
            value={formData.donorName}
            onChange={(e) => setFormData({...formData, donorName: e.target.value})}
            required
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label>Email Address</label>
          <input
            type="email"
            value={formData.donorEmail}
            onChange={(e) => setFormData({...formData, donorEmail: e.target.value})}
            required
            style={{ width: '100%', padding: '10px', marginTop: '5px' }}
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
          Donate ${formData.amount || '0'}
        </button>
      </form>
    </div>
  );
}

export default CauseDonate;