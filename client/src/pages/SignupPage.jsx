import React from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';

const SignupPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <button 
        onClick={() => navigate(-1)} 
        className="text-purple-600 font-semibold mb-4"
      >
        ← Back
      </button>

      <h2 className="text-3xl font-bold mb-2">Create your PopX account</h2>
      
      <div className="space-y-4 mt-8">
        <InputField label="Full Name" placeholder="Marry Doe" isRequired />
        <InputField label="Phone number" placeholder="9876543210" isRequired />
        <InputField label="Email address" placeholder="marry@gmail.com" isRequired type="email" />
        <InputField label="Password" placeholder="********" isRequired type="password" />
        <InputField label="Company name" placeholder="Company Inc." />
      </div>

      <div className="mt-6">
        <p className="font-semibold mb-2">Are you an Agency?<span className="text-red-500">*</span></p>
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input type="radio" name="agency" className="form-radio text-purple-600" defaultChecked />
            <span className="ml-2">Yes</span>
          </label>
          <label className="flex items-center">
            <input type="radio" name="agency" className="form-radio text-purple-600" />
            <span className="ml-2">No</span>
          </label>
        </div>
      </div>

      <button 
        onClick={() => navigate('/profile')}
        className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold hover:bg-purple-700 transition duration-300 mt-8"
      >
        Create Account
      </button>
    </div>
  );
};

export default SignupPage;
