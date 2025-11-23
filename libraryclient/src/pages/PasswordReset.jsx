import React, { useState, useEffect } from 'react';
import { Lock, Mail, Eye, EyeOff, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import { Link ,useNavigate} from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
// NOTE: In a standard React project (with a build tool like Vite or CRA), 
// you would install and import axios like this: import axios from 'axios';
// Since external packages are not available here, we use the native 'fetch' API 
// which functions identically to send data to your backend.

const InputField = ({ id, type, value, onChange, placeholder, icon: Icon, isPassword, showToggle, toggleVisibility }) => (
  <div className="relative mb-6">
    <label htmlFor={id} className="block text-sm font-semibold text-indigo-700 mb-1">
      {placeholder.split(' ')[0]}
    </label>
    <div className="flex items-center bg-white border border-indigo-200 rounded-xl shadow-md transition-all duration-300 focus-within:ring-4 focus-within:ring-indigo-300 focus-within:ring-opacity-50">
      <Icon className="w-5 h-5 text-indigo-500 ml-4" />
      <input
        id={id}
        type={isPassword ? (showToggle ? 'text' : 'password') : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        className="w-full p-3.5 bg-transparent text-gray-800 rounded-r-xl outline-none placeholder:text-gray-400"
      />
      {isPassword && (
        <button
          type="button"
          onClick={toggleVisibility}
          className="p-3 text-indigo-500 hover:text-indigo-700 transition duration-150"
          aria-label={showToggle ? "Hide password" : "Show password"}
        >
          {showToggle ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      )}
    </div>
  </div>
);


export default function PasswordReset () {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setConfirmPasswordVisibility] = useState(false);
  // State for initial card entrance animation
  const [isMounted, setIsMounted] = useState(false);
  const navigate=useNavigate()

  // Trigger entrance animation on component mount
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const validateForm = () => {
    setError(null);
    if (!email || !newPassword || !confirmPassword) {
      setError('All fields are required.');
      return false;
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return false;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.');
      return false;
    }
    // Simple email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await axios.put("http://localhost:8000/student/preset/", {'email':email,'password':newPassword}).then((res) => {
        toast.success(res.data.message, { position: "top-right" });
        
        navigate("/login");
      });

    } catch (err) {
      // Handling both mock error and potential real error structure
      const errorMessage = err.message || "An unexpected error occurred during login.";
      // setError(errorMessage);
      toast.error(errorMessage);
      console.error("Login Error: ", err);
    }



    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError(null);

    // ----------------------------------------------------------------------
    // <<< PASTE YOUR BACKEND LINK HERE >>>
    const backendUrl = 'https://your-backend-api.com/reset-password'; 
    // ----------------------------------------------------------------------

    try {
      // ----------------------------------------------------------------------
      // This fetch request is structured like an AXIOS POST request.
      // If you use AXIOS in your actual project, the syntax would be:
      // const response = await axios.post(backendUrl, { email, newPassword });
      // ----------------------------------------------------------------------
      
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Include Authorization header if needed, e.g., 'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          email: email,
          newPassword: newPassword,
        }),
      });

      // For demonstration, simulating success/failure based on email content
      const isSimulatedSuccess = email.includes('success');
      const isSimulatedFail = email.includes('fail');

      if (response.ok || isSimulatedSuccess) {
        setSuccess(true);
        // Clear inputs on success
        setEmail('');
        setNewPassword('');
        setConfirmPassword('');
      } else if (isSimulatedFail) {
        // You would typically read the error message from the response body here
        setError('Password reset failed. User not found or invalid token.');
      } else {
        setError('Password update failed. Please check details and try again.');
      }

    } catch (err) {
      console.error("Network Error during password reset:", err);
      setError('A network error occurred. Please check your internet connection.');
    } finally {
      // Add a small delay for better UX on fast networks
      await new Promise(resolve => setTimeout(resolve, 1000));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 font-inter bg-gradient-to-br from-indigo-100 via-blue-50 to-indigo-100">
      <div 
        className={`bg-white w-full max-w-md p-8 rounded-3xl shadow-2xl transition-all duration-700 ease-out 
          ${isMounted ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}
          hover:shadow-indigo-400/60 shadow-indigo-200/50`}
      >
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-black text-indigo-800 transition-colors duration-200">
                Password Reset
            </h1>
        </div>
        <p className="text-gray-600 mb-8 font-light">
          Enter your email and your new secure password to regain access to the Library Seat Booking system.
        </p>

        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-lg flex items-center animate-pulse-once">
            <CheckCircle className="w-6 h-6 mr-3 text-green-600" />
            <div>
                <p className="font-bold">Success!</p>
                <p className="text-sm">Your password has been successfully updated.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-lg flex items-center animate-pulse-once">
            <XCircle className="w-6 h-6 mr-3 text-red-600" />
            <div>
                <p className="font-bold">Error:</p>
                <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleReset}>
          <InputField
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            icon={Mail}
          />
          <InputField
            id="newPassword"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password (min 8 characters)"
            icon={Lock}
            isPassword={true}
            showToggle={showPassword}
            toggleVisibility={() => setShowPassword(!showPassword)}
          />
          <InputField
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            icon={Lock}
            isPassword={true}
            showToggle={showConfirmPassword}
            toggleVisibility={() => setConfirmPasswordVisibility(!showConfirmPassword)}
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 mt-6 text-white font-extrabold rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center tracking-wide
              ${loading
                ? 'bg-indigo-400 cursor-not-allowed shadow-none'
                : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 hover:shadow-xl hover:scale-[1.01]'
              }`}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              'Reset Password'
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link to="/login" className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold flex items-center justify-center transition duration-150">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

