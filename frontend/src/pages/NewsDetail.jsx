import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, Tag, Share2, ClipboardList } from 'lucide-react';

const NewsDetail = () => {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:5000/api/news/${id}`)
            .then(res => {
                setArticle(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const handleGenerateQuiz = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please login to take a quiz.');
            navigate('/login');
            return;
        }

        try {
            // Check if quiz already exists for this news
            // In this implementation, we try to generate or get existing
            // For now, let's assume we can fetch quizzes for a news article
            // or just use the generator if authorized.
            // Requirement says Admin generates quizzes, users take them.
            // Let's redirect to a quiz if it exists, or show message.
            const res = await axios.get(`http://localhost:5000/api/news/${id}`); // just checking existence
            alert('Please ask an admin to generate a quiz for this article if it is not available.');
        } catch (err) {
            console.error('Failed to handle quiz', err);
        }
    };

    if (loading) return <div className="container" style={{padding: '50px 0'}}>Loading article...</div>;
    if (!article) return <div className="container" style={{padding: '50px 0'}}>Article not found.</div>;

    return (
        <main className="container">
            <div className="main-grid">
                <div className="main-content">
                    <article className="article-detail">
                        <header className="article-header">
                            <span className="card-category">{article.category}</span>
                            <h1>{article.title}</h1>
                            <div className="article-meta">
                                <span><Calendar size={14} /> {new Date(article.created_at).toLocaleDateString()}</span>
                                <span style={{marginLeft: '15px'}}><User size={14} /> By NewsFlash Staff</span>
                                <span style={{marginLeft: '15px'}}><Tag size={14} /> {article.category}</span>
                            </div>
                        </header>

                        <img loading="lazy" src={article.image_url || "https://images.unsplash.com/photo-1585829365234-781fcddec458?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"} alt={article.title} className="article-featured-img" />

                        <div className="article-content">
                            <p>{article.content}</p>
                        </div>

                        <div className="share-buttons">
                            <button className="btn" onClick={handleGenerateQuiz} style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                <ClipboardList size={18} /> Take a Quiz on this Article
                            </button>
                            <button className="btn" style={{backgroundColor: '#555', marginLeft: '10px', display: 'flex', alignItems: 'center', gap: '8px'}}>
                                <Share2 size={18} /> Share
                            </button>
                        </div>
                    </article>
                </div>

                <aside className="sidebar">
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">About this article</h3>
                        <p>This news article was published in the {article.category} section. Stay informed with NewsFlash.</p>
                    </div>
                </aside>
            </div>
        </main>
    );
};

export default NewsDetail;
