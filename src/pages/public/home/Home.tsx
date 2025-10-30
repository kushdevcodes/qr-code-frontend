import Navbar from '../../../components/common/Navbar';
import Hero from '../../../components/home/Hero';
import HowItWorks from '../../../components/home/HowItWorks';
import TypesOfQrCodes from '../../../components/home/TypesOfQrCodes';
import UnlockMoreFeatuers from '../../../components/home/UnlockMoreFeatuers';

const Home = () => {

  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full custom-scrollbar">
      <Navbar />
      <Hero />
      <HowItWorks />
      <UnlockMoreFeatuers />
      <TypesOfQrCodes />
    </div>
  );
};

export default Home;
