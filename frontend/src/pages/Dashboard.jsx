import { useAuth } from '../context/AuthContext';
import { Navigate, Link } from 'react-router-dom';
import { User, Mail, Shield, Settings } from 'lucide-react';

const Dashboard = () => {
    const { user, loading } = useAuth();

    if (loading) return <div className="container" style={{padding: '50px 0'}}>Loading profile...</div>;
    if (!user) return <Navigate to="/login" />;

    return (
        <main className="container" style={{padding: '40px 20px'}}>
            <h1 className="sidebar-title">User Dashboard</h1>
            <div className="main-grid">
                <div className="main-content">
                    <div className="contact-form">
                        <h3>Welcome back, {user.name}!</h3>
                        <p style={{marginTop: '10px', color: 'var(--text-muted)'}}>Manage your profile and viewed articles here.</p>

                        <div style={{marginTop: '30px', display: 'grid', gap: '20px'}}>
                            <div style={{display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)'}}>
                                <User size={24} color="var(--primary-color)" />
                                <div>
                                    <strong style={{display: 'block'}}>Full Name</strong>
                                    <span>{user.name}</span>
                                </div>
                            </div>
                            <div style={{display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)'}}>
                                <Mail size={24} color="var(--primary-color)" />
                                <div>
                                    <strong style={{display: 'block'}}>Email Address</strong>
                                    <span>{user.email}</span>
                                </div>
                            </div>
                            <div style={{display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)'}}>
                                <Shield size={24} color="var(--primary-color)" />
                                <div>
                                    <strong style={{display: 'block'}}>Account Role</strong>
                                    <span style={{textTransform: 'capitalize'}}>{user.role}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <aside className="sidebar">
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">Quick Actions</h3>
                        <ul className="categories-list">
                            <li><Link to="/"><Settings size={14} /> Edit Profile</Link></li>
                            <li><Link to="/"><Settings size={14} /> Notification Settings</Link></li>
                            <li><Link to="/"><Settings size={14} /> Privacy Policy</Link></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default Dashboard;
