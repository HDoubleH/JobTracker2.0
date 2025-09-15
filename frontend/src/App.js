import React, { useState, useEffect } from 'react';

function App() {
  const [jobs, setJobs] = useState([]);
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    notes: ''
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await fetch('/api/jobs');
      const data = await response.json();
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setFormData({ company: '', position: '', status: 'Applied', notes: '' });
        fetchJobs();
      }
    } catch (error) {
      console.error('Error adding job:', error);
    }
  };

  const deleteJob = async (jobId) => {
    try {
      const response = await fetch(`/api/jobs/${jobId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        fetchJobs();
      }
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container">
      <h1>Job Tracker</h1>
      
      <div className="job-form">
        <h2>Add New Job Application</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Company:</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Position:</label>
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Status:</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="Applied">Applied</option>
              <option value="Interviewing">Interviewing</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Notes:</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
          
          <button type="submit">Add Job</button>
        </form>
      </div>

      <div className="job-list">
        <h2>Job Applications ({jobs.length})</h2>
        {jobs.length === 0 ? (
          <p style={{ padding: '20px' }}>No job applications yet. Add one above!</p>
        ) : (
          jobs.map(job => (
            <div key={job.id} className="job-item">
              <h3>{job.position} at {job.company}</h3>
              <p className={`status-${job.status.toLowerCase()}`}>
                Status: {job.status}
              </p>
              <p>Applied: {new Date(job.date_applied).toLocaleDateString()}</p>
              {job.notes && <p>Notes: {job.notes}</p>}
              <button 
                className="delete" 
                onClick={() => deleteJob(job.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;