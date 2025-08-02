import React, { useEffect, useState } from 'react'
import '../Styles/Main.css'
 

function Main({ sortoption , filter}) {
  const [jobs, setJobs] = useState([]);
  const [editingJobId, setEditingJobId] = useState(null);
  const [formData, setFormData] = useState({});
  
  const fetchJobs = () => {
    fetch('http://localhost:5000/jobs')
      .then(response => response.json())
      .then(data => setJobs(data))
      .catch(err => console.error('Error fetching jobs:', err));

  };

  const sortedJobs = [...jobs].sort((a, b) => {
    if (sortoption === 'title') {
      return a.title.localeCompare(b.title);
    } else if (sortoption === 'company') {
      return a.company.localeCompare(b.company);
    } else if (sortoption === 'date') {
      return new Date(b.date) - new Date(a.date);
    }
    return 0;
  });

  const filterjob = jobs.filter((job)=>{
    const f = filter;
    console.log(f)
    return(
         job.location.includes(f) ||
         job.type.includes(f) ||
         job.keywords.includes(f)
    )

  })

  useEffect(() => {
    fetchJobs();
  }, []);

  const deleteJob = (id) => {
    fetch(`http://localhost:5000/jobs/${id}`, {
      method: 'DELETE',
    })
      .then(response => {
        if (response.ok) {
          fetchJobs();
        } else {
          console.error('Failed to delete job');
        }
      })
      .catch(err => console.error('Error deleting job:', err));
  };

  const startEditing = (job) => {
    setEditingJobId(job.id);
    setFormData({ ...job });
  };

  const cancelEdit = () => {
    setEditingJobId(null);
    setFormData({});
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const updateJob = (e) => {
    e.preventDefault();
    fetch(`http://localhost:5000/jobs/${editingJobId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(response => {
        if (response.ok) {
          fetchJobs();
          setEditingJobId(null);
        } else {
          console.error('Failed to update job');
        }
      })
      .catch(err => console.error('Error updating job:', err));
  };

  const displayedJobs = filter.length > 0 ? filterjob : sortedJobs;

  return (
    <div className="container">
      <h1 className="heading">Job Listings</h1>

      <div className="grid">
        {jobs.length === 0 ? (
          <p className="card-info">No jobs found.</p>
        ) : (
           displayedJobs.map((job) => (
            <div key={job.id} className="card">
              {editingJobId === job.id ? (
                <form onSubmit={updateJob}>
                  <input name="title" value={formData.title} onChange={handleChange} />
                  <input name="company" value={formData.company} onChange={handleChange} />
                  <input name="location" value={formData.location} onChange={handleChange} />
                  <input name="type" value={formData.type} onChange={handleChange} />
                  <input name="date" value={formData.date} onChange={handleChange} />
                  <input name="keywords" value={formData.keywords} onChange={handleChange} />
                  <div className="card-buttons">
                    <button type="submit">Save</button>
                    <button type="button" onClick={cancelEdit}>Cancel</button>
                  </div>
                </form>
              ) : (
                <div className='formDiv'>
                  <h2 className="card-title">{job.title}</h2>
                  <p className="card-info"><strong>Company:</strong> {job.company}</p>
                  <p className="card-info"><strong>Location:</strong> {job.location}</p>
                  <p className="card-info"><strong>Type:</strong> {job.type}</p>
                  <p className="card-date">Posted on: {job.date}</p>
                  <p className="card-tags">Tags: {job.keywords}</p>
                  <div className="card-buttons">
                    <button onClick={() => startEditing(job)}>Edit</button>
                    <button onClick={() => deleteJob(job.id)}>Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Main;
