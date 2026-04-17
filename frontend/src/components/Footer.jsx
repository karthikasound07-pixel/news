import { Link } from 'react-router-dom';
import { Share2, Globe, MessageCircle, Play, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-about">
                        <div className="footer-logo">NewsFlash</div>
                        <p>Providing reliable, up-to-the-minute news coverage from across the globe. Your trusted source for information.</p>
                        <div className="social-links">
                            <a href="#"><Share2 size={20} /></a>
                            <a href="#"><Globe size={20} /></a>
                            <a href="#"><MessageCircle size={20} /></a>
                            <a href="#"><Play size={20} /></a>
                        </div>
                    </div>
                    <div className="footer-nav">
                        <h3>Quick Links</h3>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/category/world">Categories</Link></li>
                            <li><Link to="/">Latest News</Link></li>
                        </ul>
                    </div>
                    <div className="footer-categories">
                        <h3>Top Categories</h3>
                        <ul className="footer-links">
                            <li><Link to="/category/world">World News</Link></li>
                            <li><Link to="/category/technology">Tech & Innovation</Link></li>
                            <li><Link to="/category/politics">Political Analysis</Link></li>
                            <li><Link to="/category/sports">Sports Highlights</Link></li>
                        </ul>
                    </div>
                    <div className="footer-contact">
                        <h3>Contact Info</h3>
                        <ul className="footer-links">
                            <li><MapPin size={16} /> 123 News St, Media City</li>
                            <li><Phone size={16} /> +1 (234) 567-890</li>
                            <li><Mail size={16} /> info@newsflash.com</li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    <p>&copy; 2024 NewsFlash. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
