import { Helmet } from 'react-helmet-async';
import LoginForm from '../../../components/auth/LoginForm';

const Login = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 h-screen w-full flex items-center justify-center">
      <Helmet>
        <title>Login - QR's Only</title>
        <meta
          name="description"
          content="Login securely to your QR's Only account to manage your QR codes, track performance, and create dynamic QR codes."
        />

        <meta name="robots" content="noindex, nofollow, noarchive" />
        <meta property="og:title" content="Login - QR's Only" />

        <meta
          property="og:description"
          content="Access your QR's Only dashboard and manage your QR codes."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qrsonly.com/login" />
        <meta property="og:image" content="https://qrsonly.com/main-logo-small.png" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Login - QR's Only" />
        <meta name="twitter:description" content="Login to your QR's Only account." />
        <meta name="twitter:image" content="https://qrsonly.com/main-logo-small.png" />
      </Helmet>
      <LoginForm />
    </div>
  );
};

export default Login;
