const ThankYou = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-lg p-10 border border-green-100 max-w-md w-full text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-6 drop-shadow-lg">🎉 Thank You!</h2>
                <p className="text-lg text-green-700 mb-4">Your purchase was successful. You are now enrolled in the course.</p>
                <a href="/my-courses" className="inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg">Go to My Courses</a>
            </div>
        </div>
    );
};

export default ThankYou;
