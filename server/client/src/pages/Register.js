import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: ''
  });

  const { name, email, password, password2 } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const navigate = useNavigate();

  const onSubmit = async e => {
    e.preventDefault();
    if (password !== password2) {
      alert('Passwords do not match');
    } else {
      try {
        const newUser = {
          name,
          email,
          password
        };
        
        const res = await api.post('/api/users', newUser);
        
        if (res.data.token) {
          localStorage.setItem('token', res.data.token);
          navigate('/');
        }
      } catch (err) {
        console.error('Registration error:', err.response?.data?.msg || 'Registration failed');
        alert(err.response?.data?.msg || 'Registration failed. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#0F172A]">
      <div className="max-w-md w-full space-y-8 bg-gray-800/20 backdrop-blur-md p-10 rounded-xl shadow-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-[#FACC15]">Create your account</h2>
          <p className="mt-2 text-center text-sm text-[#F1F5F9]">
            Or{' '}
            <Link to="/login" className="font-medium text-[#FACC15] hover:text-yellow-400">
              sign in to your existing account
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={onSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#F1F5F9] mb-1">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={onChange}
                className="appearance-none block w-full px-3 py-3 border border-gray-600 bg-gray-700 placeholder-gray-400 text-[#F1F5F9] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent sm:text-sm"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#F1F5F9] mb-1">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={onChange}
                className="appearance-none block w-full px-3 py-3 border border-gray-600 bg-gray-700 placeholder-gray-400 text-[#F1F5F9] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent sm:text-sm"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#F1F5F9] mb-1">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength="6"
                value={password}
                onChange={onChange}
                className="appearance-none block w-full px-3 py-3 border border-gray-600 bg-gray-700 placeholder-gray-400 text-[#F1F5F9] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent sm:text-sm"
                placeholder="Create a password (min. 6 characters)"
              />
            </div>
            <div>
              <label htmlFor="password2" className="block text-sm font-medium text-[#F1F5F9] mb-1">Confirm Password</label>
              <input
                id="password2"
                name="password2"
                type="password"
                autoComplete="new-password"
                required
                minLength="6"
                value={password2}
                onChange={onChange}
                className="appearance-none block w-full px-3 py-3 border border-gray-600 bg-gray-700 placeholder-gray-400 text-[#F1F5F9] rounded-md focus:outline-none focus:ring-2 focus:ring-[#FACC15] focus:border-transparent sm:text-sm"
                placeholder="Confirm your password"
              />
            </div>
          </div>

          <div className="mt-8">
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-[#FACC15] hover:bg-yellow-400 shadow-lg transform transition duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
            >
              Create Account
            </button>
          </div>
        </form>
        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-800 text-[#F1F5F9] rounded-md">Or continue with</span>
            </div>
          </div>
          
          <div className="mt-6">
            <button
              onClick={() => window.location.href = `${process.env.REACT_APP_API_URL || 'http://localhost:5003'}/auth/google`}
              className="w-full flex justify-center py-3 px-4 border border-gray-600 rounded-md shadow-md bg-gray-700 text-sm font-medium text-[#F1F5F9] hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition duration-300"
            >
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                  <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z" />
                  <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z" />
                  <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z" />
                  <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z" />
                </g>
              </svg>
              Sign up with Google
            </button>
          </div>
        </div>
        
        <p className="text-center mt-6 text-[#F1F5F9]">
          Already have an account? <Link to="/login" className="text-[#FACC15] hover:text-yellow-400 transition duration-300">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;