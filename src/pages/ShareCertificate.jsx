import React from 'react';

const ShareCertificate = ({ certLink, title, onClose }) => {
    const message = `🎓 I just completed "${title}" on Bhoomi LMS! Verify: ${certLink}`;

    const shareToLinkedIn = () => {
        const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(certLink)}`;
        window.open(linkedInUrl, '_blank');
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded max-w-md w-full">
                <h2 className="text-xl font-semibold mb-2">📤 Share Certificate</h2>
                <p className="text-sm text-gray-600 mb-4">You can share your certificate on LinkedIn or copy the link:</p>

                <textarea
                    readOnly
                    className="w-full p-2 border rounded mb-4 text-sm"
                    value={message}
                    rows={4}
                />

                <div className="flex justify-between">
                    <button onClick={shareToLinkedIn} className="bg-blue-600 text-white px-4 py-2 rounded">
                        Share on LinkedIn
                    </button>
                    <button onClick={onClose} className="bg-gray-400 text-white px-4 py-2 rounded">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ShareCertificate;
