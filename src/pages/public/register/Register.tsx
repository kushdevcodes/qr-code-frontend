import { Helmet } from 'react-helmet-async';
import RegisterForm from '../../../components/auth/RegisterForm';

const Register = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 h-screen w-full flex items-center justify-center">
      <Helmet>
        <title>Register - QR's Only</title>
        <meta name="description" content="Create your free account on QR's Only" />
      </Helmet>
      <RegisterForm />
    </div>
  );
};

export default Register;
