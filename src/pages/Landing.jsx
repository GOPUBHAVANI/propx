import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-sm p-4 w-100" style={{ maxWidth: '400px' }}>
        <div className="text-center mb-4">
          <h4>Welcome to <strong>PopX</strong></h4>
          <p className="text-muted mb-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        <div className="d-grid gap-2">
          <button className="btn btn-primary" onClick={() => navigate('/signup')}>
            Create Account
          </button>
          <button className="btn btn-light text-primary border" onClick={() => navigate('/login')}>
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
