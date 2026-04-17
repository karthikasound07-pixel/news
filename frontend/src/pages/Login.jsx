import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login');
        }
    };

    return (
        <div className="container" style={{maxWidth: '500px', padding: '60px 20px'}}>
            <div className="contact-form">
                <h2 className="text-center">Login to NewsFlash</h2>
                {error && <p className="error-message" style={{display: 'block', textAlign: 'center'}}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="btn" style={{width: '100%'}}>Login</button>
                </form>
                <p style={{marginTop: '20px', textAlign: 'center'}}>
                    Don't have an account? <Link to="/register" style={{color: 'var(--primary-color)'}}>Register here</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
