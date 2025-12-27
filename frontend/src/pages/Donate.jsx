import React, { useState } from 'react';

function Donate() {
  const [amount, setAmount] = useState('');
  const [cause, setCause] = useState('education');

  const handleDonate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to donate');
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
          amount: parseFloat(amount),
          cause,
          donorName: 'Anonymous',
          donorEmail: 'anonymous@example.com'
        })
      });
      
      if (response.ok) {
        alert(`Thank you for donating $${amount} to ${cause}!`);
        setAmount('');
      } else {
        alert('Donation failed');
      }
    } catch (error) {
      alert('Donation failed');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Make a Donation</h1>
      <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <form onSubmit={handleDonate}>
          <div className="form-group">
            <label>Donation Amount ($)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              required
            />
          </div>
          <div className="form-group">
            <label>Choose a Cause</label>
            <select
              value={cause}
              onChange={(e) => setCause(e.target.value)}
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
            >
              <option value="education">Education</option>
              <option value="healthcare">Healthcare</option>
              <option value="environment">Environment</option>
              <option value="poverty">Poverty Relief</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            {[25, 50, 100, 250].map(preset => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
                style={{ 
                  padding: '10px', 
                  border: '1px solid #007bff', 
                  background: amount == preset ? '#007bff' : 'white',
                  color: amount == preset ? 'white' : '#007bff',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                ${preset}
              </button>
            ))}
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Donate Now
          </button>
        </form>
      </div>
    </div>
  );
}

export default Donate;