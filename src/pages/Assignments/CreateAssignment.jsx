import { useState } from 'react';

const CreateAssignment = () => {
    const [assignment, setAssignment] = useState({
        title: '',
        description: '',
        deadline: ''
    });

    const handleChange = (e) => {
        setAssignment({ ...assignment, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Assignment "${assignment.title}" created!`);
        setAssignment({ title: '', description: '', deadline: '' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-green-100">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">
                    <span role="img" aria-label="Create Assignment">📝</span> Create Assignment
                </h2>
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Assignment Title <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Assignment Title"
                            value={assignment.title}
                            onChange={handleChange}
                            required
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                        />
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Description <span className="text-red-500">*</span></label>
                        <textarea
                            name="description"
                            placeholder="Assignment Description"
                            value={assignment.description}
                            onChange={handleChange}
                            required
                            rows="4"
                            className="block w-full border border-green-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition min-h-[40px] bg-white"
                        ></textarea>
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Deadline <span className="text-red-500">*</span></label>
                        <input
                            type="date"
                            name="deadline"
                            value={assignment.deadline}
                            onChange={handleChange}
                            required
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg flex items-center gap-2 justify-center"
                    >
                        <span role="img" aria-label="Save">💾</span> Create Assignment
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateAssignment;
