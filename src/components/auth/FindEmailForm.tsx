import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { baseUrl } from '../../common/constant';

const FindEmailForm = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFindEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      setError('');
      const response = await fetch(`${baseUrl}/auth/request-forgot-password-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Something went wrong');
        return;
      }

      console.log(data)

      navigate("/verify-otp", {
        state: {
          userId: data.user._id.toString(),
          email: data.user.email,
          purpose: 'forgot_password'
        }
      })

    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="flex flex-col items-center justify-center w-full gap-2 md:gap-4 px-4">
      {/* Header */}
      <div className="flex flex-row items-center mb-4 md:mb-6 gap-2">
        <img
          src="/main-logo-small.png"
          alt="logo"
          className="h-20 w-20 pb-1 object-contain"
        />
        <div className="flex flex-col items-start">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-700">
            ENTER
          </h2>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-700">
            YOUR EMAIL
          </h2>
        </div>
      </div>

      {/* Card */}
      <div className="bg-[#F5F5F5]/80 w-full sm:w-4/6 md:w-3/6 lg:w-2/6 rounded-2xl px-4 md:px-8 pt-6 md:pt-8 pb-6 flex flex-col justify-between shadow-md">
        <form onSubmit={handleFindEmail}>
          {error && (
            <div className="text-red-500 font-normal text-sm mb-4 text-center">
              {error}
            </div>
          )}

          {/* Email Input */}
          <div className="mb-6">
            <input
              type="email"
              className="w-full p-3 md:p-4 rounded-xl focus:outline-none bg-white font-normal text-lg"
              required
              value={email}
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 md:py-4 rounded-xl text-white text-lg md:text-xl font-bold cursor-pointer
            ${isLoading
                ? 'bg-gray-400'
                : 'bg-blue-600 hover:bg-blue-700'
              }`}
          >
            {isLoading ? (
              <div className="flex justify-center items-center">
                <div className="animate-spin w-7 h-7 border-4 border-white rounded-full border-t-transparent" />
              </div>
            ) : (
              'GET OTP'
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-4">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="text-blue-600 hover:underline font-normal"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );

};

export default FindEmailForm;
