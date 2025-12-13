import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'react-feather';
import { Link, useNavigate } from 'react-router-dom';
import { baseUrl, googleClientId } from '../../common/constant';
import { useAuth } from '../../context/AuthContext';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { login } = useAuth();

  useEffect(() => {
    /* global google */
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: (res: any) => handleGoogleLogin(res.credential),
      });

      window.google.accounts.id.renderButton(
        document.getElementById("googleLoginBtn"),
        {
          type: "standard", 
          width: "300",
          theme: "outline",
          size: "large",
          shape: "pill",
          text: "continue_with",
          logo_alignment: "center",
        }
      );
    }
  }, []);

  const handleGoogleLogin = async (googleToken: any) => {
    try {
      setError("");
      setIsLoading(true);

      const res = await fetch(`${baseUrl}/auth/google-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: googleToken }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Google login failed");
        setIsLoading(false);
        return;
      }

      login(data.token, data.user);
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      setError("Google login failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      setError('');
      const response = await fetch(`${baseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Login failed');
        setIsLoading(false);
        return;
      }

      login(data.token, data.user);
      navigate("/dashboard")

    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className='flex flex-col items-center justify-center w-full gap-2 md:gap-4'>
      <div className='flex flex-row items-center'>
        <img src="/main-logo-small.png" alt="logo" className="h-26 w-26 pb-6 object-contain" />
        <div className='flex flex-col items-start'>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-700">WELCOME BACK</h2>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-700 mb-6">
            TO QR'S ONLY
          </h2>
        </div>
      </div>

      <div className="bg-[#F5F5F5]/80 w-full sm:w-4/6 md:w-3/6 lg:w-2/6 rounded-2xl px-4 md:px-8 pt-4 md:pt-8 pb-4 flex flex-col justify-between">

        <div className='flex items-center justify-center'>
          <div id="googleLoginBtn" className='flex w-full items-center justify-center' style={{ minHeight: '44px' }}></div>
        </div>

        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative bg-[#F5F5F5]/80 px-3 text-gray-600 font-normal text-sm">
            OR CONTINUE WITH EMAIL
          </div>
        </div>

        <div>
          <form onSubmit={handleLogin}>
            {error && (
              <div className="text-red-500 font-normal text-sm mb-4 text-center">
                {error}
              </div>
            )}
            <div className="mb-4 md:mb-8">
              <input
                type="email"
                className="w-full p-3 md:p-4 rounded-xl focus:outline-none bg-[#FFFFFF] font-normal text-lg"
                required
                value={email}
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="relative mb-2">
              <input
                type={showPassword ? 'text' : 'password'}
                className="w-full p-3 md:p-4 rounded-xl focus:outline-none bg-[#FFFFFF] font-normal text-lg"
                required
                value={password}
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-4 mb-5  flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>

              <div className="text-right items-baseline">
                <Link
                  to="/find-email"
                  className="text-[#036AFF] font-normal text-sm hover:underline items-baseline"
                >
                  Forgot Your Password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className={`w-full py-3 md:py-4 rounded-xl hover:bg-blue-700 cursor-pointer ${isLoading ? 'bg-gray-400' : 'bg-blue-600'
                } text-white text-xl font-bold`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex justify-center items-center">
                  <div className="spinner-border animate-spin w-7 h-7 border-4 border-white rounded-full border-t-transparent" />
                </div>
              ) : (
                'LOGIN'
              )}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-4">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 hover:underline font-normal">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
