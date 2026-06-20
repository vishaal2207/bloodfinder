import React, { useState, useEffect } from 'react';
import API from '../services/api';

function BloodRequests() {
  const [requests, setRequests] = useState([]);
  const [patientName, setPatientName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [hospital, setHospital] = useState('');
  const [requiredDate, setRequiredDate] = useState('');
  const [status, setStatus] = useState('PENDING');
  const [userId, setUserId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchRequests = async () => {
    try {
      const response = await API.get('/requests');
      setRequests(response.data);
    } catch (err) {
      setError('Failed to fetch blood requests from server.');
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const payload = {
      patientName,
      bloodGroup,
      city,
      hospital,
      requiredDate,
      status,
      user: userId ? { id: parseInt(userId) } : null,
    };

    try {
      await API.post('/requests', payload);
      setSuccess('Blood request created successfully!');
      setPatientName('');
      setBloodGroup('');
      setCity('');
      setHospital('');
      setRequiredDate('');
      setStatus('PENDING');
      setUserId('');
      fetchRequests();
    } catch (err) {
      setError(
        err.response?.data?.message || 
        err.response?.data || 
        'Failed to create request. Please check if User ID is valid.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blood request?')) return;
    setError('');
    setSuccess('');

    try {
      await API.delete(`/requests/${id}`);
      setSuccess('Blood request deleted successfully!');
      fetchRequests();
    } catch (err) {
      setError('Failed to delete blood request.');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="fw-bold text-danger mb-4">Manage Blood Requests</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="row g-4 mb-5">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 position-sticky" style={{ top: '20px' }}>
            <div className="card-body p-4">
              <h4 className="fw-bold text-danger mb-3">Create Request</h4>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Patient Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Blood Group</label>
                  <select
                    className="form-select"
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

                <div className="mb-3">
                  <label className="form-label fw-semibold">City</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Mumbai"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Hospital</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. City Hospital"
                    value={hospital}
                    onChange={(e) => setHospital(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Required Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={requiredDate}
                    onChange={(e) => setRequiredDate(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Status</label>
                  <select
                    className="form-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="FULFILLED">Fulfilled</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Associated User ID</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter User ID (Optional)"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-danger w-100 fw-bold" disabled={loading}>
                  {loading ? 'Creating...' : 'Submit Request'}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h4 className="fw-bold text-dark mb-3">Active Requests</h4>
              {requests.length === 0 ? (
                <p className="text-muted text-center py-4">No active blood requests found.</p>
              ) : (
                <div className="row g-3">
                  {requests.map((req) => (
                    <div className="col-md-6" key={req.id}>
                      <div className="card border shadow-none h-100">
                        <div className="card-body p-3 d-flex flex-column justify-content-between">
                          <div>
                            <div className="d-flex justify-content-between align-items-start mb-2">
                              <h5 className="fw-bold text-dark mb-0">{req.patientName}</h5>
                              <span className="badge bg-danger">{req.bloodGroup}</span>
                            </div>
                            <p className="card-text mb-1 small">
                              <strong>Hospital:</strong> {req.hospital}
                            </p>
                            <p className="card-text mb-1 small">
                              <strong>City:</strong> {req.city}
                            </p>
                            <p className="card-text mb-1 small">
                              <strong>Required Date:</strong> {req.requiredDate}
                            </p>
                            <p className="card-text mb-2 small">
                              <strong>Status:</strong>{' '}
                              <span
                                className={`badge ${
                                  req.status === 'FULFILLED'
                                    ? 'bg-success'
                                    : req.status === 'APPROVED'
                                    ? 'bg-primary'
                                    : 'bg-warning text-dark'
                                }`}
                              >
                                {req.status}
                              </span>
                            </p>
                            {req.user && (
                              <p className="card-text mb-0 text-muted small">
                                <strong>Requested By:</strong> {req.user.name} (ID: {req.user.id})
                              </p>
                            )}
                          </div>
                          <div className="d-flex justify-content-end mt-3 border-top pt-2">
                            <button
                              onClick={() => handleDelete(req.id)}
                              className="btn btn-outline-danger btn-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BloodRequests;
