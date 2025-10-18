import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AccountSettings = () => {
  const [user, setUser] = useState({ name: '', email: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) setUser(storedUser);
  }, []);

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-sm p-4 w-100" style={{ maxWidth: '500px' }}>
        <h5 className="mb-4">Account Settings</h5>

        {/* Top section: image + name/email */}
        <div className="d-flex align-items-center mb-3">
          <img
            src="https://i.pravatar.cc/100"
            alt="Profile"
            className="rounded-circle me-3"
            width="80"
            height="80"
          />
          <div>
            <h6 className="mb-1">{user.name || 'Marry Doe'}</h6>
            <p className="mb-0 text-muted">{user.email || 'marry@gmail.com'}</p>
          </div>
        </div>

        {/* Description below */}
        <p className="text-muted">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        {/* Footer buttons */}
        <div className="d-flex justify-content-between mt-4">
          <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <button className="btn btn-outline-primary btn-sm" onClick={() => navigate('/')}>
            Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
