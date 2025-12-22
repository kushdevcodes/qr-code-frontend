import { useState } from 'react';
import { Eye, EyeOff } from 'react-feather';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { baseUrl } from '../../common/constant';

const ResetPasswordForm = () => {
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
  const location = useLocation();

  const token = location.state?.token;

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      setError('Some issue. Please request password reset again.');
      return;
    }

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

      const res = await fetch(`${baseUrl}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ newPassword: password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Password reset failed');

      navigate('/login');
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
            NEW PASSWORD
          </h2>
        </div>
      </div>

      {/* Card */}
      <div className="bg-[#F5F5F5]/80 w-full sm:w-4/6 md:w-3/6 lg:w-2/6 rounded-2xl px-4 md:px-8 pt-6 md:pt-8 pb-6 flex flex-col justify-between shadow-md">
        <form onSubmit={handleResetPassword}>
          {error && (
            <p className="text-red-500 font-normal text-sm mb-4 text-center">
              {error}
            </p>
          )}

          {/* New Password */}
          <div className="mb-6 relative">
            <input
              type={showPassword ? 'text' : 'password'}
              className="w-full p-3 md:p-4 rounded-xl focus:outline-none bg-white text-lg"
              required
              value={password}
              placeholder="New Password"
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setTimeout(() => setPasswordFocused(false), 150)}
              onChange={(e) => handlePasswordChange(e.target.value)}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-4 flex items-center text-gray-600"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>

            {/* Password Rules */}
            {passwordFocused && (
              <div
                className="
                md:absolute md:top-0 md:left-full md:ml-4
                mt-3 md:mt-0
                w-full md:w-64
                p-4 rounded-xl bg-white shadow-lg border border-gray-200 z-10
              "
              >
                <p className={validation.length ? 'text-green-600 text-sm' : 'text-red-500 text-sm'}>
                  {validation.length ? '✅' : '❌'} At least 8 characters
                </p>
                <p className={validation.uppercase ? 'text-green-600 text-sm' : 'text-red-500 text-sm'}>
                  {validation.uppercase ? '✅' : '❌'} One uppercase letter
                </p>
                <p className={validation.lowercase ? 'text-green-600 text-sm' : 'text-red-500 text-sm'}>
                  {validation.lowercase ? '✅' : '❌'} One lowercase letter
                </p>
                <p className={validation.number ? 'text-green-600 text-sm' : 'text-red-500 text-sm'}>
                  {validation.number ? '✅' : '❌'} One number
                </p>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-6 relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              className="w-full p-3 md:p-4 rounded-xl focus:outline-none bg-white text-lg"
              required
              value={confirmPassword}
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-4 flex items-center text-gray-600"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={isLoading || !token}
            className={`w-full py-3 md:py-4 rounded-xl text-white text-lg md:text-xl font-bold cursor-pointer
            ${isLoading || !token
                ? 'bg-gray-400'
                : 'bg-blue-600 hover:bg-blue-700'
              }`}
          >
            {isLoading ? (
              <div className="flex justify-center items-center">
                <div className="animate-spin w-7 h-7 border-4 border-white rounded-full border-t-transparent" />
              </div>
            ) : (
              'RESET PASSWORD'
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 mt-4 text-sm">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:underline font-normal">
            Register
          </Link>
        </p>
      </div>
    </div>
  );

};

export default ResetPasswordForm;
