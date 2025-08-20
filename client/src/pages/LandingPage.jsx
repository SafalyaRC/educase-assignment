import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8 flex flex-col h-[80vh] justify-end">
      <h1 className="text-3xl font-bold mb-2">Welcome to PopX</h1>
      <p className="text-gray-500 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      
      <button 
        onClick={() => navigate('/signup')}
        className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold hover:bg-purple-700 transition duration-300 mb-3"
      >
        Create Account
      </button>
      
      <button 
        onClick={() => navigate('/login')}
        className="w-full bg-purple-200 text-purple-800 py-3 rounded-md font-semibold hover:bg-purple-300 transition duration-300"
      >
        Already Registered? Login
      </button>
    </div>
  );
};

export default LandingPage;
