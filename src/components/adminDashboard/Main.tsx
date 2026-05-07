import BlogTab from "./tabs/BlogTab";
import { useSearchParams } from "react-router-dom";
import UsersTab from "./tabs/UsersTab";
import SupportTab from "./tabs/SupportTab";
import ContactTab from "./tabs/ContactTab";
import SubscriptionsTab from "./tabs/SubscriptionsTab";
import { useEffect, useState } from "react";
import { Menu, X } from "react-feather";
import HomeTab from "./tabs/HomeTab";

const Main = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const tabParam = searchParams.get("tab") || "home";
  const setActiveTab = (tab: "home" | "blogs" | "users" | "support" | "contact" | "subscriptions") => {
    setSearchParams({ tab });
    setIsOpen(false);
  };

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

  return (
    <div className="flex flex-col md:grid md:grid-cols-5 mt-4 md:mt-8 gap-4 md:gap-8">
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

      <div
        className={`flex flex-col gap-4 fixed top-0 left-0 h-full w-64 bg-[#F5F5F5] rounded-r-2xl p-4 shadow-lg transform transition-transform duration-300 z-50 md:static md:h-auto md:w-auto md:rounded-2xl md:p-4 md:shadow-none
                ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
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
          onClick={() => setActiveTab("blogs")}
          className={`flex px-4 py-3 rounded-xl cursor-pointer font-semibold hover:bg-white text-base md:text-lg transition-all duration-300 ${tabParam === "blogs"
              ? "bg-white shadow-[0_0_20px_rgba(100,100,100,0.5)]"
              : "bg-none"
              }`}
        >
          BLOGS
        </button>

        <button
          onClick={() => setActiveTab("users")}
          className={`flex px-4 py-3 rounded-xl cursor-pointer font-semibold hover:bg-white text-base md:text-lg transition-all duration-300 ${tabParam === "users"
              ? "bg-white shadow-[0_0_20px_rgba(100,100,100,0.5)]"
              : "bg-none"
              }`}
        >
          USERS
        </button>

        <button
          onClick={() => setActiveTab("support")}
          className={`flex px-4 py-3 rounded-xl cursor-pointer font-semibold hover:bg-white text-base md:text-lg transition-all duration-300 ${tabParam === "support"
              ? "bg-white shadow-[0_0_20px_rgba(100,100,100,0.5)]"
              : "bg-none"
              }`}
        >
          SUPPORT
        </button>

        <button
          onClick={() => setActiveTab("contact")}
          className={`flex px-4 py-3 rounded-xl cursor-pointer font-semibold hover:bg-white text-base md:text-lg transition-all duration-300 ${tabParam === "contact"
              ? "bg-white shadow-[0_0_20px_rgba(100,100,100,0.5)]"
              : "bg-none"
              }`}
        >
          CONTACT
        </button>

        <button
          onClick={() => setActiveTab("subscriptions")}
          className={`flex px-4 py-3 rounded-xl cursor-pointer font-semibold hover:bg-white text-base md:text-lg transition-all duration-300 ${tabParam === "subscriptions"
              ? "bg-white shadow-[0_0_20px_rgba(100,100,100,0.5)]"
              : "bg-none"
              }`}
        >
          SUBSCRIPTIONS
        </button>
      </div>

      {/* Right Content */}
      <div className="relative col-span-4 bg-[#F5F5F5]/80 rounded-2xl p-4 md:p-6 overflow-hidden h-auto md:h-[78vh]">
        {tabParam === "home" && (
          <HomeTab />
        )}
        {tabParam === "blogs" && (
          <BlogTab />
        )}
        {tabParam === "users" && (
          <UsersTab />
        )}
        {tabParam === "support" && (
          <SupportTab />
        )}
        {tabParam === "contact" && (
          <ContactTab />
        )}
        {tabParam === "subscriptions" && (
          <SubscriptionsTab />
        )}
      </div>
    </div>
  );
};

export default Main
