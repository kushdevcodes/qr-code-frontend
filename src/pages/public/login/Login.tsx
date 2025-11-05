import { Helmet } from 'react-helmet-async';
import LoginForm from '../../../components/auth/LoginForm';

const Login = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 h-screen w-full flex items-center justify-center">
      <Helmet>
        <title>Login - QR's Only</title>
        <meta name="description" content="Login to your free account on QR's Only" />
      </Helmet>
      <LoginForm />
    </div>
  );
};

export default Login;
