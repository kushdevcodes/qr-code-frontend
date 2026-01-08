import Footer from "../../../components/common/Footer";
import Navbar from "../../../components/common/Navbar";
import DynamicQrCodesMain from "../../../components/dynamicQrCode/DynamicQrCodeMain";

const DynamicQrCodes = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 h-full w-full">
      <Navbar />
      <DynamicQrCodesMain />
      <Footer />
    </div>
  );
}

export default DynamicQrCodes