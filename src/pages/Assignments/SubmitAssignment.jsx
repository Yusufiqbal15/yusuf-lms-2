import { useState } from 'react';


const SubmitAssignment = () => {
    const [file, setFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!file) return alert('Upload your assignment file!');
        setSubmitting(true);
        setTimeout(() => {
            setSubmitting(false);
            setSuccess(true);
            // Optionally clear file and textarea here
        }, 1200);
        // console.log('Submitted file:', file.name);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-green-100">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">
                    <span role="img" aria-label="Submit">📤</span> Submit Assignment
                </h2>
                {success && (
                    <div className="mb-6 p-4 rounded-lg bg-green-100 border border-green-300 text-green-800 text-center font-semibold flex items-center justify-center gap-2">
                        <span role="img" aria-label="Success">🎉</span> Assignment submitted successfully!
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Upload File <span className="text-red-500">*</span></label>
                        <input
                            type="file"
                            onChange={(e) => setFile(e.target.files[0])}
                            required
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg cursor-pointer bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                            disabled={submitting}
                        />
                        {file && (
                            <div className="mt-2 text-green-700 text-sm font-medium flex items-center gap-2">
                                <span role="img" aria-label="File">📎</span> {file.name}
                            </div>
                        )}
                    </div>
                    <div className="w-full flex items-center justify-center">
                        <div className="h-6 w-1 bg-gradient-to-b from-green-300 to-blue-200 rounded-full opacity-60"></div>
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Notes or Comments</label>
                        <textarea
                            placeholder="Add any notes or comments (optional)"
                            rows="4"
                            className="block w-full border border-green-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition min-h-[40px] bg-white"
                            disabled={submitting}
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className={`w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg flex items-center gap-2 justify-center ${submitting ? 'opacity-60 cursor-not-allowed' : ''}`}
                        disabled={submitting}
                    >
                        <span role="img" aria-label="Submit">✅</span> {submitting ? 'Submitting...' : 'Submit'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SubmitAssignment;
