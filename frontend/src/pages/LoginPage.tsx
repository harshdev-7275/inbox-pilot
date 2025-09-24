import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

const LoginPage: React.FC = () => {

  

  // if (isLoading) {
  //   return (
  //     <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
  //       <div className="text-lg">Processing authentication...</div>
  //     </div>
  //   );
  // }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="w-full max-w-md p-6 rounded-xl bg-gray-800 shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-6">Login to InboxPilot</h1>
        <p className="text-gray-400 mb-6">
          Connect your email account to start managing campaigns
        </p>
        <button
          // onClick={login}
          className="w-full py-3 mb-4 rounded-lg bg-red-600 hover:bg-red-700 transition-colors font-medium"
        >
          Continue with Google
        </button>
        <button
          onClick={() => {/* TODO: Implement Outlook login */}}
          className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors font-medium"
        >
          Continue with Outlook
        </button>
      </div>
    </div>
  );
};

export default LoginPage