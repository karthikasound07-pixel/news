import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, Menu, X, Search } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const navigate = useNavigate();

    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header>
            <div className="container">
                <div className="top-bar">
                    <Link to="/" className="logo">NewsFlash</Link>
                    <nav className={`main-nav ${isMenuOpen ? 'active' : ''}`} id="main-nav">
                        <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        <Link to="/category/world" onClick={() => setIsMenuOpen(false)}>World</Link>
                        <Link to="/category/politics" onClick={() => setIsMenuOpen(false)}>Politics</Link>
                        <Link to="/category/technology" onClick={() => setIsMenuOpen(false)}>Technology</Link>
                        <Link to="/category/sports" onClick={() => setIsMenuOpen(false)}>Sports</Link>
                        {user ? (
                            <>
                                <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                                <button onClick={handleLogout} className="btn-link">Logout</button>
                            </>
                        ) : (
                            <Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
                        )}
                    </nav>
                    <div className="nav-actions">
                        <div className="search-bar">
                            <input type="text" placeholder="Search..." />
                            <Search size={18} style={{ position: 'absolute', right: '10px', color: 'var(--text-muted)' }} />
                        </div>
                        <button id="theme-toggle" onClick={toggleTheme} title="Toggle Dark Mode">
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <div className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
