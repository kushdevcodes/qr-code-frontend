import { Helmet } from 'react-helmet-async';
import RegisterForm from '../../../components/auth/RegisterForm';

const Register = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 h-screen w-full flex items-center justify-center">
      <Helmet>
        <title>Register - QR's Only</title>
        <meta
          name="description"
          content="Create your free QR's Only account to generate custom QR codes, manage dynamic QR codes, and track analytics."
        />

        <meta name="robots" content="noindex, nofollow, noarchive" />

        <meta property="og:title" content="Register - QR's Only" />
        <meta
          property="og:description"
          content="Create your free account and start generating QR codes instantly."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qrsonly.com/register" />
        <meta property="og:image" content="https://qrsonly.com/main-logo-small.png" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Register - QR's Only" />
        <meta name="twitter:description" content="Create your account on QR's Only." />
        <meta name="twitter:image" content="https://qrsonly.com/main-logo-small.png" />
      </Helmet>
      <RegisterForm />
    </div>
  );
};

export default Register;
