import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle2, XCircle, Trophy } from 'lucide-react';

const MockTest = () => {
    const { id } = useParams();
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState({});
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:5000/api/quiz/${id}`)
            .then(res => {
                setQuiz(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const handleOptionChange = (questionIndex, option) => {
        setAnswers({ ...answers, [questionIndex]: option });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please login to submit your quiz.');
            navigate('/login');
            return;
        }

        try {
            const res = await axios.post('http://localhost:5000/api/quiz/submit', {
                quizId: id,
                answers: Object.values(answers)
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setResult(res.data);
        } catch (err) {
            console.error(err);
            alert('Failed to submit quiz.');
        }
    };

    if (loading) return <div className="container" style={{padding: '50px 0'}}>Loading quiz...</div>;
    if (!quiz) return <div className="container" style={{padding: '50px 0'}}>Quiz not found.</div>;

    if (result) {
        return (
            <div className="container" style={{maxWidth: '800px', padding: '60px 20px'}}>
                <div className="contact-form text-center">
                    <Trophy size={64} color="gold" style={{marginBottom: '20px'}} />
                    <h2>Your Quiz Result</h2>
                    <p style={{fontSize: '1.5rem', margin: '20px 0'}}>Score: <strong>{result.score} / {result.total}</strong></p>

                    <div style={{textAlign: 'left', marginTop: '30px'}}>
                        {result.results.map((res, i) => (
                            <div key={i} style={{marginBottom: '20px', padding: '15px', border: '1px solid var(--border-color)', borderRadius: '8px'}}>
                                <p><strong>Q{i+1}: {res.question}</strong></p>
                                <p style={{display: 'flex', alignItems: 'center', gap: '8px', color: res.isCorrect ? 'green' : 'red'}}>
                                    {res.isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                                    Your Answer: {res.userAnswer}
                                </p>
                                {!res.isCorrect && <p style={{color: 'green', marginLeft: '26px'}}>Correct Answer: {res.correctAnswer}</p>}
                            </div>
                        ))}
                    </div>
                    <button className="btn" onClick={() => navigate('/')} style={{marginTop: '20px'}}>Back to Home</button>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{maxWidth: '800px', padding: '60px 20px'}}>
            <h1 className="sidebar-title">Mock Test</h1>
            <div className="contact-form">
                <form onSubmit={handleSubmit}>
                    {quiz.questions.map((q, qIndex) => (
                        <div key={qIndex} style={{marginBottom: '30px'}}>
                            <h3>{qIndex + 1}. {q.question}</h3>
                            <div style={{marginTop: '15px', display: 'grid', gap: '10px'}}>
                                {q.options.map((opt, oIndex) => (
                                    <label key={oIndex} style={{display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '4px', cursor: 'pointer'}}>
                                        <input
                                            type="radio"
                                            name={`question-${qIndex}`}
                                            value={opt}
                                            onChange={() => handleOptionChange(qIndex, opt)}
                                            required
                                        />
                                        {opt}
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                    <button type="submit" className="btn" style={{width: '100%'}}>Submit Quiz</button>
                </form>
            </div>
        </div>
    );
};

export default MockTest;
