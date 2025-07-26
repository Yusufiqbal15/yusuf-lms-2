const categories = [
  {
    id: 1,
    name: 'Web Development',
    description: 'HTML, CSS, JavaScript, React, Node.js, and more.',
    color: 'from-green-400 to-blue-500',
  },
  {
    id: 2,
    name: 'UI/UX Design',
    description: 'Design principles, Figma, Adobe XD, prototyping, and more.',
    color: 'from-pink-400 to-purple-500',
  },
  {
    id: 3,
    name: 'Digital Marketing',
    description: 'SEO, SEM, social media, content marketing, and more.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 4,
    name: 'AI & Machine Learning',
    description: 'Python, ML algorithms, deep learning, and more.',
    color: 'from-blue-400 to-indigo-500',
  },
];

const CourseCategory = () => (
  <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
    <div className="w-full max-w-4xl">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">🏷️ Course Categories</h2>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 justify-center">
        {categories.map(cat => (
          <div
            key={cat.id}
            className={`bg-gradient-to-r ${cat.color} p-6 rounded-2xl shadow-lg flex flex-col hover:shadow-2xl transition-shadow duration-300 text-white`}
          >
            <h3 className="text-xl font-semibold mb-2">{cat.name}</h3>
            <p className="text-sm opacity-90">{cat.description}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default CourseCategory;
