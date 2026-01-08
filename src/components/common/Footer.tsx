import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#F5F5F5]/80 mt-4 md:mt-8 rounded-2xl p-6 md:p-8">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
        <div className="col-span-2 md:col-span-2">
          <div
            className="text-2xl font-bold text-gray-900 cursor-pointer flex items-center gap-3"
            onClick={() => navigate("/")}
          >
            <img
              src="/main-logo.png"
              alt="logo"
              className="w-7 h-7 object-contain"
            />
            <span>QR'S ONLY</span>
          </div>
          <p className="mt-4 text-gray-700 text-sm leading-relaxed">
            Generate fully customizable QR Codes with custom colors, logos, and
            patterns, allowing your customers to scan them and provide you with
            essential user analytics.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Product</h3>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/static-qr-codes")}>Static QR Code</li>
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/dynamic-qr-codes")}>Dynamic QR Codes</li>
            <li className="hover:text-black cursor-pointer">Features</li>
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/pricing")}>Pricing</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Resources</h3>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/blog")}>Blog</li>
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/qr-code-placement")}>QR Code Placement</li>
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/qr-code-use-cases")}>QR Code Use Cases</li>
            <li className="hover:text-black cursor-pointer"></li>
            <li className="hover:text-black cursor-pointer"></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Support</h3>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/contact-us")}>Contact Us</li>
            <li className="hover:text-black cursor-pointer">Guides</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">About Us</h3>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/terms-and-conditions")}>Terms and Conditions</li>
            <li className="hover:text-black cursor-pointer" onClick={() => navigate("/privacy-policy")}>Privacy Policy</li>
            <li className="hover:text-black cursor-pointer"></li>
          </ul>
        </div>
      </div>

      <div className=" mt-8 pt-4 text-sm text-gray-400">
        © QR'S ONLY {new Date().getFullYear()}. All rights reserved. QR Code is a registered trademark of DENSO WAVE INCORPORATED
      </div>
    </footer>
  );
};

export default Footer;
