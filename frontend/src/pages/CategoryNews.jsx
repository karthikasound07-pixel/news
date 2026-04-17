import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowRight } from 'lucide-react';

const CategoryNews = () => {
    const { name } = useParams();
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        axios.get(`http://localhost:5000/api/news?category=${name}`)
            .then(res => {
                setNews(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [name]);

    if (loading) return <div className="container" style={{padding: '50px 0'}}>Loading {name} news...</div>;

    return (
        <main className="container" style={{padding: '40px 20px'}}>
            <h1 className="sidebar-title" style={{textTransform: 'capitalize'}}>{name} News</h1>
            <div className="article-grid" style={{marginTop: '30px'}}>
                {news.length > 0 ? news.map(item => (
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
                )) : <p>No news available in this category.</p>}
            </div>
        </main>
    );
};

export default CategoryNews;
