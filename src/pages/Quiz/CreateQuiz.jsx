import { useState, useEffect } from 'react';

// API Base URL - Update this to match your backend
const API_BASE_URL = 'http://127.0.0.1:8000';

const CreateQuiz = () => {

    const [quiz, setQuiz] = useState({ 
        title: '', 
        courseId: '', 
        description: '',
        duration: 30,
        maxAttempts: 1,
        questions: [] 
    });
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isInstructorLoggedIn, setIsInstructorLoggedIn] = useState(false);
    const [question, setQuestion] = useState({
        text: '',
        type: 'mcq',
        options: ['', '', '', ''],
        answer: '',
    });
    const [questionError, setQuestionError] = useState('');
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState(false);

    // Check if instructor is logged in when component mounts
    useEffect(() => {
        const token = localStorage.getItem('instructorToken');
        if (!token) {
            setIsInstructorLoggedIn(false);
            setLoading(false);
            return;
        }
        setIsInstructorLoggedIn(true);
        console.log('CreateQuiz component mounted, fetching courses...');
        fetchInstructorCourses();
    }, []);

    const fetchInstructorCourses = async () => {
        try {
            setLoading(true);
            
            // Get instructor token
            const token = localStorage.getItem('instructorToken');
            if (!token) {
                console.error('No instructor token found');
                setLoading(false);
                return;
            }
            
            // Use the instructor-specific endpoint that only returns courses created by this instructor
            const response = await fetch(`${API_BASE_URL}/instructor/courses`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log('Fetched instructor courses:', data);
            
            setCourses(data); // These are only courses created by the current instructor
        } catch (error) {
            console.error('Error fetching instructor courses:', error);
            setCourses([]); // Set empty array on error
        } finally {
            setLoading(false);
        }
    };


    const handleQuestionChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('option')) {
            const idx = parseInt(name.replace('option', ''));
            setQuestion((q) => ({ ...q, options: q.options.map((opt, i) => (i === idx ? value : opt)) }));
        } else {
            setQuestion((q) => ({ ...q, [name]: value }));
        }
    };

    const handleAddQuestion = (e) => {
        e.preventDefault();
        // Validation
        if (!question.text.trim()) {
            setQuestionError('Question text is required.');
            return;
        }
        if (question.type === 'mcq') {
            if (question.options.some((opt) => !opt.trim())) {
                setQuestionError('All MCQ options are required.');
                return;
            }
            if (!question.answer.trim()) {
                setQuestionError('Correct answer is required.');
                return;
            }
            if (!question.options.includes(question.answer)) {
                setQuestionError('Correct answer must match one of the options.');
                return;
            }
        } else if (question.type === 'boolean') {
            if (!question.answer.trim()) {
                setQuestionError('Correct answer is required.');
                return;
            }
            if (!['True', 'False'].includes(question.answer)) {
                setQuestionError('Answer must be True or False.');
                return;
            }
        } else if (question.type === 'fill') {
            if (!question.answer.trim()) {
                setQuestionError('Correct answer is required.');
                return;
            }
        }
        setQuiz((qz) => ({ ...qz, questions: [...qz.questions, question] }));
        setQuestion({ text: '', type: 'mcq', options: ['', '', '', ''], answer: '' });
        setQuestionError('');
    };

    const handleRemoveQuestion = (idx) => {
        setQuiz((qz) => ({ ...qz, questions: qz.questions.filter((_, i) => i !== idx) }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Get instructor token
        const token = localStorage.getItem('instructorToken');
        if (!token) {
            alert('Please login as instructor first');
            return;
        }

        if (!quiz.title.trim()) {
            alert('Quiz title is required!');
            return;
        }
        if (!quiz.courseId) {
            alert('Please select a course!');
            return;
        }
        if (quiz.questions.length === 0) {
            alert('Please add at least one question!');
            return;
        }

        setSaving(true);
        
        try {
            const token = localStorage.getItem('instructorToken');
            
            // First create the quiz
            const quizData = {
                course_id: quiz.courseId,
                title: quiz.title,
                description: quiz.description || null,
                quiz_type: "mcq", // Default type, you can make this dynamic
                duration_minutes: quiz.duration,
                max_attempts: quiz.maxAttempts
            };

            console.log('Creating quiz:', quizData);

            const quizResponse = await fetch(`${API_BASE_URL}/quizzes`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(quizData)
            });

            if (!quizResponse.ok) {
                const errorData = await quizResponse.json();
                throw new Error(`Failed to create quiz: ${errorData.detail || 'Unknown error'}`);
            }

            const quizResult = await quizResponse.json();
            const quizId = quizResult.quiz_id;
            console.log('Quiz created successfully:', quizResult);

            // Then add each question to the quiz
            for (const question of quiz.questions) {
                const questionData = {
                    quiz_id: quizId,
                    text: question.text,
                    options: question.type === 'mcq' ? question.options : null,
                    correct_answer: question.answer,
                    question_type: question.type === 'mcq' ? 'mcq' : 
                                   question.type === 'boolean' ? 'true_false' : 'fill_blanks'
                };

                console.log('Adding question:', questionData);

                const questionResponse = await fetch(`${API_BASE_URL}/questions`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(questionData)
                });

                if (!questionResponse.ok) {
                    const errorData = await questionResponse.json();
                    console.error('Failed to add question:', errorData);
                    // Continue with other questions
                }
            }

            setSuccess(true);
            setQuiz({ 
                title: '', 
                courseId: '', 
                description: '',
                duration: 30,
                maxAttempts: 1,
                questions: [] 
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => setSuccess(false), 2500);

        } catch (error) {
            console.error('Error creating quiz:', error);
            alert(`Error creating quiz: ${error.message}`);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-green-100">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">
                    <span role="img" aria-label="Create Quiz">➕</span> Create New Quiz
                </h2>
                {success && (
                    <div className="mb-6 animate-fade-in p-4 rounded-lg bg-green-100 border border-green-300 text-green-800 text-center font-semibold flex items-center justify-center gap-2 shadow">
                        <span role="img" aria-label="Success">🎉</span> Quiz saved successfully!
                    </div>
                )}
                
                {!isInstructorLoggedIn ? (
                    <div className="text-center">
                        <div className="mb-6 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-lg px-4 py-3 text-center font-semibold shadow">
                            Please login as an instructor to create quizzes.
                        </div>
                        <button 
                            onClick={() => window.location.href = '/instructor'} 
                            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                        >
                            Go to Instructor Login
                        </button>
                    </div>
                ) : (
                    <>
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Select Course <span className="text-red-500">*</span></label>
                        {loading ? (
                            <div className="text-green-700">Loading courses...</div>
                        ) : courses.length === 0 ? (
                            <div className="text-red-700">
                                No courses found. You need to create a course first before creating quizzes.
                                <br />
                                <a href="/create-course" className="text-blue-600 hover:underline mt-2 inline-block">
                                    → Create a new course
                                </a>
                            </div>
                        ) : (
                            <select
                                name="courseId"
                                value={quiz.courseId}
                                onChange={(e) => setQuiz({ ...quiz, courseId: e.target.value })}
                                required
                                className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                disabled={saving}
                            >
                                <option value="">Select a course...</option>
                                {courses.map((course) => (
                                    <option key={course.id || course._id} value={course.id || course._id}>
                                        {course.title}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Quiz Title <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            placeholder="Quiz Title"
                            value={quiz.title}
                            onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
                            required
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                            disabled={saving}
                        />
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Description <span className="text-gray-500">(Optional)</span></label>
                        <textarea
                            placeholder="Quiz Description"
                            value={quiz.description}
                            onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
                            rows="3"
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                            disabled={saving}
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                            <label className="block text-base font-semibold text-green-900 mb-2">Duration (Minutes) <span className="text-red-500">*</span></label>
                            <input
                                type="number"
                                min="1"
                                max="300"
                                value={quiz.duration}
                                onChange={(e) => setQuiz({ ...quiz, duration: parseInt(e.target.value) || 30 })}
                                className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                disabled={saving}
                            />
                        </div>
                        <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                            <label className="block text-base font-semibold text-green-900 mb-2">Max Attempts <span className="text-red-500">*</span></label>
                            <input
                                type="number"
                                min="1"
                                max="10"
                                value={quiz.maxAttempts}
                                onChange={(e) => setQuiz({ ...quiz, maxAttempts: parseInt(e.target.value) || 1 })}
                                className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                disabled={saving}
                            />
                        </div>
                    </div>
                    <div className="w-full flex items-center justify-center">
                        <div className="h-6 w-1 bg-gradient-to-b from-green-300 to-blue-200 rounded-full opacity-60"></div>
                    </div>
                    {/* Add Question Section */}
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <h3 className="text-lg font-semibold text-green-900 mb-3">Add Question</h3>
                        <div className="mb-3">
                            <label className="block text-base font-semibold text-green-900 mb-1">Question <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="text"
                                value={question.text}
                                onChange={handleQuestionChange}
                                className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                placeholder="Type your question..."
                                disabled={saving}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block text-base font-semibold text-green-900 mb-1">Type <span className="text-red-500">*</span></label>
                            <select
                                name="type"
                                value={question.type}
                                onChange={handleQuestionChange}
                                className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                disabled={saving}
                            >
                                <option value="mcq">MCQ</option>
                                <option value="boolean">True/False</option>
                                <option value="fill">Fill in the Blank</option>
                            </select>
                        </div>
                        {question.type === 'mcq' && (
                            <div className="mb-3">
                                <label className="block text-base font-semibold text-green-900 mb-1">Options <span className="text-red-500">*</span></label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {question.options.map((opt, idx) => (
                                        <input
                                            key={idx}
                                            type="text"
                                            name={`option${idx}`}
                                            value={opt}
                                            onChange={handleQuestionChange}
                                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                            placeholder={`Option ${idx + 1}`}
                                            disabled={saving}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                        <div className="mb-3">
                            <label className="block text-base font-semibold text-green-900 mb-1">Correct Answer <span className="text-red-500">*</span></label>
                            {question.type === 'mcq' && (
                                <select
                                    name="answer"
                                    value={question.answer}
                                    onChange={handleQuestionChange}
                                    className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                    disabled={saving}
                                >
                                    <option value="">-- Select Correct Option --</option>
                                    {question.options.map((opt, idx) => (
                                        <option key={idx} value={opt}>{opt ? opt : `Option ${idx + 1}`}</option>
                                    ))}
                                </select>
                            )}
                            {question.type === 'boolean' && (
                                <select
                                    name="answer"
                                    value={question.answer}
                                    onChange={handleQuestionChange}
                                    className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                    disabled={saving}
                                >
                                    <option value="">-- Select --</option>
                                    <option value="True">True</option>
                                    <option value="False">False</option>
                                </select>
                            )}
                            {question.type === 'fill' && (
                                <input
                                    type="text"
                                    name="answer"
                                    value={question.answer}
                                    onChange={handleQuestionChange}
                                    className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                                    placeholder="Type correct answer..."
                                    disabled={saving}
                                />
                            )}
                        </div>
                        {questionError && <div className="text-red-500 text-sm mb-2">{questionError}</div>}
                        <button
                            onClick={handleAddQuestion}
                            className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow transition-colors duration-200 text-base mt-2"
                            type="button"
                            disabled={saving}
                        >
                            ➕ Add Question
                        </button>
                    </div>

                    {/* List of Added Questions */}
                    {quiz.questions.length > 0 && (
                        <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                            <h3 className="text-lg font-semibold text-green-900 mb-3">Questions Added</h3>
                            <ul className="space-y-3">
                                {quiz.questions.map((q, idx) => (
                                    <li key={idx} className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white rounded-lg p-3 border border-green-100 shadow-sm">
                                        <div>
                                            <span className="font-semibold text-green-800">Q{idx + 1}:</span> {q.text}
                                            <span className="ml-2 text-xs text-gray-500">[{q.type.toUpperCase()}]</span>
                                            <div className="text-xs text-gray-600 mt-1">
                                                {q.type === 'mcq' && (
                                                    <>
                                                        Options: {q.options.join(', ')}<br />
                                                        Correct: <span className="text-green-700 font-semibold">{q.answer}</span>
                                                    </>
                                                )}
                                                {q.type === 'boolean' && (
                                                    <>Correct: <span className="text-green-700 font-semibold">{q.answer}</span></>
                                                )}
                                                {q.type === 'fill' && (
                                                    <>Correct: <span className="text-green-700 font-semibold">{q.answer}</span></>
                                                )}
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveQuestion(idx)}
                                            className="mt-2 sm:mt-0 bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200 text-xs font-semibold"
                                            disabled={saving}
                                        >
                                            Remove
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <button
                        type="submit"
                        className={`w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg flex items-center gap-2 justify-center ${saving ? 'opacity-60 cursor-not-allowed' : ''}`}
                        disabled={saving}
                    >
                        <span role="img" aria-label="Save">💾</span> {saving ? 'Saving...' : 'Save Quiz'}
                    </button>

                </form>
                </>
                )}
            </div>
        </div>
    );
};

export default CreateQuiz;
