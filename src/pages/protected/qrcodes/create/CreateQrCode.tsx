import { Helmet } from "react-helmet-async";
import Navbar from "../../../../components/common/Navbar";
import CreateQrCodeForm from "../../../../components/qrCodes/CreateQrCodeForm";

const CreateQrCode = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
      <Helmet>
        <title>Create QR Code - QR's Only</title>
        <meta name="description" content="Create your QR code based on your specific type of requirement" />
      </Helmet>
      <Navbar />
      <CreateQrCodeForm />
    </div>
  );
};

export default CreateQrCode;
