import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'react-feather';

// Define the duration in milliseconds for the automatic redirect
const REDIRECT_DELAY = 5000; // 5 seconds

const RegisterSuccess = () => {
  const navigate = useNavigate();

  // Function to handle the redirect to the login page
  const redirectToLogin = () => {
    navigate('/login');
  };

  // useEffect hook for the automatic redirect
  useEffect(() => {
    const timer = setTimeout(() => {
      redirectToLogin();
    }, REDIRECT_DELAY);

    // Cleanup function to clear the timer if the component unmounts
    return () => clearTimeout(timer);
  }, []); // Empty dependency array means this runs only once on mount

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-200 to-pink-200 p-8 h-screen w-full'>
      <div className="bg-[#F5F5F5]/80 p-4 md:p-8 rounded-2xl w-full max-w-md text-center">
        
        {/* Success Icon */}
        <CheckCircle 
          className="text-green-500 mx-auto mb-6" 
          size={64} 
          strokeWidth={2.5}
        />

        {/* Title and Message */}
        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Thank You for Registering!
        </h2>
        <p className="text-gray-600 mb-8 text-lg">
          Your account has been successfully created.
        </p>
        <p className="text-gray-500 mb-8 text-sm">
          You will be automatically redirected to the login page in {REDIRECT_DELAY / 1000} seconds.
        </p>

        {/* Manual Redirect Button */}
        <button
          onClick={redirectToLogin}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition duration-150 text-white text-xl font-bold focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer"
        >
          Go to Login Now
        </button>

      </div>
    </div>
  );
};

export default RegisterSuccess;