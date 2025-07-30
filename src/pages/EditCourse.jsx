import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const EditCourse = () => {
    const { id } = useParams();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        price: '',
    });

    useEffect(() => {
        // TODO: Replace with API call
        const mockData = {
            title: 'Spoken English Mastery',
            description: 'Interactive live sessions to improve fluency, pronunciation, and confidence in English.',
            category: 'spoken',
            price: 1299,
        };
        setFormData(mockData);
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Updated Course:', formData);
        alert('✅ Course Updated');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-3xl mx-auto bg-white shadow p-6 rounded-xl">
                <h2 className="text-2xl font-bold text-center mb-6">📝 Edit Course</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <input type="text" name="title" value={formData.title} onChange={handleChange}
                        placeholder="Course Title"
                        className="w-full border rounded px-3 py-2" />

                    <textarea name="description" value={formData.description} onChange={handleChange}
                        rows={4}
                        placeholder="Course Description"
                        className="w-full border rounded px-3 py-2" />

                    <select name="category" value={formData.category} onChange={handleChange}
                        className="w-full border rounded px-3 py-2">
                        <option value="">Select Category</option>
                        <option value="spoken">Spoken English</option>
                        <option value="grammar">Grammar</option>
                        <option value="exam">IELTS/TOEFL Prep</option>
                        <option value="business">Business English</option>
                        <option value="kids">English for Kids</option>
                        <option value="literature">Literature</option>
                    </select>

                    <input type="number" name="price" value={formData.price} onChange={handleChange}
                        placeholder="Price (INR)"
                        className="w-full border rounded px-3 py-2" />

                    <button type="submit"
                        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
                        💾 Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditCourse;
