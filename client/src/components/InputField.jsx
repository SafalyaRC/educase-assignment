import React from 'react';

const InputField = ({ label, placeholder, type = 'text', isRequired = false }) => (
  <div>
    <label className="block text-purple-700 text-sm font-semibold mb-1">
      {label} {isRequired && <span className="text-red-500">*</span>}
    </label>
    <input 
      className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-purple-500 rounded-md" 
      type={type} 
      placeholder={placeholder}
    />
  </div>
);

export default InputField;
