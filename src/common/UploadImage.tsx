import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext"; // wherever your token comes from
import { baseUrl } from "./constant";
import facebookLogo from "../assets/social-icons/facebook.png";
import instagramLogo from "../assets/social-icons/instagram.png";
import linkedinLogo from "../assets/social-icons/linkedin2.png";
import spotifyLogo from "../assets/social-icons/spotify.png";
import youtubeLogo from "../assets/social-icons/youtube.png";
import telegramLogo from "../assets/social-icons/telegram.png";
import whatsappLogo from "../assets/social-icons/whatsapp.png";
import twitterLogo from "../assets/social-icons/twitter.png";
import googleMapsLogo from "../assets/social-icons/google-maps.png";
import tittokLogo from "../assets/social-icons/tiktok.png";
import pinterestLogo from "../assets/social-icons/pinterest.png";
import { X } from "react-feather";


const UploadImage = ({ onUpload }: { onUpload: (url: string) => void }) => {
  const [loading, setLoading] = useState(false);
  const { token } = useAuth(); // 👈 get token
  const [selectedLogo, setSelectedLogo] = useState<string | null>(null);

  const presetLogos = [
    { name: "Facebook", src: facebookLogo },
    { name: "Instagram", src: instagramLogo },
    { name: "LinkedIn", src: linkedinLogo },
    { name: "Spotify", src: spotifyLogo },
    { name: "YouTube", src: youtubeLogo },
    { name: "Telegram", src: telegramLogo},
    { name: "Whatsapp", src: whatsappLogo},
    { name: "Twitter", src: twitterLogo},
    { name: "Google Maps", src: googleMapsLogo},
    { name: "TikTok", src: tittokLogo},
    { name: "Pinterest", src: pinterestLogo}
  ];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${baseUrl}/upload/logo/image`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`, // 👈 IMPORTANT
        },
      });

      onUpload(res.data.url);
      setSelectedLogo(null);
    } catch (err: any) {
      console.error("Upload failed:", err.response?.data || err.message);
      alert("Upload failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handlePresetClick = (src: string) => {
    setSelectedLogo(src);
    onUpload(src);
  };

  const handleCancel = () => {
    // setUploadedUrl(null);
    setSelectedLogo(null);
    onUpload(""); // clear logo in parent
    setLoading(false);

    // also clear input value
    const input = document.getElementById("file-upload") as HTMLInputElement;
    if (input) input.value = "";
  };

  // return (
  //   <div className="my-4">
  //     <label
  //       htmlFor="file-upload"
  //       className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-400 cursor-pointer hover:border-blue-500 bg-white rounded-2xl transition"
  //     >
  //       <p className="text-gray-600 text-sm">
  //         {loading ? "Uploading..." : "Click or drag file to upload"}
  //       </p>
  //       <p className="text-xs text-gray-400 mt-1">PNG, JPG, JPEG allowed</p>
  //     </label>

  //     {/* hidden input */}
  //     <input
  //       id="file-upload"
  //       type="file"
  //       accept="image/*"
  //       onChange={handleFileChange}
  //       className="hidden"
  //     />

  //     <button
  //       type="button"
  //       onClick={handleCancel}
  //       className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition mt-2"
  //     >
  //       Cancel
  //     </button>
  //   </div>

  // );

  return (
    <div className="mt-6 w-full">
      {/* Section title */}
      <h3 className="text-sm font-semibold text-gray-800 mb-3 text-start">
        Choose a Logo
      </h3>

      {/* Preset logos grid */}
      <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-12 gap-3 sm:gap-3 mb-6">
        {presetLogos.map((logo) => (
          <div
            key={logo.name}
            onClick={() => handlePresetClick(logo.src)}
            className={`p-6 md:p-3 rounded-xl cursor-pointer flex items-center justify-center bg-white transition border-2 hover:border-gray-500 ${selectedLogo === logo.src
                ? "border-blue-500"
                : "border-gray-200"
              }`}
          >
            <img
              src={logo.src}
              alt={logo.name}
              className="object-contain"
            />
          </div>
        ))}

        <div className="flex justify-center w-full">
        <button
          type="button"
          onClick={handleCancel}
          className={`p-3 rounded-xl cursor-pointer flex items-center justify-center w-full bg-white transition border-2 border-gray-200 hover:border-gray-500`}
        >
          <X className="w-full h-full" />
        </button>
      </div>
      </div>

      <div className="text-center text-gray-500 mb-4">or upload your own logo</div>

      {/* Upload area */}
      <label
        htmlFor="file-upload"
        className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-400 cursor-pointer hover:border-blue-500 bg-white rounded-2xl transition"
      >
        <p className="text-gray-600 text-sm">
          {loading ? "Uploading..." : "Click or drag file to upload"}
        </p>
        <p className="text-xs text-gray-400 mt-1">PNG, JPG, JPEG allowed</p>
      </label>

      <input
        id="file-upload"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

export default UploadImage;
