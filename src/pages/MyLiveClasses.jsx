
const MyLiveClasses = () => {
    const myClasses = [
        { id: 1, title: 'React Intro', date: '2025-07-20', joined: true, meet_link: 'https://meet.google.com/example' },
        { id: 2, title: 'Redux Deep Dive', date: '2025-07-26', joined: false, meet_link: 'https://meet.google.com/example2' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-5xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">🧑‍🎓 My Live Classes</h2>
                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {myClasses.map((c) => (
                        <div
                            key={c.id}
                            className="bg-white border border-green-100 p-6 rounded-2xl shadow-lg flex flex-col hover:shadow-2xl transition-shadow duration-300"
                        >
                            <h4 className="text-lg font-semibold text-green-900 mb-2 truncate">{c.title}</h4>
                            <p className="text-sm text-gray-600 mb-3"><span className="font-medium text-green-700">Date:</span> {c.date}</p>
                            {c.joined ? (
                                <span className="inline-block bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-xs shadow mb-2">✅ Attended</span>
                            ) : (
                                <a
                                    className="inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 text-center"
                                    href={c.meet_link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Join Class
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyLiveClasses;
