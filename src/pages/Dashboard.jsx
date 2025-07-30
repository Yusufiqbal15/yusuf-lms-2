import { useRef, useState } from 'react';

const Dashboard = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [registered, setRegistered] = useState(false);
  const registrationRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setRegistered(true);
    alert('Registration successful!');
    setFormData({ name: '', email: '', password: '' });
  };

  const handleRegisterButtonClick = () => {
    if (registrationRef.current) {
      registrationRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Social registration handlers (dummy)
  const handleGoogleRegister = () => {
    alert('Register with Google (demo)');
  };
  const handleFacebookRegister = () => {
    alert('Register with Facebook (demo)');
  };

  return (
    <div>
      {/* Registration Form */}
      {!registered && (
        <div ref={registrationRef}>
          <form onSubmit={handleRegister} className="mb-4 p-6 bg-white shadow rounded-xl max-w-md mx-auto">
            <h2 className="text-xl font-bold mb-4 text-center">Student Registration</h2>
            <div className="mb-3">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-2 border border-gray-300 rounded mb-2"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-2 border border-gray-300 rounded mb-2"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            <button type="submit" className="w-full py-2 bg-blue-600 text-white font-bold rounded">Register</button>
          </form>
          <div className="max-w-md mx-auto mb-8">
            <div className="flex flex-col gap-3">
              <button onClick={handleGoogleRegister} type="button" className="w-full py-2 bg-red-500 text-white font-bold rounded flex items-center justify-center gap-2">
                <span className="material-icons">google</span> Register with Google
              </button>
              <button onClick={handleFacebookRegister} type="button" className="w-full py-2 bg-blue-700 text-white font-bold rounded flex items-center justify-center gap-2">
                <span className="material-icons">facebook</span> Register with Facebook
              </button>
              <button type="button" className="w-full py-2 bg-gray-600 text-white font-bold rounded flex items-center justify-center gap-2">
                <span className="material-icons">email</span> Register with Email
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Dashboard Content */}
      <h1 className="text-2xl font-bold">Welcome</h1>
      <button className="mt-2 px-4 py-2 bg-gray-200">Logout</button>
      {/* Login Section */}
      <div className="max-w-md mx-auto mt-8 p-6 bg-white shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4 text-center">Student Login</h2>
        <input type="email" placeholder="Email" className="w-full p-2 border border-gray-300 rounded mb-2" />
        <input type="password" placeholder="Password" className="w-full p-2 border border-gray-300 rounded mb-4" />
        <button className="w-full py-2 bg-green-600 text-white font-bold rounded mb-2">Login</button>
        <div className="text-center mt-2">
          <span className="text-gray-600">Don't have an account?</span>
          <button
            type="button"
            onClick={handleRegisterButtonClick}
            className="ml-2 text-blue-600 font-semibold hover:underline"
          >
            Register
          </button>
        </div>
      </div>
      <h2 className="text-xl mt-6 font-semibold">Dashboard Overview</h2>
      <ul className="mt-4 space-y-2">
        <li>📚 Total Courses: 12</li>
        <li>💰 Earnings: ₹25,000</li>
        <li>🎥 Upcoming Classes: 4</li>
      </ul>
    </div>
  );
};

export default Dashboard;
