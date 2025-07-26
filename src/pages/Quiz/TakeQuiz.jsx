import { useState } from 'react';
import Timer from '../../components/Timer';

const questions = [
    {
        q: "What is React?",
        type: "mcq",
        options: ["Library", "Framework", "Language"],
        answer: "Library",
    },
    {
        q: "JSX stands for JavaScript XML. (True/False)",
        type: "boolean",
        answer: "True",
    },
    {
        q: "______ is used to manage state in React.",
        type: "fill",
        answer: "useState",
    }
];

const TakeQuiz = () => {
    const [answers, setAnswers] = useState({});

    const handleChange = (qIndex, value) => {
        setAnswers({ ...answers, [qIndex]: value });
    };

    const handleSubmit = () => {
        console.log("Submitted Answers:", answers);
        alert("Submitted! (You can now show result)");
    };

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
                                    <select
                                        onChange={(e) => handleChange(i, e.target.value)}
                                        className="mt-1 border border-green-200 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>Select answer</option>
                                        {q.options.map((opt, idx) => <option key={idx}>{opt}</option>)}
                                    </select>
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
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <button
                        type="submit"
                        className="mt-8 w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg"
                    >
                        Submit Quiz
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TakeQuiz;
