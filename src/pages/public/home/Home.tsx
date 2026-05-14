import Footer from '../../../components/common/Footer';
import Navbar from '../../../components/common/Navbar';
import FAQs from '../../../components/home/FAQs';
import Features from '../../../components/home/Features';
import Heading from '../../../components/home/Heading';
import Hero from '../../../components/home/Hero';
import HowItWorks from '../../../components/home/HowItWorks';
import ReadyToGetStarted from '../../../components/home/ReadyToGetStarted';
import TypesOfQrCodes from '../../../components/home/TypesOfQrCodes';
import UnlockMoreFeatuers from '../../../components/home/UnlockMoreFeatuers';
import { Helmet } from "react-helmet-async";

const Home = () => {

  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full custom-scrollbar">
      <Helmet>
        <title>QR Code Generator: Create Free QR Code | QR's Only</title>
        <meta name="description" content="Create your QR Codes for Free, track performance, customize colors, logos, and generate static or dynamic QR codes instantly." />
        <meta name="keywords" content="QR code generator, free QR code, dynamic QR code, QR tracking, custom QR codes, QR code maker" />

        <link rel="canonical" href="https://qrsonly.com/" />
        <meta property="og:title" content="Free QR Code Generator | QR's Only" />
        <meta property="og:description" content="Generate free QR codes instantly — dynamic, trackable, customizable. Perfect for business, marketing, restaurants, events." />
        <meta property="og:url" content="https://qrsonly.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://qrsonly.com/main-logo-small.png" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free QR Code Generator | QR's Only" />
        <meta name="twitter:description" content="Create custom and trackable QR codes for free." />
        <meta name="twitter:image" content="https://qrsonly.com/main-logo-small.png" />
      </Helmet>
      <Navbar />
      <Hero />
      <Heading />
      <HowItWorks />
      <UnlockMoreFeatuers />
      <Features />
      <TypesOfQrCodes />
      <ReadyToGetStarted />
      <FAQs />
      <Footer />
    </div>
  );
};

export default Home;
