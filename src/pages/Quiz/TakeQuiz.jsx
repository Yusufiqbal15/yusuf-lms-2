import { useState } from 'react';
import Timer from '../../components/Timer';

const questions = [
    {
        q: "Which of the following is a synonym for 'happy'?",
        type: "mcq",
        options: ["Sad", "Joyful", "Angry", "Tired"],
        answer: "Joyful",
    },
    {
        q: "Fill in the blank: She _____ to school every day.",
        type: "fill",
        answer: "goes",
    },
    {
        q: "True or False: 'Their' is used to show possession.",
        type: "boolean",
        answer: "True",
    },
    {
        q: "Which word is an antonym of 'difficult'?",
        type: "mcq",
        options: ["Easy", "Hard", "Complicated", "Tough"],
        answer: "Easy",
    },
    {
        q: "Fill in the blank: The capital of England is _____.",
        type: "fill",
        answer: "London",
    },
    {
        q: "True or False: 'I has a book' is grammatically correct.",
        type: "boolean",
        answer: "False",
    },
    {
        q: "Which of these is a verb?",
        type: "mcq",
        options: ["Run", "Blue", "Quickly", "Table"],
        answer: "Run",
    },
    {
        q: "Fill in the blank: She is _____ than her brother.",
        type: "fill",
        answer: "taller",
    },
    {
        q: "True or False: 'He go to market' is correct English.",
        type: "boolean",
        answer: "False",
    },
    {
        q: "Which word means the opposite of 'old'?",
        type: "mcq",
        options: ["Young", "Ancient", "Past", "History"],
        answer: "Young",
    },
    {
        q: "Fill in the blank: The sun rises in the _____.",
        type: "fill",
        answer: "east",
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
        let level = '';
        let barColor = '';
        if (percent === 100) {
            summaryMsg = 'Perfect score! 🎉';
            summaryColor = 'text-green-700';
            level = 'Expert';
            barColor = 'bg-green-500';
        } else if (percent >= 70) {
            summaryMsg = 'Great job!';
            summaryColor = 'text-green-600';
            level = 'Advanced';
            barColor = 'bg-blue-500';
        } else if (percent >= 40) {
            summaryMsg = 'Keep practicing!';
            summaryColor = 'text-yellow-600';
            level = 'Intermediate';
            barColor = 'bg-yellow-400';
        } else {
            summaryMsg = "Don't give up! Try again.";
            summaryColor = 'text-red-600';
            level = 'Beginner';
            barColor = 'bg-red-500';
        }
        return (
            <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
                <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8 border border-yellow-100">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center text-yellow-700 mb-8 drop-shadow-lg">📊 Quiz Results</h2>
                    {/* Level Graph */}
                    <div className="mb-6">
                        <div className="font-semibold text-lg text-center mb-2">Your Level: <span className={`px-3 py-1 rounded-full font-bold ${barColor} text-white`}>{level}</span></div>
                        <div className="w-full h-6 bg-gray-200 rounded-full flex items-center">
                            <div
                                className={`h-6 rounded-full transition-all duration-700 flex items-center justify-end pr-2 font-bold text-white ${barColor}`}
                                style={{ width: `${percent}%`, minWidth: '48px' }}
                            >
                                {Math.round(percent)}%
                            </div>
                        </div>
                    </div>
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
                {/* Check Your Level Section */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-center text-green-700 mb-2">Check Your Level</h2>
                    {/* <div className="w-full h-6 bg-gray-200 rounded-full flex items-center">
                        <div className="h-6 rounded-full bg-gray-400 flex items-center justify-center px-3 font-bold text-white" style={{ width: '100px' }}>
                            Beginner
                        </div>
                        <div className="h-6 rounded-full bg-yellow-400 flex items-center justify-center px-3 font-bold text-white ml-2" style={{ width: '100px' }}>
                            Intermediate
                        </div>
                        <div className="h-6 rounded-full bg-blue-500 flex items-center justify-center px-3 font-bold text-white ml-2" style={{ width: '100px' }}>
                            Advanced
                        </div>
                        <div className="h-6 rounded-full bg-green-500 flex items-center justify-center px-3 font-bold text-white ml-2" style={{ width: '100px' }}>
                            Expert
                        </div>
                    </div> */}
                    <div className="text-center text-sm text-gray-500 mt-2">Levels are determined by your quiz score after submission.</div>
                </div>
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
