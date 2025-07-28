import { useState } from 'react';
import Timer from '../../components/Timer';

const questions = [
    {
        q: "What is React?",
        type: "mcq",
        options: ["Library", "Framework", "Language", "Database"],
        answer: "Library",
    },
    {
        q: "JSX stands for?",
        type: "mcq",
        options: ["JavaScript XML", "Java Syntax Extension", "JavaScript eXtension", "Java XML Syntax"],
        answer: "JavaScript XML",
    },
    {
        q: "Which hook is used to manage state in React?",
        type: "mcq",
        options: ["useState", "useEffect", "useContext", "useReducer"],
        answer: "useState",
    },
    {
        q: "Which hook is used for side effects in React?",
        type: "mcq",
        options: ["useEffect", "useState", "useContext", "useMemo"],
        answer: "useEffect",
    },
    {
        q: "Who maintains React?",
        type: "mcq",
        options: ["Google", "Facebook", "Microsoft", "Amazon"],
        answer: "Facebook",
    },
    {
        q: "What is the virtual DOM?",
        type: "mcq",
        options: ["A copy of the real DOM", "A browser API", "A CSS library", "A JavaScript engine"],
        answer: "A copy of the real DOM",
    },
    {
        q: "Which method is used to render React content to the DOM?",
        type: "mcq",
        options: ["ReactDOM.render", "renderDOM", "React.render", "DOM.render"],
        answer: "ReactDOM.render",
    },
    {
        q: "Are props mutable in React?",
        type: "mcq",
        options: ["Yes", "No", "Sometimes", "Only in class components"],
        answer: "No",
    },
    {
        q: "Which keyword is used to create a component in React?",
        type: "mcq",
        options: ["function", "component", "class", "object"],
        answer: "function",
    },
    {
        q: "What does JSX compile to?",
        type: "mcq",
        options: ["HTML", "JavaScript", "CSS", "XML"],
        answer: "JavaScript",
    },
    {
        q: "State updates in React are synchronous or asynchronous?",
        type: "mcq",
        options: ["Synchronous", "Asynchronous", "Both", "Neither"],
        answer: "Asynchronous",
    }
];


const TakeQuiz = () => {
    const [answers, setAnswers] = useState({});
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);

    const handleChange = (qIndex, value) => {
        setAnswers({ ...answers, [qIndex]: value });
    };

    const handleSubmit = () => {
        // Calculate score
        let correct = 0;
        questions.forEach((q, i) => {
            if (answers[i] && answers[i].trim().toLowerCase() === q.answer.trim().toLowerCase()) correct++;
        });
        setScore(correct);
        setShowResult(true);
    };

    if (showResult) {
        const percent = (score / questions.length) * 100;
        let summaryMsg = '';
        let summaryColor = '';
        if (percent === 100) {
            summaryMsg = 'Perfect score! 🎉';
            summaryColor = 'text-green-700';
        } else if (percent >= 70) {
            summaryMsg = 'Great job!';
            summaryColor = 'text-green-600';
        } else if (percent >= 40) {
            summaryMsg = 'Keep practicing!';
            summaryColor = 'text-yellow-600';
        } else {
            summaryMsg = 'Don\'t give up! Try again.';
            summaryColor = 'text-red-600';
        }
        return (
            <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
                <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8 border border-yellow-100">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center text-yellow-700 mb-8 drop-shadow-lg">📊 Quiz Results</h2>
                    <div className="space-y-5">
                        <div className="bg-yellow-50 rounded-xl p-5 shadow border border-yellow-100 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div className="text-lg font-semibold text-yellow-900">React Quiz</div>
                            <div className="text-base text-blue-700 font-bold">{score} / {questions.length}</div>
                            <div className="text-xs text-gray-500 mt-1 sm:mt-0">{new Date().toLocaleDateString()}</div>
                        </div>
                        <div className={`text-center text-lg font-semibold ${summaryColor}`}>{summaryMsg}</div>
                        <div className="w-full flex items-center justify-center my-2">
                            <div className="h-1 w-24 bg-gradient-to-r from-yellow-300 to-blue-200 rounded-full opacity-60"></div>
                        </div>
                        <div className="space-y-6">
                            {questions.map((q, i) => {
                                const userAns = answers[i] || '';
                                const isCorrect = userAns.trim().toLowerCase() === q.answer.trim().toLowerCase();
                                return (
                                    <div key={i} className={`rounded-xl p-5 shadow border flex flex-col gap-2 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}> 
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xl ${isCorrect ? 'text-green-600' : 'text-red-500'}`}>{isCorrect ? '✔️' : '❌'}</span>
                                            <span className="font-semibold text-lg text-gray-900">{i + 1}. {q.q}</span>
                                        </div>
                                        <div className="ml-7">
                                            <span className="font-medium">Your answer:</span> <span className={isCorrect ? 'text-green-700' : 'text-red-700'}>{userAns || <span className="italic text-gray-400">No answer</span>}</span>
                                        </div>
                                        {!isCorrect && (
                                            <div className="ml-7 text-sm text-blue-700">
                                                Correct answer: <span className="font-semibold">{q.answer}</span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Check if all questions are answered
    const allAnswered = questions.every((_, i) => answers[i] && answers[i].toString().trim() !== '');

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-green-100">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg">📝 Quiz Attempt</h2>
                <div className="flex justify-center mb-6">
                    <Timer duration={300} />
                </div>
                <form onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
                    <div className="space-y-8">
                        {questions.map((q, i) => (
                            <div key={i} className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                                <p className="font-semibold text-lg mb-3 text-green-900">{i + 1}. {q.q}</p>
                                {q.type === "mcq" && (
                                    <div className="flex flex-col gap-2 mt-2">
                                        {q.options.map((opt, idx) => (
                                            <label key={idx} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name={`q${i}`}
                                                    value={opt}
                                                    checked={answers[i] === opt}
                                                    onChange={() => handleChange(i, opt)}
                                                    className="accent-green-600"
                                                />
                                                <span>{opt}</span>
                                            </label>
                                        ))}
                                    </div>
                                )}
                                {q.type === "boolean" && (
                                    <div className="flex gap-6 mt-1">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" name={`q${i}`} value="True" onChange={() => handleChange(i, "True")} className="accent-green-600" />
                                            <span>True</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" name={`q${i}`} value="False" onChange={() => handleChange(i, "False")} className="accent-green-600" />
                                            <span>False</span>
                                        </label>
                                    </div>
                                )}
                                {q.type === "fill" && (
                                    <input
                                        type="text"
                                        className="border border-green-200 mt-1 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                                        onChange={(e) => handleChange(i, e.target.value)}
                                        placeholder="Type your answer..."
                                        value={answers[i] || ''}
                                    />
                                )}
                                {i < questions.length - 1 && (
                                    <div className="w-full flex items-center justify-center mt-6">
                                        <div className="h-1 w-16 bg-gradient-to-r from-green-200 to-blue-100 rounded-full opacity-50"></div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    <button
                        type="submit"
                        className={`mt-8 w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg ${!allAnswered ? 'opacity-60 cursor-not-allowed' : ''}`}
                        disabled={!allAnswered}
                    >
                        Submit Quiz
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TakeQuiz;
