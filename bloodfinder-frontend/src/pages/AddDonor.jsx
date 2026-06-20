import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

function AddDonor() {
  const [bloodGroup, setBloodGroup] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [availability, setAvailability] = useState(true);
  const [lastDonationDate, setLastDonationDate] = useState('');
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    const payload = {
      bloodGroup,
      phone,
      city,
      availability: Boolean(availability),
      lastDonationDate: lastDonationDate || null,
      user: userId ? { id: parseInt(userId) } : null,
    };

    try {
      await API.post('/donors', payload);
      setMessage('Donor registered successfully!');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || 
        err.response?.data || 
        'Failed to register donor. Please check if User ID exists.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <div className="card shadow-sm border-0 rounded-3">
            <div className="card-body p-5">
              <h2 className="card-title text-center fw-bold text-danger mb-4">
                Register as a Donor
              </h2>
              {error && <div className="alert alert-danger">{error}</div>}
              {message && <div className="alert alert-success">{message}</div>}
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Blood Group</label>
                    <select
                      className="form-select form-select-lg"
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      required
                    >
                      <option value="">Select Blood Group</option>
                      <option value="A-Positive">A-Positive</option>
                      <option value="A-Negative">A-Negative</option>
                      <option value="B-Positive">B-Positive</option>
                      <option value="B-Negative">B-Negative</option>
                      <option value="O-Positive">O-Positive</option>
                      <option value="O-Negative">O-Negative</option>
                      <option value="AB-Positive">AB-Positive</option>
                      <option value="AB-Negative">AB-Negative</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control form-control-lg"
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">City</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="e.g. Mumbai"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Availability</label>
                    <select
                      className="form-select form-select-lg"
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value === 'true')}
                    >
                      <option value="true">Available</option>
                      <option value="false">Not Available</option>
                    </select>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Last Donation Date</label>
                    <input
                      type="date"
                      className="form-control form-control-lg"
                      value={lastDonationDate}
                      onChange={(e) => setLastDonationDate(e.target.value)}
                    />
                  </div>
                  <div className="col-md-6 mb-4">
                    <label className="form-label fw-semibold">Associated User ID</label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      placeholder="Enter User ID (Optional)"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-danger btn-lg w-100 fw-bold"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Register Donor'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddDonor;
