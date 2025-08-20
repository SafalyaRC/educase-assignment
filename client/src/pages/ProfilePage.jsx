import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <button 
        onClick={() => navigate(-1)} 
        className="text-purple-600 font-semibold mb-4"
      >
        ← Back
      </button>

      <h2 className="text-2xl font-semibold mb-6">Account Settings</h2>
      
      <div className="flex items-center mb-6">
        <div className="relative">
          <img 
            className="w-20 h-20 rounded-full object-cover" 
            src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1887&auto=format&fit=crop" 
            alt="Profile" 
            onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/80x80/EFEFEF/333333?text=MD'; }}
          />
          <button className="absolute bottom-0 right-0 bg-purple-600 rounded-full p-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
              <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        <div className="ml-4">
          <p className="font-bold text-lg">Marry Doe</p>
          <p className="text-gray-500">Marry@Gmail.Com</p>
        </div>
      </div>
      
      <p className="text-gray-600 border-t border-dashed pt-4">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </p>
    </div>
  );
};

export default ProfilePage;
