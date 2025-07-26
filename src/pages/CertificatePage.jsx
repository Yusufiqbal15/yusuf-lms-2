import { useState } from 'react';
import QRCode from 'react-qr-code';

const ShareCertificate = ({ certLink, title, onClose }) => {
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(certLink)}`;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md text-center">
                <h2 className="text-xl font-semibold mb-4">🔗 Share on LinkedIn</h2>
                <p className="mb-3">
                    Proud to complete <strong>{title}</strong> on Bhoomi LMS!
                </p>
                <a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                >
                    Share Now
                </a>
                <div className="mt-4">
                    <button className="text-sm underline text-gray-600" onClick={onClose}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

const CertificatePage = () => {
    const [showShareModal, setShowShareModal] = useState(null);

    const certificates = [
        {
            id: 1,
            title: 'React Basics',
            issuedDate: '2025-07-25',
            templateUrl: '/certs/react-cert.pdf',
            verificationLink: 'https://bhoomi-lms.com/verify/123456',
        },
        {
            id: 2,
            title: 'Python Advanced',
            issuedDate: '2025-07-20',
            templateUrl: '/certs/python-cert.pdf',
            verificationLink: 'https://bhoomi-lms.com/verify/789012',
        },
    ];

    const handleDownload = (url) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = url.split('/').pop();
        link.click();
    };

    const handlePrint = (url) => {
        window.open(url, '_blank');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-5xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">🎓 My Certificates</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {certificates.map((cert) => (
                        <div key={cert.id} className="bg-white border border-green-100 p-6 rounded-2xl shadow-lg flex flex-col hover:shadow-2xl transition-shadow duration-300">
                            <h3 className="text-lg font-semibold text-green-900 mb-1 truncate">{cert.title}</h3>
                            <p className="text-sm text-gray-600 mb-1"><span className="font-medium text-green-700">Issued on:</span> {cert.issuedDate}</p>
                            <a href={cert.verificationLink} target="_blank" rel="noopener noreferrer" className="flex justify-center my-3">
                                <QRCode value={cert.verificationLink} size={100} />
                            </a>
                            <div className="flex flex-wrap gap-3 mt-3">
                                <button
                                    className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold px-5 py-2 rounded-lg shadow transition-colors duration-200 text-center"
                                    onClick={() => handleDownload(cert.templateUrl)}
                                >
                                    Download
                                </button>
                                <button
                                    className="bg-green-100 text-green-700 font-semibold px-5 py-2 rounded-lg text-center border border-green-200 hover:bg-green-200 transition-colors duration-200"
                                    onClick={() => handlePrint(cert.templateUrl)}
                                >
                                    Print
                                </button>
                                <button
                                    className="bg-gray-700 text-white font-semibold px-5 py-2 rounded-lg text-center hover:bg-gray-800 transition-colors duration-200"
                                    onClick={() => setShowShareModal(cert.id)}
                                >
                                    Share
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                {showShareModal && (
                    <ShareCertificate
                        certLink={certificates.find((c) => c.id === showShareModal)?.verificationLink}
                        title={certificates.find((c) => c.id === showShareModal)?.title}
                        onClose={() => setShowShareModal(null)}
                    />
                )}
            </div>
        </div>
    );
};

export default CertificatePage;
