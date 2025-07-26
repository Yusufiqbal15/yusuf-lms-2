import React from 'react';

const LessonPlayer = ({
    videoType = 'youtube',
    videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    title = 'Sample Lesson',
    notes = 'This is a sample lesson. You can attach downloadable PDFs or quiz links here.',
}) => {
    const renderVideo = () => {
        switch (videoType) {
            case 'youtube':
            case 'vimeo':
                return (
                    <div className="relative pt-[56.25%]">
                        <iframe
                            src={videoUrl}
                            title="Lesson Video"
                            allowFullScreen
                            className="absolute top-0 left-0 w-full h-full rounded"
                        ></iframe>
                    </div>
                );
            case 'self':
                return (
                    <video controls className="w-full h-auto rounded shadow">
                        <source src={videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                );
            default:
                return <p className="text-red-500">Unsupported video type.</p>;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 px-4 py-8">
            <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-6">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">{title}</h1>

                {/* Video Section */}
                <div className="mb-6">{renderVideo()}</div>

                {/* Notes Section */}
                <div className="mt-6 bg-gray-50 p-4 rounded border border-gray-200">
                    <h3 className="text-lg font-semibold mb-2 text-gray-700">📘 Lesson Notes</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{notes}</p>
                </div>
            </div>
        </div>
    );
};

export default LessonPlayer;
