import React, { useState } from 'react';
import API from '../services/api';

function SearchDonor() {
  const [searchType, setSearchType] = useState('combined');
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [availability, setAvailability] = useState('true');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setSearched(true);
    setResults([]);

    try {
      let url = '';
      if (searchType === 'bloodGroup') {
        if (!bloodGroup) {
          setError('Please select a blood group.');
          setLoading(false);
          return;
        }
        url = `/donors/search/blood-group/${bloodGroup}`;
      } else if (searchType === 'city') {
        if (!city.trim()) {
          setError('Please enter a city.');
          setLoading(false);
          return;
        }
        url = `/donors/search/city/${encodeURIComponent(city.trim())}`;
      } else if (searchType === 'availability') {
        url = `/donors/search/availability/${availability}`;
      } else if (searchType === 'combined') {
        const params = [];
        if (bloodGroup) params.push(`bloodGroup=${bloodGroup}`);
        if (city.trim()) params.push(`city=${encodeURIComponent(city.trim())}`);
        url = `/donors/search?${params.join('&')}`;
      }

      const response = await API.get(url);
      setResults(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error occurred while performing search.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-4">
          <h2 className="card-title fw-bold text-danger mb-4">Search Donors</h2>
          
          <form onSubmit={handleSearch}>
            <div className="row g-3 align-items-end">
              <div className="col-md-3">
                <label className="form-label fw-semibold">Search Criteria</label>
                <select
                  className="form-select"
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                >
                  <option value="combined">Blood Group & City (Combined)</option>
                  <option value="bloodGroup">Blood Group Only</option>
                  <option value="city">City Only</option>
                  <option value="availability">Availability Only</option>
                </select>
              </div>

              {(searchType === 'bloodGroup' || searchType === 'combined') && (
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Blood Group</label>
                  <select
                    className="form-select"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    required={searchType === 'bloodGroup'}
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
              )}

              {(searchType === 'city' || searchType === 'combined') && (
                <div className="col-md-3">
                  <label className="form-label fw-semibold">City</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required={searchType === 'city'}
                  />
                </div>
              )}

              {searchType === 'availability' && (
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Availability</label>
                  <select
                    className="form-select"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                  >
                    <option value="true">Available</option>
                    <option value="false">Not Available</option>
                  </select>
                </div>
              )}

              <div className="col-md-3">
                <button type="submit" className="btn btn-danger w-100 fw-bold py-2" disabled={loading}>
                  {loading ? 'Searching...' : 'Search'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm border-0">
        <div className="card-body p-4">
          <h4 className="fw-bold text-dark mb-3">Search Results</h4>
          
          {!searched ? (
            <p className="text-muted text-center py-4">Use the filters above to find donors.</p>
          ) : loading ? (
            <p className="text-center py-4">Fetching donors...</p>
          ) : results.length === 0 ? (
            <div className="alert alert-info text-center py-4 mb-0">
              No matching donors found.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead className="table-danger">
                  <tr>
                    <th>Donor ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Blood Group</th>
                    <th>City</th>
                    <th>Phone</th>
                    <th>Availability</th>
                    <th>Last Donation Date</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((donor) => (
                    <tr key={donor.id}>
                      <td>{donor.id}</td>
                      <td>{donor.user?.name || 'N/A'}</td>
                      <td>{donor.user?.email || 'N/A'}</td>
                      <td>
                        <span className="badge bg-danger">{donor.bloodGroup}</span>
                      </td>
                      <td>{donor.city}</td>
                      <td>{donor.phone}</td>
                      <td>
                        {donor.availability ? (
                          <span className="badge bg-success">Available</span>
                        ) : (
                          <span className="badge bg-secondary">Not Available</span>
                        )}
                      </td>
                      <td>{donor.lastDonationDate || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchDonor;
