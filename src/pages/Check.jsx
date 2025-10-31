import { useState } from 'react';

const englishQuestions = [
    {
        q: "Which of the following is a synonym for 'beautiful'?",
        options: ["Ugly", "Gorgeous", "Plain", "Boring"],
        answer: "Gorgeous",
    },
    {
        q: "What is the past tense of 'run'?",
        options: ["Runned", "Running", "Ran", "Runs"],
        answer: "Ran",
    },
    {
        q: "Choose the correct sentence:",
        options: ["She don't like coffee", "She doesn't like coffee", "She not like coffee", "She no like coffee"],
        answer: "She doesn't like coffee",
    },
    {
        q: "Which word is an antonym of 'brave'?",
        options: ["Courageous", "Bold", "Coward", "Fearless"],
        answer: "Coward",
    },
    {
        q: "What type of word is 'quickly'?",
        options: ["Noun", "Verb", "Adjective", "Adverb"],
        answer: "Adverb",
    },
    {
        q: "Choose the correct plural form of 'child':",
        options: ["Childs", "Children", "Childes", "Childrens"],
        answer: "Children",
    },
    {
        q: "Which sentence uses correct punctuation?",
        options: ["Hello how are you", "Hello, how are you?", "Hello how are you.", "Hello; how are you"],
        answer: "Hello, how are you?",
    },
    {
        q: "What is the comparative form of 'good'?",
        options: ["Gooder", "More good", "Better", "Best"],
        answer: "Better",
    },
    {
        q: "Choose the correct use of 'their', 'there', or 'they're':",
        options: ["Their going to the park", "There going to the park", "They're going to the park", "Theyr going to the park"],
        answer: "They're going to the park",
    },
    {
        q: "Which word means 'a person who writes books'?",
        options: ["Reader", "Author", "Editor", "Publisher"],
        answer: "Author",
    }
];

const Check = () => {
    const [answers, setAnswers] = useState({});
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);

    const handleChange = (qIndex, value) => {
        setAnswers({ ...answers, [qIndex]: value });
    };

    const handleSubmit = () => {
        // Calculate score
        let correct = 0;
        englishQuestions.forEach((q, i) => {
            if (answers[i] && answers[i].trim() === q.answer.trim()) correct++;
        });
        setScore(correct);
        setShowResult(true);
        
        // Scroll to top when results are shown
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (showResult) {
        const percent = (score / englishQuestions.length) * 100;
        let summaryMsg = '';
        let summaryColor = '';
        let level = '';
        let barColor = '';
        
        if (percent === 100) {
            summaryMsg = 'Perfect score! 🎉 Your English is excellent!';
            summaryColor = 'text-green-700';
            level = 'Expert';
            barColor = 'bg-green-500';
        } else if (percent >= 80) {
            summaryMsg = 'Great job! 👏 You have advanced English skills!';
            summaryColor = 'text-green-600';
            level = 'Advanced';
            barColor = 'bg-blue-500';
        } else if (percent >= 60) {
            summaryMsg = 'Good work! 👍 You have intermediate English skills!';
            summaryColor = 'text-yellow-600';
            level = 'Intermediate';
            barColor = 'bg-yellow-400';
        } else if (percent >= 40) {
            summaryMsg = 'Keep practicing! 📚 You have basic English skills!';
            summaryColor = 'text-orange-600';
            level = 'Basic';
            barColor = 'bg-orange-400';
        } else {
            summaryMsg = "Don't give up! 💪 Keep learning and try again!";
            summaryColor = 'text-red-600';
            level = 'Beginner';
            barColor = 'bg-red-500';
        }

        return (
            <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
                <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8 border border-yellow-100">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center text-yellow-700 mb-8 drop-shadow-lg">📊 English Quiz Results</h2>
                    
                    {/* Level Graph */}
                    <div className="mb-6">
                        <div className="font-semibold text-lg text-center mb-2">Your English Level: <span className={`px-3 py-1 rounded-full font-bold ${barColor} text-white`}>{level}</span></div>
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
                            <div className="text-lg font-semibold text-yellow-900">English Level Check</div>
                            <div className="text-base text-blue-700 font-bold">{score} / {englishQuestions.length}</div>
                            <div className="text-xs text-gray-500 mt-1 sm:mt-0">{new Date().toLocaleDateString()}</div>
                        </div>
                        
                        <div className={`text-center text-lg font-semibold ${summaryColor}`}>
                            {summaryMsg}
                        </div>
                        
                        <div className="w-full flex items-center justify-center my-2">
                            <div className="h-1 w-24 bg-gradient-to-r from-yellow-300 to-blue-200 rounded-full opacity-60"></div>
                        </div>

                        <div className="space-y-6">
                            {englishQuestions.map((q, i) => {
                                const userAns = answers[i] || '';
                                const isCorrect = userAns.trim() === q.answer.trim();
                                return (
                                    <div 
                                        key={i} 
                                        className={`rounded-xl p-5 shadow border flex flex-col gap-2 ${
                                            isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                                        }`}
                                    > 
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xl ${isCorrect ? 'text-green-600' : 'text-red-500'}`}>
                                                {isCorrect ? '✔️' : '❌'}
                                            </span>
                                            <span className="font-semibold text-lg text-gray-900">
                                                {i + 1}. {q.q}
                                            </span>
                                        </div>
                                        <div className="ml-7">
                                            <span className="font-medium">Your answer:</span> 
                                            <span className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                                                {userAns || <span className="italic text-gray-400">No answer</span>}
                                            </span>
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

                        <div className="mt-8 text-center">
                            <button
                                onClick={() => {
                                    setShowResult(false);
                                    setAnswers({});
                                    setScore(0);
                                    // Scroll to top when restarting quiz
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="bg-gradient-to-r from-yellow-500 to-blue-600 hover:from-yellow-600 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow transition-colors duration-200 text-lg"
                            >
                                Take Quiz Again
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Check if all questions are answered
    const allAnswered = englishQuestions.every((_, i) => answers[i] && answers[i].toString().trim() !== '');

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-green-100">
                {/* Check Your Level Section */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-center text-green-700 mb-2">Check Your English Level</h2>
                    <div className="text-center text-sm text-gray-500 mt-2">Levels are determined by your quiz score after submission.</div>
                </div>
                
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg">📝 English Level Test</h2>
                
                <form onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
                    <div className="space-y-8">
                        {englishQuestions.map((q, i) => (
                            <div key={i} className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                                <p className="font-semibold text-lg mb-3 text-green-900">
                                    {i + 1}. {q.q}
                                </p>
                                <div className="flex flex-col gap-2 mt-2">
                                    {q.options.map((opt, idx) => (
                                        <label 
                                            key={idx} 
                                            className="flex items-center gap-2 cursor-pointer"
                                        >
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
                                {i < englishQuestions.length - 1 && (
                                    <div className="w-full flex items-center justify-center mt-6">
                                        <div className="h-1 w-16 bg-gradient-to-r from-green-200 to-blue-100 rounded-full opacity-50"></div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    
                    <button
                        type="submit"
                        className={`mt-8 w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg ${
                            !allAnswered ? 'opacity-60 cursor-not-allowed' : ''
                        }`}
                        disabled={!allAnswered}
                    >
                        Submit Quiz & Check My Level
                    </button>
                    
                    {!allAnswered && (
                        <p className="text-center text-sm text-gray-500 mt-2">
                            Please answer all questions to submit the quiz
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Check;
