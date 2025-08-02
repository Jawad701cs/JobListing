import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import '../Styles/AddMember.css';
 

function AddMember() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post('http://localhost:5000/jobs', data);
      alert('Job added successfully!');
      reset();
    } catch (error) {
      console.error(error);
      alert('Submission failed.');
    }
  };

  return (
    <div className="form-container">
      <h2>Add Job</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Job Title</label>
          <input
            type="text"
            {...register('title', { required: 'Job Title is required' })}
          required/>
          {errors.title && <p className="error">{errors.title.message}</p>}
        </div>

        <div className="form-group">
          <label>Company Name</label>
          <input
            type="text"
            {...register('company', { required: 'Company Name is required' })}
          required/>
          {errors.company && <p className="error">{errors.company.message}</p>}
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            {...register('location', { required: 'Location is required' })}
          required/>
          {errors.location && <p className="error">{errors.location.message}</p>}
        </div>

        <div className="form-group">
          <label>Job Type</label>
          <select {...register('type', { required: 'Job Type is required' })}>
            <option value="">Select Type</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Remote">Remote</option>
            <option value="Internship">Internship</option>
          </select>
          {errors.type && <p className="error">{errors.type.message}</p>}
        </div>

        <div className="form-group">
          <label>Posting Date</label>
          <input
            type="date"
            {...register('date', { required: 'Date is required' })}
          />
          {errors.date && <p className="error">{errors.date.message}</p>}
        </div>

        <div className="form-group">
          <label>Keywords</label>
          <input
            type="text"
            placeholder="e.g. React, Remote, Entry-level"
            {...register('keywords')}
          />
           
        </div>


        <button type="submit" className="submit-btn">Submit</button>

      </form>
    </div>
  );
}

export default AddMember;
