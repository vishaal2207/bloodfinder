import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

function Dashboard() {
  const [donorCount, setDonorCount] = useState(0);
  const [requestCount, setRequestCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const donorsRes = await API.get('/donors');
        const requestsRes = await API.get('/requests');
        setDonorCount(donorsRes.data.length);
        setRequestCount(requestsRes.data.length);
      } catch (err) {
        setError('Could not load overview statistics from server.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container mt-5">
      {error && <div className="alert alert-warning mb-4">{error}</div>}

      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 bg-danger text-light h-100">
            <div className="card-body p-4 d-flex flex-column justify-content-between">
              <div>
                <h3 className="fw-bold">Active Donors</h3>
                {loading ? (
                  <p className="fs-5">Loading statistics...</p>
                ) : (
                  <p className="display-4 fw-bold">{donorCount}</p>
                )}
                <p className="card-text">Registered donors available to save lives.</p>
              </div>
              <div className="mt-4">
                <Link to="/search-donor" className="btn btn-light text-danger fw-bold me-2">
                  Search Donors
                </Link>
                <Link to="/add-donor" className="btn btn-outline-light">
                  Become a Donor
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm border-0 bg-dark text-light h-100">
            <div className="card-body p-4 d-flex flex-column justify-content-between">
              <div>
                <h3 className="fw-bold">Blood Requests</h3>
                {loading ? (
                  <p className="fs-5">Loading statistics...</p>
                ) : (
                  <p className="display-4 fw-bold">{requestCount}</p>
                )}
                <p className="card-text">Pending patient requests awaiting donors.</p>
              </div>
              <div className="mt-4">
                <Link to="/requests" className="btn btn-danger fw-bold">
                  View Requests
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
