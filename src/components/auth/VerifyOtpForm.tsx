import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { baseUrl } from '../../common/constant';

const VerifyOtpForm = () => {
  const [otp, setOtp] = useState<any>(Array(5).fill(''));
  const [timer, setTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [hasResentOnce, setHasResentOnce] = useState(false);
  const [error, setError] = useState("");
  const inputRefs = useRef<HTMLInputElement[]>([]);
  const navigate = useNavigate();
  const location = useLocation();

  const { userId, email, purpose } = location.state || {};

  const endpoint = purpose === 'email_verification' ? `${baseUrl}/auth/verify-email-otp` : `${baseUrl}/auth/verify-forgot-password-otp`

  const resendEndpoint = purpose === 'email_verification' ? `${baseUrl}/auth/resend-email-otp` : `${baseUrl}/auth/request-forgot-password-otp`;

  useEffect(() => {
    let interval: any;
    if (isResendDisabled) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsResendDisabled(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isResendDisabled]);

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();

    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 5 || !userId) {
      setError('Please enter a valid 5-digit OTP.');
      return;
    }

    try {
      setIsLoading(true);
      setError('');

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, otp: enteredOtp }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'OTP verification failed');

      console.log(data);

      if (purpose == 'email_verification') {
        navigate('/register-success')
      }
      else {
        navigate("/reset-password", {
          state: {
            token: data.resetToken
          }
        });

      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!userId || hasResentOnce) return;

    try {
      setResendLoading(true);
      setError('');

      const body =
        purpose === 'email_verification'
          ? { userId }
          : { email };

      const res = await fetch(resendEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Failed to resend OTP');

      setTimer(30);
      setIsResendDisabled(true);
      setHasResentOnce(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full gap-2 md:gap-4">
      {/* Header */}
      <div className="flex flex-row items-center">
        <img
          src="/main-logo-small.png"
          alt="logo"
          className="h-22 w-22 pb-6 object-contain"
        />
        <div className="flex flex-col items-start">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-700">
            CHECK
          </h2>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-6">
            YOUR EMAIL
          </h2>
        </div>
      </div>

      {/* Card */}
      <div className="bg-[#F5F5F5]/80 w-full sm:w-4/6 md:w-3/6 lg:w-2/6 rounded-2xl px-4 md:px-8 pt-6 md:pt-8 pb-6 flex flex-col justify-between">
        <form onSubmit={handleVerify}>
          {error && (
            <p className="text-red-500 font-normal text-sm mb-4 text-center">
              {error}
            </p>
          )}

          {/* OTP Inputs */}
          <div className="flex justify-center gap-3 md:gap-6 mb-8">
            {otp.map((digit: any, i: any) => (
              <input
                key={i}
                type="text"
                inputMode="numeric"
                maxLength={1}
                // placeholder="0"
                value={digit}
                onChange={(e) => handleChange(e.target.value, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                ref={(el):any => (inputRefs.current[i] = el!)}
                className="w-12 h-12 md:w-14 md:h-14 text-center text-lg font-normal bg-white rounded-xl shadow focus:outline-none"
              />
            ))}
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            disabled={isLoading || !userId}
            className={`w-full py-3 md:py-4 rounded-xl text-white text-xl font-bold
            ${isLoading || !userId
                ? 'bg-gray-400'
                : 'bg-blue-600 hover:bg-blue-700'
              }`}
          >
            {isLoading ? (
              <div className="flex justify-center items-center">
                <div className="animate-spin w-7 h-7 border-4 border-white rounded-full border-t-transparent" />
              </div>
            ) : (
              'VERIFY OTP'
            )}
          </button>
        </form>

        {/* Resend */}
        <p className="text-center text-gray-600 text-sm mt-4">
          Didn’t receive it?
          <button
            onClick={handleResendOtp}
            disabled={isResendDisabled || resendLoading || hasResentOnce || !userId}
            className={`ml-1 cursor-pointer
            ${isResendDisabled || resendLoading || hasResentOnce
                ? 'text-gray-400'
                : 'text-blue-600 hover:underline'
              }`}
          >
            {resendLoading
              ? 'Sending...'
              : hasResentOnce
                ? 'OTP Resent'
                : `Resend OTP ${isResendDisabled ? `in ${timer}s` : ''}`}
          </button>
        </p>
      </div>
    </div>
  );

};

export default VerifyOtpForm;
