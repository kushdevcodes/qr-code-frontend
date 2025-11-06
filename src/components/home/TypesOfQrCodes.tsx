import {
  AlignLeft,
  AtSign,
  Calendar,
  DollarSign,
  Facebook,
  FileText,
  Image,
  Instagram,
  Link,
  Linkedin,
  MapPin,
  MessageSquare,
  Music,
  Phone,
  Plus,
  Tv,
  Twitter,
  Wifi,
  Youtube,
} from "react-feather";
import whatsapp from "../../assets/social-icons/whatsapp.png";

const qrCodeTypes = [
  { name: "URL", supportIcon: <Link /> },
  { name: "Image", supportIcon: <Image /> },
  { name: "Email", supportIcon: <AtSign /> },
  { name: "Pdf", supportIcon: <FileText /> },
  { name: "Text", supportIcon: <AlignLeft /> },
  { name: "Audio", supportIcon: <Music /> },
  { name: "Youtube", supportIcon: <Youtube /> },
  { name: "Instagram", supportIcon: <Instagram /> },
  { name: "Facebook", supportIcon: <Facebook /> },
  { name: "Twitter", supportIcon: <Twitter /> },
  { name: "Calls", supportIcon: <Phone /> },
  { name: "SMS", supportIcon: <MessageSquare /> },
  { name: "UPI", supportIcon: <DollarSign /> },
  { name: "PPTX", supportIcon: <Tv /> },
  { name: "Maps", supportIcon: <MapPin /> },
  { name: "Calender", supportIcon: <Calendar /> },
  { name: "Wifi", supportIcon: <Wifi /> },
  { name: "Many More", supportIcon: <Plus />, highlightFlag: true },
];

const QrCodeTypeCard = ({ name, supportIcon, highlightFlag }: any) => (
  <div className="w-full">
    <div
      className={`flex flex-col items-center justify-center p-4 sm:p-6 gap-3 sm:gap-4 rounded-xl transition duration-300 ease-in-out cursor-pointer border-2 text-center h-full
      ${
        highlightFlag
          ? "bg-blue-500 text-white border-blue-500 hover:bg-blue-600"
          : "bg-white text-gray-700 border-gray-300 hover:border-blue-500 hover:shadow-lg"
      }`}
    >
      <div
        className={`text-2xl sm:text-3xl ${
          highlightFlag ? "text-white" : "text-gray-800"
        }`}
      >
        {supportIcon}
      </div>
      <p
        className={`text-sm sm:text-base md:text-lg font-semibold select-none ${
          highlightFlag ? "text-white" : "text-gray-700"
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
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-800">
            Multiple types of QR Codes
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mt-3 sm:mt-4">
            Generate different types of QR Codes for all your needs
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-6">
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
};

export default TypesOfQrCodes;
