import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'react-feather';
import { Link, useNavigate } from 'react-router-dom';
import { baseUrl, googleClientId } from '../../common/constant';
import { useAuth } from '../../context/AuthContext';

const RegisterForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [validation, setValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
  });
  const navigate = useNavigate();

  const { login } = useAuth();

  const handleGoogleRegister = async (googleToken: any) => {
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
        setError(data.message || "Google signup failed");
        return;
      }

      // navigate("/register-success");
      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Google signup failed.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: (res: any) => handleGoogleRegister(res.credential),
      });

      window.google.accounts.id.renderButton(
        document.getElementById("googleRegisterBtn"),
        {
          type: "standard",
          theme: "outline",
          size: "large",
          shape: "pill",
          width: "300",
          text: "continue_with",
          logo_alignment: "center",
        }
      );
    }
  }, []);


  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const rules = validatePassword(password);

    if (!rules.length || !rules.uppercase || !rules.lowercase || !rules.number) {
      setError('Password does not meet security requirements.');
      return;
    }

    try {
      setIsLoading(true);
      setError('');

      const res = await fetch(`${baseUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role: 'user' }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Registration failed.');

      navigate("/verify-otp", {
        state: {
          userId: data.user._id.toString(),
          purpose: 'email_verification'
        }
      })
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setValidation(validatePassword(value));
  };

  const validatePassword = (password: string) => {
    return {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
    };
  };

  return (
    <div className='flex flex-col items-center justify-center w-full gap-2 md:gap-4'>
      <div className='flex flex-row items-center'>
        <img src="/main-logo-small.png" alt="logo" className="h-26 w-26 pb-6 object-contain" />
        <div className='flex flex-col items-start'>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-700">LET'S</h2>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-700 mb-6">
            GET STARTED
          </h2>
        </div>
      </div>

      <div className="bg-[#F5F5F5]/80 w-full sm:w-4/6 md:w-3/6 lg:w-2/6 rounded-2xl px-4 md:px-8 pt-4 md:pt-8 pb-4 flex flex-col justify-between">

        <div className='flex items-center justify-center'>
          <div id="googleRegisterBtn" className='flex w-full items-center justify-center' style={{ minHeight: '44px' }}></div>
        </div>

        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative bg-[#F5F5F5]/80 px-3 text-gray-600 font-semibold text-sm">
            OR CONTINUE WITH EMAIL
          </div>
        </div>

        <div>
          <form onSubmit={handleRegister}>
            {error && (
              <p className="text-red-500 font-semibold text-sm mb-4 text-center">{error}</p>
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

            <div className="mb-4 md:mb-8 relative">
              <input
                type={showPassword ? 'text' : 'password'}
                className="w-full p-3 md:p-4 rounded-xl focus:outline-none bg-[#FFFFFF] font-normal text-lg"
                required
                value={password}
                placeholder="Password"
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setTimeout(() => setPasswordFocused(false), 100)}
                onChange={(e) => handlePasswordChange(e.target.value)}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-4 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>

              {passwordFocused && (
                <div className="absolute top-full md:top-0 left-0 md:left-full mt-4 md:mt-0 ml-0 md:ml-4 w-52 p-4 rounded-xl bg-white shadow-lg border border-gray-200 z-10">
                  <div className="md:hidden absolute left-4 -top-2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-white"></div>

                  <div className="hidden md:block absolute -left-2 md:-left-2 top-0 md:top-4 w-0 h-0 md:border-t-8 md:border-b-8 md:border-r-8 md:border-t-transparent md:border-b-transparent md:border-r-white"></div>

                  <p className={`${validation.length ? 'text-green-600 text-sm' : 'text-red-500 text-sm'}`}>
                    {validation.length ? '✅' : '❌'} At least 8 characters
                  </p>
                  <p className={`${validation.uppercase ? 'text-green-600 text-sm' : 'text-red-500 text-sm'}`}>
                    {validation.uppercase ? '✅' : '❌'} One uppercase letter
                  </p>
                  <p className={`${validation.lowercase ? 'text-green-600 text-sm' : 'text-red-500 text-sm'}`}>
                    {validation.lowercase ? '✅' : '❌'} One lowercase letter
                  </p>
                  <p className={`${validation.number ? 'text-green-600 text-sm' : 'text-red-500 text-sm'}`}>
                    {validation.number ? '✅' : '❌'} One number
                  </p>
                </div>
              )}
            </div>

            <div className="mb-4 md:mb-8 relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                className="w-full p-3 md:p-4 rounded-xl focus:outline-none bg-[#FFFFFF] font-normal text-lg"
                required
                value={confirmPassword}
                placeholder="Confirm Password"
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-4 flex items-center"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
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
                'REGISTER'
              )}
            </button>
          </form>

          <p className="text-center text-gray-500 mt-4 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:underline font-normal">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
