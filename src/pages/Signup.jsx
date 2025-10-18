import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: '',
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'radio' ? e.target.id : value,
    });
  };

  const handleSubmit = () => {
    const { name, email, password } = formData;

    if (name && email && password) {
      localStorage.setItem('user', JSON.stringify(formData));
      navigate('/login');
    } else {
      alert('Please fill in Full Name, Email and Password.');
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-sm p-4 w-100" style={{ maxWidth: '400px' }}>
        <h4 className="mb-4 text-center">
          Create your <strong>PopX</strong> account
        </h4>

        <div className="mb-3">
          <label className="form-label text-primary">Full Name *</label>
          <input
            type="text"
            className="form-control"
            placeholder="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-primary">Phone Number *</label>
          <input
            type="text"
            className="form-control"
            placeholder="Phone number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-primary">Email Address *</label>
          <input
            type="email"
            className="form-control"
            placeholder="Email address"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-primary">Password *</label>
          <input
            type="password"
            className="form-control"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-primary">Company Name *</label>
          <input
            type="text"
            className="form-control"
            placeholder="Company name"
            name="company"
            value={formData.company}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-primary d-block">Are you an Agency? *</label>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="agency"
              id="yes"
              checked={formData.agency === 'yes'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="yes">Yes</label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              name="agency"
              id="no"
              checked={formData.agency === 'no'}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="no">No</label>
          </div>
        </div>

        <div className="d-grid mb-3">
          <button className="btn btn-primary" onClick={handleSubmit}>
            Create Account
          </button>
        </div>

        <button
          className="btn btn-light text-primary w-100"
          onClick={() => navigate('/login')}
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  );
};

export default Signup;
