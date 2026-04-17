import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { Plus, Trash2, Edit, Save, X } from 'lucide-react';

const AdminPanel = () => {
    const { user, loading: authLoading } = useAuth();
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentArticle, setCurrentArticle] = useState({ title: '', content: '', category: 'world', image_url: '' });

    useEffect(() => {
        if (user && user.role === 'admin') {
            fetchNews();
        }
    }, [user]);

    const fetchNews = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/news');
            setNews(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            if (currentArticle.id) {
                await axios.put(`http://localhost:5000/api/news/${currentArticle.id}`, currentArticle, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post('http://localhost:5000/api/news', currentArticle, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            setIsEditing(false);
            setCurrentArticle({ title: '', content: '', category: 'world', image_url: '' });
            fetchNews();
        } catch (err) {
            console.error(err);
            alert('Failed to save article.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this article?')) return;
        const token = localStorage.getItem('token');
        try {
            await axios.delete(`http://localhost:5000/api/news/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchNews();
        } catch (err) {
            console.error(err);
            alert('Failed to delete article.');
        }
    };

    if (authLoading) return <div className="container" style={{padding: '50px 0'}}>Verifying admin access...</div>;
    if (!user || user.role !== 'admin') return <Navigate to="/" />;

    return (
        <main className="container" style={{padding: '40px 20px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px'}}>
                <h1 className="sidebar-title" style={{marginBottom: 0}}>Admin Panel</h1>
                {!isEditing && (
                    <button className="btn" onClick={() => { setIsEditing(true); setCurrentArticle({ title: '', content: '', category: 'world', image_url: '' }); }}>
                        <Plus size={18} /> Add News
                    </button>
                )}
            </div>

            {isEditing && (
                <div className="contact-form" style={{marginBottom: '40px'}}>
                    <h3>{currentArticle.id ? 'Edit Article' : 'Add New Article'}</h3>
                    <form onSubmit={handleSave}>
                        <div className="form-group">
                            <label>Title</label>
                            <input type="text" value={currentArticle.title} onChange={e => setCurrentArticle({...currentArticle, title: e.target.value})} required />
                        </div>
                        <div className="form-group">
                            <label>Category</label>
                            <select value={currentArticle.category} onChange={e => setCurrentArticle({...currentArticle, category: e.target.value})} style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-color)'}}>
                                <option value="world">World</option>
                                <option value="politics">Politics</option>
                                <option value="technology">Technology</option>
                                <option value="sports">Sports</option>
                                <option value="entertainment">Entertainment</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Image URL</label>
                            <input type="text" value={currentArticle.image_url} onChange={e => setCurrentArticle({...currentArticle, image_url: e.target.value})} />
                        </div>
                        <div className="form-group">
                            <label>Content</label>
                            <textarea rows="6" value={currentArticle.content} onChange={e => setCurrentArticle({...currentArticle, content: e.target.value})} required></textarea>
                        </div>
                        <div style={{display: 'flex', gap: '10px'}}>
                            <button type="submit" className="btn" style={{display: 'flex', alignItems: 'center', gap: '8px'}}><Save size={18} /> Save</button>
                            <button type="button" className="btn" onClick={() => setIsEditing(false)} style={{backgroundColor: '#555', display: 'flex', alignItems: 'center', gap: '8px'}}><X size={18} /> Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="contact-form">
                <h3>Managed Articles</h3>
                {loading ? <p>Loading articles...</p> : (
                    <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '20px'}}>
                        <thead>
                            <tr style={{borderBottom: '2px solid var(--border-color)', textAlign: 'left'}}>
                                <th style={{padding: '10px'}}>Title</th>
                                <th style={{padding: '10px'}}>Category</th>
                                <th style={{padding: '10px'}}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {news.map(article => (
                                <tr key={article.id} style={{borderBottom: '1px solid var(--border-color)'}}>
                                    <td style={{padding: '10px'}}>{article.title}</td>
                                    <td style={{padding: '10px', textTransform: 'capitalize'}}>{article.category}</td>
                                    <td style={{padding: '10px', display: 'flex', gap: '10px'}}>
                                        <button onClick={() => { setCurrentArticle(article); setIsEditing(true); }} title="Edit" style={{background: 'none', border: 'none', color: 'var(--accent-color)', cursor: 'pointer'}}><Edit size={18} /></button>
                                        <button onClick={() => handleDelete(article.id)} title="Delete" style={{background: 'none', border: 'none', color: 'var(--primary-color)', cursor: 'pointer'}}><Trash2 size={18} /></button>
                                        <button onClick={async () => {
                                            const token = localStorage.getItem('token');
                                            try {
                                                const res = await axios.post(`http://localhost:5000/api/quiz/generate/${article.id}`, {}, {
                                                    headers: { Authorization: `Bearer ${token}` }
                                                });
                                                alert(`Quiz generated! ID: ${res.data.id}`);
                                            } catch(err) { alert('Failed to generate quiz'); }
                                        }} title="Generate Quiz" style={{background: 'none', border: 'none', color: 'green', cursor: 'pointer'}}><Plus size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </main>
    );
};

export default AdminPanel;
