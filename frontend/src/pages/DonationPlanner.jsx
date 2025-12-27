import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function DonationPlanner() {
  const [plans, setPlans] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    cause: '',
    amount: '',
    frequency: 'one-time',
    scheduledDate: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/donation-plans', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setPlans(data);
      }
    } catch (error) {
      console.error('Error fetching plans:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://localhost:5000/api/donation-plans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          amount: parseFloat(formData.amount)
        })
      });

      if (response.ok) {
        alert('Donation plan created successfully!');
        setShowForm(false);
        setFormData({ cause: '', amount: '', frequency: 'one-time', scheduledDate: '' });
        fetchPlans();
      }
    } catch (error) {
      alert('Error creating donation plan');
    }
  };

  const deletePlan = async (planId) => {
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`http://localhost:5000/api/donation-plans/${planId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchPlans();
      }
    } catch (error) {
      console.error('Error deleting plan:', error);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Donation Planner</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : 'Create New Plan'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3>Schedule a Donation</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Cause</label>
                <select
                  value={formData.cause}
                  onChange={(e) => setFormData({...formData, cause: e.target.value})}
                  required
                  style={{ width: '100%', padding: '10px', marginTop: '5px' }}
                >
                  <option value="">Select a cause</option>
                  <option value="Health & Medical Care">Health & Medical Care</option>
                  <option value="Education">Education</option>
                  <option value="Environment">Environment</option>
                </select>
              </div>
              <div>
                <label>Amount ($)</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  required
                  min="1"
                  style={{ width: '100%', padding: '10px', marginTop: '5px' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label>Frequency</label>
                <select
                  value={formData.frequency}
                  onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                  style={{ width: '100%', padding: '10px', marginTop: '5px' }}
                >
                  <option value="one-time">One Time</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
              <div>
                <label>Scheduled Date</label>
                <input
                  type="date"
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData({...formData, scheduledDate: e.target.value})}
                  required
                  style={{ width: '100%', padding: '10px', marginTop: '5px' }}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              Create Plan
            </button>
          </form>
        </div>
      )}

      <div>
        <h3>Your Donation Plans</h3>
        {plans.length === 0 ? (
          <p>No donation plans yet. Create your first plan above!</p>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {plans.map((plan) => (
              <div key={plan._id} className="card" style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center' 
              }}>
                <div>
                  <h4>{plan.cause}</h4>
                  <p>Amount: ${plan.amount} | Frequency: {plan.frequency}</p>
                  <p>Next: {new Date(plan.nextExecution).toLocaleDateString()}</p>
                  <span style={{ 
                    background: plan.isActive ? '#28a745' : '#dc3545',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '0.8rem'
                  }}>
                    {plan.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <button 
                  onClick={() => deletePlan(plan._id)}
                  style={{ 
                    background: '#dc3545', 
                    color: 'white', 
                    border: 'none', 
                    padding: '8px 16px', 
                    borderRadius: '4px' 
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DonationPlanner;