import { useEffect, useState } from "react";
import HomeTab from "./tabs/HomeTab";
import QrCodeTab from "./tabs/QrCodeTab";
import { useSearchParams } from "react-router-dom";
import { Menu, Package, X } from "react-feather"; // Feather icons
import { baseUrl } from "../../common/constant";
import { useAuth } from "../../context/AuthContext";
import PlanTab from "./tabs/PlanTab";
import Skeleton from "../common/Skeletion";

const Main = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [usage, setUsage] = useState<any>(null);
  const [usageLoading, setUsageLoading] = useState(true);
  const tabParam = searchParams.get("tab") || "home";
  const setActiveTab = (tab: "home" | "qr" | "plan") => {
    setSearchParams({ tab });
    setIsOpen(false); // close sidebar when a tab is selected (on mobile)
  };

  const [isOpen, setIsOpen] = useState(false);

  const { token } = useAuth();

  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const res = await fetch(`${baseUrl}/usage`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        console.log(data);
        setUsage(data);
      } catch (err) {
        console.error("Failed to fetch usage");
      } finally {
        setUsageLoading(false);
      }
    };

    fetchUsage();
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // cleanup just in case component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (usageLoading) {
    return (
      <div className="flex flex-col md:grid md:grid-cols-5 mt-4 md:mt-8 gap-4 md:gap-8">

        {/* Mobile Navbar Skeleton */}
        <div className="md:hidden flex items-center justify-between w-fit gap-4 bg-[#F5F5F5]/80 rounded-2xl px-4 py-3 shadow">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-6 rounded-md" />
        </div>

        {/* Sidebar Skeleton */}
        <div className="hidden md:flex flex-col justify-between gap-4 bg-[#F5F5F5]/80 rounded-2xl p-4">
          <div className="flex flex-col gap-4">
            <Skeleton className="h-12 w-full rounded-xl" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>

          <Skeleton className="h-16 w-full rounded-xl" />
        </div>

        {/* Main Content Skeleton */}
        <div className="col-span-4 bg-[#F5F5F5]/80 rounded-2xl p-4 md:p-6 h-[78vh]">
          <div className="flex flex-col gap-6">
          </div>
        </div>
      </div>
    )
  };
  if (!usage) return null;

  return (
    <div className="flex flex-col md:grid md:grid-cols-5 mt-4 md:mt-8 gap-4 md:gap-8">
      {/* Mobile Navbar */}
      <div className="flex items-center justify-between w-fit gap-4 md:hidden bg-[#F5F5F5]/80 rounded-2xl px-4 py-3 shadow">
        <h1 className="font-bold text-lg">{tabParam.toUpperCase()}</h1>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}


      {/* Sidebar */}
      <div
        className={`flex flex-col justify-between gap-4 fixed top-0 left-0 h-full w-64 bg-[#F5F5F5] rounded-r-2xl p-4 shadow-lg transform transition-transform duration-300 z-50 md:static md:h-auto md:w-auto md:rounded-2xl md:p-4 md:shadow-none
                ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="flex flex-col gap-4">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex px-4 py-3 rounded-xl cursor-pointer font-semibold hover:bg-white text-base md:text-lg transition-all duration-300 ${tabParam === "home"
              ? "bg-white shadow-[0_0_20px_rgba(100,100,100,0.5)]"
              : "bg-none"
              }`}
          >
            HOME
          </button>

          <button
            onClick={() => setActiveTab("qr")}
            className={`flex px-4 py-3 rounded-xl cursor-pointer font-semibold hover:bg-white text-base md:text-lg transition-all duration-300 ${tabParam === "qr"
              ? "bg-white shadow-[0_0_20px_rgba(100,100,100,0.5)]"
              : "bg-none"
              }`}
          >
            QR
          </button>
        </div>
        <button
          onClick={() => setActiveTab("plan")}
          className={`${usage.plan.toUpperCase() != "FREE" ? "" : "cursor-pointer"}flex flex-col px-4 py-3 rounded-xl font-semibold hover:bg-white text-base md:text-lg transition-all duration-300 bg-white shadow-[0_0_20px_rgba(100,100,100,0.5)]`}
          disabled={usage.plan.toUpperCase() != "FREE"}
        >
          <div className="flex itmes-center gap-2 font-semibold">
            <Package className="size-6" />
            {usage.plan.toUpperCase() == "FREE" ? "UPGRADE" : usage.plan.toUpperCase()}
          </div>

          {/* <p>
            QR Codes: {usage.qrCodes.used} / {usage.qrCodes.limit}
          </p> */}

          {/* {usage.scans.limit !== Infinity && (
            <p>
              Scans this month: {usage.scans.used} / {usage.scans.limit}
            </p>
          )} */}

          {/* {usage.scans.limit !== Infinity && (
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-black h-2 rounded-full"
                style={{
                  width: `${(usage.scans.used / usage.scans.limit) * 100
                    }%`,
                }}
              />
            </div>
          )} */}
        </button>
      </div>

      {/* Right Content */}
      <div className="relative col-span-4 bg-[#F5F5F5]/80 rounded-2xl p-4 md:p-6 overflow-hidden h-auto md:h-[78vh]">
        {tabParam === "home" && <HomeTab usage={usage} usageLoading={usageLoading} />}
        {tabParam === "qr" && <QrCodeTab usage={usage} />}
        {tabParam === "plan" && <PlanTab usage={usage} />}
      </div>
    </div>
  );
};

export default Main;
