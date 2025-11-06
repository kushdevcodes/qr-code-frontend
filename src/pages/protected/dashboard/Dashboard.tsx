import { Helmet } from "react-helmet-async";
import Navbar from "../../../components/common/Navbar";
import Main from "../../../components/dashboard/Main";

const Dashboard = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
      <Helmet>
        <title>Manage QR Codes - QR's Only</title>
        <meta name="description" content="Manage all the QR codes that you have created" />
      </Helmet>
      <Navbar />
      <Main />
    </div>
  );
};

export default Dashboard;
