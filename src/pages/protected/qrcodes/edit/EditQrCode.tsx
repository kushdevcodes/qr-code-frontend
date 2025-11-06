import { useParams } from "react-router-dom";
import Navbar from "../../../../components/common/Navbar";
import EditQrCodeForm from "../../../../components/qrCodes/EditQrCodeForm";
import { Helmet } from "react-helmet-async";

const EditQrCode = () => {
    const { id } = useParams();

    return (
        <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
            <Helmet>
                <title>Edit your QR code - QR's Only</title>
                <meta name="description" content="Edit the name, data, colors, pattern and many more options of your QR code" />
            </Helmet>
            <Navbar />
            <EditQrCodeForm id={id} />
        </div>
    );
};

export default EditQrCode;
