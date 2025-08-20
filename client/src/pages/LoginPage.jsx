import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <button 
        onClick={() => navigate(-1)} 
        className="text-purple-600 font-semibold mb-4"
      >
        ← Back
      </button>

      <h2 className="text-3xl font-bold mb-2">Signin to your PopX account</h2>
      <p className="text-gray-500 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <div className="mb-4">
        <label className="block text-purple-700 text-sm font-semibold mb-2" htmlFor="email">
          Email Address
        </label>
        <input 
          className="w-full px-4 py-3 border-b-2 border-gray-300 focus:outline-none focus:border-purple-500 rounded-md" 
          id="email" 
          type="email" 
          placeholder="Enter email address" 
        />
      </div>
      
      <div className="mb-8">
        <label className="block text-purple-700 text-sm font-semibold mb-2" htmlFor="password">
          Password
        </label>
        <input 
          className="w-full px-4 py-3 border-b-2 border-gray-300 focus:outline-none focus:border-purple-500 rounded-md" 
          id="password" 
          type="password" 
          placeholder="Enter password" 
        />
      </div>
      
      <button 
        onClick={() => navigate('/profile')}
        className="w-full bg-gray-300 text-white py-3 rounded-md font-semibold hover:bg-gray-400 transition duration-300"
      >
        Login
      </button>
    </div>
  );
};

export default LoginPage;
