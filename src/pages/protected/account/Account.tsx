import EditAccountDetails from "../../../components/account/EditAccountDetails";
import Navbar from "../../../components/common/Navbar";

const Account = () => {
  return (
    <div className="bg-gradient-to-r from-blue-200 to-pink-200 p-4 md:p-8 min-h-screen w-full">
      <Navbar />
      <EditAccountDetails />
    </div>
  );
};

export default Account;
