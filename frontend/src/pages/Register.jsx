import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(name, email, password);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register');
        }
    };

    return (
        <div className="container" style={{maxWidth: '500px', padding: '60px 20px'}}>
            <div className="contact-form">
                <h2 className="text-center">Create Account</h2>
                {error && <p className="error-message" style={{display: 'block', textAlign: 'center'}}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="btn" style={{width: '100%'}}>Register</button>
                </form>
                <p style={{marginTop: '20px', textAlign: 'center'}}>
                    Already have an account? <Link to="/login" style={{color: 'var(--primary-color)'}}>Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
