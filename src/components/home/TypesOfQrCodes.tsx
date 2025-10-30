import { AlignLeft, AtSign, Calendar, DollarSign, Facebook, FileText, Image, Instagram, Link, Linkedin, MapPin, MessageSquare, Music, Phone, PhoneCall, Plus, Tv, Twitter, Wifi, Youtube } from "react-feather";
import whatsapp from "../../assets/social-icons/whatsapp.png";

const qrCodeTypes = [
    { name: 'URL', supportIcon: <Link />, },
    { name: 'Image', supportIcon: <Image /> },
    { name: 'Email', supportIcon: <AtSign /> },
    { name: 'Pdf', supportIcon: <FileText /> },
    { name: 'Text', supportIcon: <AlignLeft />, },
    { name: 'Audio', supportIcon: <Music /> },

    { name: 'Youtube', supportIcon: <Youtube /> },
    { name: 'Instagram', supportIcon: <Instagram /> },
    { name: 'Facebook', supportIcon: <Facebook /> },
    { name: 'Twitter', supportIcon: <Twitter /> },
    { name: 'Calls', supportIcon: <Phone /> },
    { name: 'SMS', supportIcon: <MessageSquare /> },

    { name: 'UPI', supportIcon: <DollarSign /> },
    { name: 'PPTX', supportIcon: <Tv /> },
    { name: 'Maps', supportIcon: <MapPin /> },
    { name: 'Calender', supportIcon: <Calendar /> },
    { name: 'Wifi', supportIcon: <Wifi /> },
    { name: 'Many More', supportIcon: <Plus />, highlightFlag: true },
];

const QrCodeTypeCard = ({ name, supportIcon, highlightFlag }: any) => (
  <div>
    <div
      className={`flex flex-col items-center justify-center p-6 gap-4 rounded-xl transition duration-300 ease-in-out cursor-pointer h-36 border-2 
      ${
        highlightFlag
          ? 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600'
          : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500 hover:shadow-lg'
      }`}
    >
      <div className={`text-2xl ${highlightFlag ? 'text-white' : 'text-gray-800'}`}>
        {supportIcon}
      </div>
      <p
        className={`text-lg font-semibold text-center select-none ${
          highlightFlag ? 'text-white' : 'text-gray-700'
        }`}
      >
        {name}
      </p>
    </div>
  </div>
);


const TypesOfQrCodes = () => {
    return (
        <div className="p-4 md:p-8 bg-[#F5F5F5]/80 mt-4 md:mt-8 rounded-2xl">
            <div className="max-w-7xl mx-auto">

                {/* Title structure similar to the image (optional, but good for context) */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800">
                        Multiple types of QR Codes
                    </h1>
                    <p className="text-lg text-gray-600 mt-4">
                        Generate different types of QR Codes for all the varying needs
                    </p>
                </div>

                {/* The Grid Container: Renders 4 columns on mobile/tablet, 8 on large screens */}
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4 lg:gap-6">
                    {qrCodeTypes.map((type, index) => (
                        <QrCodeTypeCard
                            key={index}
                            name={type.name}
                            supportIcon={type.supportIcon}
                            highlightFlag={type.highlightFlag}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default TypesOfQrCodes