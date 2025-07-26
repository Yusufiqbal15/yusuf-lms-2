import React, { useState } from 'react';

const CreateCourse = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        price: '',
        thumbnail: null,
    });

    const [preview, setPreview] = useState(null);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files && name === 'thumbnail') {
            setFormData({ ...formData, thumbnail: files[0] });
            setPreview(URL.createObjectURL(files[0]));
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted:', formData);
        alert('✅ Course Created');
    };

    return (
        <div className="min-h-screen bg-gray-100 py-8 px-4">
            <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">🎓 Create New Course</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Title */}
                    <input type="text" name="title" value={formData.title} onChange={handleChange}
                        placeholder="Course Title"
                        className="w-full border rounded px-3 py-2" required />

                    {/* Description */}
                    <textarea name="description" value={formData.description} onChange={handleChange}
                        rows={4}
                        placeholder="Course Description"
                        className="w-full border rounded px-3 py-2" required />

                    {/* Category */}
                    <select name="category" value={formData.category} onChange={handleChange}
                        className="w-full border rounded px-3 py-2" required>
                        <option value="">Select Category</option>
                        <option value="web">Web Dev</option>
                        <option value="ai">AI/ML</option>
                    </select>

                    {/* Price */}
                    <input type="number" name="price" value={formData.price} onChange={handleChange}
                        placeholder="Price (INR)"
                        className="w-full border rounded px-3 py-2" required />

                    {/* Thumbnail Upload + Preview */}
                    <div>
                        <label className="block font-medium mb-1">Upload Thumbnail</label>
                        <input type="file" name="thumbnail" accept="image/*" onChange={handleChange} />
                        {preview && (
                            <img src={preview} alt="Preview" className="mt-3 h-40 rounded object-cover shadow" />
                        )}
                    </div>

                    {/* Submit */}
                    <button type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                        🚀 Create Course
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateCourse;
