import { useState } from 'react';
import { FaSignInAlt, FaUserGraduate, FaKey } from 'react-icons/fa';

const StudentLogin = ({ onLogin }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = e => {
    e.preventDefault();
    if (!form.email || !form.password) return setError('All fields required');
    setError('');
    onLogin();
  };

  const handleForgotPassword = e => {
    e.preventDefault();
    if (!forgotPasswordEmail) {
      setError('Please enter your email address');
      return;
    }
    
    // Here you would typically make an API call to your backend
    // For now, we'll just show a success message
    setResetMessage('Password reset link has been sent to your email!');
    setError('');
    
    // Reset form and close modal after 3 seconds
    setTimeout(() => {
      setShowForgotPassword(false);
      setResetMessage('');
      setForgotPasswordEmail('');
    }, 3000);
  };

  const toggleForgotPassword = () => {
    console.log('Toggling forgot password, current state:', showForgotPassword);
    setShowForgotPassword(!showForgotPassword);
    setError('');
    setResetMessage('');
    setForgotPasswordEmail('');
  };

  console.log('Current showForgotPassword state:', showForgotPassword);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
        
        {!showForgotPassword ? (
          // Login Form
          <>
            <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
              <FaUserGraduate className="mr-2" /> Student Login
            </h2>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                value={form.email}
                onChange={handleInput}
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                value={form.password}
                onChange={handleInput}
              />
              {error && <div className="text-red-500 text-sm text-center">{error}</div>}
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition"
              >
                <FaSignInAlt className="inline mr-1" /> Login
              </button>
            </form>
            
            {/* Forgot Password Link - Make it very visible */}
            <div className="mt-6 text-center border-t border-gray-200 pt-4">
              <p className="text-gray-500 text-xs mb-2">Don't remember your password?</p>
              <button
                type="button"
                onClick={toggleForgotPassword}
                className="text-green-600 hover:text-green-800 text-sm font-medium hover:underline transition-colors duration-200 bg-green-50 px-3 py-1 rounded"
              >
                <FaKey className="inline mr-1" /> Forgot Password?
              </button>
            </div>
            
            {/* Register Link */}
            <div className="mt-4 text-center">
              <p className="text-gray-500 text-sm">
                Don't have an account? 
                <span className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer ml-1">
                  Register
                </span>
              </p>
            </div>
          </>
        ) : (
          // Forgot Password Form
          <>
            <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
              <FaKey className="mr-2" /> Reset Password
            </h2>
            <p className="text-gray-600 text-center mb-6 text-sm">
              Enter your email address and we'll send you a link to reset your password.
            </p>
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                value={forgotPasswordEmail}
                onChange={(e) => setForgotPasswordEmail(e.target.value)}
              />
              {error && <div className="text-red-500 text-sm text-center">{error}</div>}
              {resetMessage && <div className="text-green-600 text-sm text-center">{resetMessage}</div>}
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition"
              >
                <FaKey className="inline mr-1" /> Send Reset Link
              </button>
            </form>
            
            {/* Back to Login Link */}
            <div className="mt-4 text-center">
              <button
                onClick={toggleForgotPassword}
                className="text-green-600 hover:text-green-800 text-sm font-medium hover:underline transition"
              >
                <FaSignInAlt className="inline mr-1" /> Back to Login
              </button>
            </div>
          </>
        )}
        
      </div>
    </div>
  );
};

export default StudentLogin;
