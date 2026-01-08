import Footer from "../../../components/common/Footer";
import Navbar from "../../../components/common/Navbar";
import StaticQrCodesMain from "../../../components/staticQrCode/StaticQrCodesMain";

const StaticQrCodes = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 h-full w-full">
      <Navbar />
      <StaticQrCodesMain />
      <Footer />
    </div>
  );
}

export default StaticQrCodes