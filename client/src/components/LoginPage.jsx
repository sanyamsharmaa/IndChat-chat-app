import React, { useState } from 'react';
import instance from '../utils/instance.js';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [mail, setMail] = useState('ww@gmail.com');
  const [password, setPassword] = useState('123456');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isRegister) {
      if (!name.trim()) {
        setError('Please enter your name.');
        return;
      }
      if (!mail.trim()) {
        setError('Please enter your email.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      setLoading(true);
      try {
        const res = await instance.post('/register', {
          name: name.trim(),
          mail: mail.trim().toLowerCase(),
          password
        });

        if (res.data?.success) {
          navigate('/chats');
        } else {
          setError(res.data?.msg || 'Registration failed.');
        }
      } catch (err) {
        setError(err.response?.data?.msg || 'Registration failed. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      if (!mail.trim() || !password) {
        setError('Please provide both email and password.');
        return;
      }

      setLoading(true);
      try {
        const res = await instance.post('/login', {
          mail: mail.trim().toLowerCase(),
          password
        });

        if (res.data?.success) {
          navigate('/chats');
        } else {
          setError(res.data?.msg || 'Login failed.');
        }
      } catch (err) {
        setError(err.response?.data?.msg || 'Invalid email or password.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl border border-blue-100 bg-white">
        {/* Logo / Header */}
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://res.cloudinary.com/dwhp05lqs/image/upload/v1764242078/fsfs_uwh7wk.png"
            alt="IndChat Logo"
            className="w-14 h-14 mb-2 object-contain"
          />
          <h1 className="text-3xl font-extrabold text-blue-700">IndChat</h1>
          <p className="text-sm text-gray-500 mt-1">
            {isRegister ? 'Create an account to start chatting' : 'Welcome back! Sign in to continue'}
          </p>
        </div>

        {/* Auth Mode Toggle */}
        <div className="flex rounded-xl bg-gray-100 p-1 mb-6">
          <button
            type="button"
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
              !isRegister ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => {
              setIsRegister(false);
              setError('');
            }}
          >
            Log In
          </button>
          <button
            type="button"
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition ${
              isRegister ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
            onClick={() => {
              setIsRegister(true);
              setError('');
            }}
          >
            Register
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Walter White"
                value={name}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="e.g. user@example.com"
              value={mail}
              required
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              onChange={(e) => setMail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              required
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 p-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 active:bg-blue-800 transition disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? (
              <span className="inline-block animate-spin mr-2">⟳</span>
            ) : null}
            {isRegister ? 'Create Account' : 'Log In'}
          </button>
        </form>

        {/* Footer switch prompt */}
        <div className="text-center mt-6 text-sm text-gray-600">
          {isRegister ? (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                className="text-blue-600 font-semibold hover:underline"
                onClick={() => {
                  setIsRegister(false);
                  setError('');
                }}
              >
                Log In
              </button>
            </p>
          ) : (
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                className="text-blue-600 font-semibold hover:underline"
                onClick={() => {
                  setIsRegister(true);
                  setError('');
                }}
              >
                Register now
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
