import { useParams } from "react-router-dom";
import Navbar from "../../../../components/common/Navbar";
import ShowQrCodeDetails from "../../../../components/qrCodes/ShowQrCodeDetails";
import { Helmet } from "react-helmet-async";

const QrCodeDetails = () => {
    const { id } = useParams();

    return (
        <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
            <Helmet>
                <title>Details of your QR - QR's Only</title>
                <meta name="description" content="Look over all the details of your QR code" />
            </Helmet>
            <Navbar />
            <ShowQrCodeDetails id={id} />
        </div>
    );
};

export default QrCodeDetails;
