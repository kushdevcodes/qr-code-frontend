import Navbar from '../../../components/common/Navbar';
import Features from '../../../components/home/Features';
import Hero from '../../../components/home/Hero';
import HowItWorks from '../../../components/home/HowItWorks';
import TypesOfQrCodes from '../../../components/home/TypesOfQrCodes';
import UnlockMoreFeatuers from '../../../components/home/UnlockMoreFeatuers';
import { Helmet } from "react-helmet-async";

const Home = () => {

  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full custom-scrollbar">
      <Helmet>
        <title>QR Code Generator: Create Free QR Code | QR's Only</title>
        <meta name="description" content="Create your QR Codes for Free" />
      </Helmet>
      <Navbar />
      <Hero />
      <HowItWorks />
      <TypesOfQrCodes />
      <Features />
      <UnlockMoreFeatuers />
    </div>
  );
};

export default Home;
