import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://localhost:5000/api/news')
            .then(res => {
                setNews(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const featured = news[0];
    const latest = news.slice(1);

    if (loading) return <div className="container" style={{padding: '50px 0'}}>Loading news...</div>;

    return (
        <main className="container">
            <div className="main-grid">
                <div className="main-content">
                    {/* Featured Headline */}
                    {featured && (
                        <section className="featured-article">
                            <Link to={`/news/${featured.id}`}>
                                <img loading="lazy" src={featured.image_url || "https://images.unsplash.com/photo-1585829365234-781fcddec458?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"} alt="Featured News" />
                                <div className="featured-content">
                                    <span className="card-category" style={{ color: '#fff' }}>{featured.category}</span>
                                    <h2>{featured.title}</h2>
                                    <p>{featured.content.substring(0, 150)}...</p>
                                </div>
                            </Link>
                        </section>
                    )}

                    {/* Latest News Grid */}
                    <section>
                        <h3 className="sidebar-title">Latest News</h3>
                        <div className="article-grid">
                            {latest.length > 0 ? latest.map(item => (
                                <div className="card" key={item.id}>
                                    <Link to={`/news/${item.id}`}>
                                        <img loading="lazy" src={item.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=60"} alt="News Image" className="card-img" />
                                        <div className="card-body">
                                            <span className="card-category">{item.category}</span>
                                            <h4 className="card-title">{item.title}</h4>
                                            <p className="card-text">{item.content.substring(0, 100)}...</p>
                                            <span className="read-more">Read More <ArrowRight size={14} style={{display: 'inline', marginLeft: '5px'}} /></span>
                                        </div>
                                    </Link>
                                </div>
                            )) : <p>No news available.</p>}
                        </div>
                    </section>
                </div>

                <aside className="sidebar">
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">Trending Now</h3>
                        {news.slice(0, 3).map(item => (
                            <div className="trending-item" key={item.id}>
                                <img loading="lazy" src={item.image_url || "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=60"} alt="Trending" />
                                <div className="trending-content">
                                    <h4><Link to={`/news/${item.id}`}>{item.title}</Link></h4>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="sidebar-section">
                        <h3 className="sidebar-title">Categories</h3>
                        <ul className="categories-list">
                            <li><Link to="/category/world">World</Link></li>
                            <li><Link to="/category/politics">Politics</Link></li>
                            <li><Link to="/category/technology">Technology</Link></li>
                            <li><Link to="/category/sports">Sports</Link></li>
                            <li><Link to="/category/entertainment">Entertainment</Link></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default Home;
