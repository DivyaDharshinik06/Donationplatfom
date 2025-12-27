import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/donations/user', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setDonations(data);
      }
    } catch (error) {
      console.error('Error fetching donations:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalDonated = donations.reduce((sum, donation) => sum + donation.amount, 0);
  const donationsByCause = donations.reduce((acc, donation) => {
    acc[donation.cause] = (acc[donation.cause] || 0) + donation.amount;
    return acc;
  }, {});

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Your Donation Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3>Total Donated</h3>
          <p style={{ fontSize: '2rem', color: '#28a745' }}>${totalDonated}</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h3>Total Donations</h3>
          <p style={{ fontSize: '2rem', color: '#007bff' }}>{donations.length}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3>Donations by Cause</h3>
          {Object.entries(donationsByCause).map(([cause, amount]) => (
            <div key={cause} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{cause}</span>
                <span>${amount}</span>
              </div>
              <div style={{ 
                background: '#e9ecef', 
                height: '8px', 
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  background: '#28a745',
                  height: '100%',
                  width: `${(amount / totalDonated) * 100}%`
                }}></div>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Recent Donations</h3>
          {donations.slice(-5).reverse().map((donation) => (
            <div key={donation._id} style={{ 
              padding: '10px', 
              borderBottom: '1px solid #eee',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <div>
                <strong>{donation.cause}</strong>
                <br />
                <small>{new Date(donation.createdAt).toLocaleDateString()}</small>
              </div>
              <div style={{ color: '#28a745', fontWeight: 'bold' }}>
                ${donation.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;