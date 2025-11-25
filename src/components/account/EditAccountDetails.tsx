import { useState, useEffect } from "react";
import axios from "axios";
import { baseUrl } from "../../common/constant";
import { useAuth } from "../../context/AuthContext";
import PhoneInput from "react-phone-input-2";
import 'react-phone-input-2/lib/high-res.css';

const EditAccountDetails = () => {
  const [activeTab, setActiveTab] = useState<"profile" | "billing">("profile");
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    country: "",
    companyName: "",
    dob: "",
    website: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [defaultCountry, setDefaultCountry] = useState("in");

  const { token } = useAuth()

  useEffect(() => {
    // Detect country from IP
    fetch("https://ipapi.co/json/")
      .then(res => res.json())
      .then(data => {
        if (data.country_code) {
          setDefaultCountry(data.country_code.toLowerCase());
        }
      })
      .catch(() => {
        setDefaultCountry("us");
      });
  }, []);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const { data } = await axios.get(`${baseUrl}/user`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser({
          ...data,
          dob: data.dob ? new Date(data.dob).toISOString().split("T")[0] : "",
        });
      } catch (err) {
        console.error(err);
        setMessage("Failed to load user details");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [token]);

  const handleChange = (e: any) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const { data } = await axios.put(
        `${baseUrl}/user/edit`,
        {
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          country: user.country,
          companyName: user.companyName,
          dob: user.dob,
          website: user.website,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage("Profile updated successfully ✅");
      setUser({
        ...data.user,
        dob: data.user.dob
          ? new Date(data.user.dob).toISOString().split("T")[0]
          : "",
      });
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile ❌");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your account?")) return;

    try {
      await axios.delete(`${baseUrl}/user/delete`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      localStorage.removeItem("token");
      alert("Account deleted successfully");
      window.location.href = "/"; // redirect to homepage or login
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete account ❌");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64 text-gray-600">
        Loading user details...
      </div>
    );

  return (
    <div className="mx-auto mt-4 md:mt-8 bg-[#F5F5F5]/80 min-h-[78vh] rounded-2xl p-8 max-w-4xl">
      <div className="flex gap-4 mb-6 pb-2">
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-2 rounded-t-lg font-semibold ${activeTab === "profile"
            ? "border-b-4 border-blue-600 text-blue-600"
            : "text-gray-500"
            }`}
        >
          Profile
        </button>

        <button
          onClick={() => setActiveTab("billing")}
          className={`px-4 py-2 rounded-t-lg font-semibold ${activeTab === "billing"
            ? "border-b-4 border-blue-600 text-blue-600"
            : "text-gray-500"
            }`}
        >
          Billing
        </button>
      </div>

      <div className="">
        {activeTab === "profile" && (
          <>
            {message && (
              <div
                className={`mb-4 text-center ${message.includes("✅") ? "text-green-600" : "text-red-600"
                  }`}
              >
                {message}
              </div>
            )}

            <div className="grid grid-cols- md:grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={user.firstName}
                onChange={handleChange}
                className="border border-gray-500 p-2 rounded"
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={user.lastName}
                onChange={handleChange}
                className="border p-2 border-gray-500 rounded"
              />

              <PhoneInput
                country={defaultCountry}
                value={user.phone || ""}
                onChange={(phone) => setUser({ ...user, phone: `+${phone}` })}
                inputClass="!w-full !text-sm !border-gray-500 !bg-[#F5F5F5]/80 !h-10 focus:!outline-none"
                containerClass="w-full"
              />

              <input
                type="text"
                name="country"
                placeholder="Country"
                value={user.country}
                onChange={handleChange}
                className="border p-2 border-gray-500 rounded"
              />

              <input
                type="text"
                name="companyName"
                placeholder="Company Name"
                value={user.companyName}
                onChange={handleChange}
                className="border p-2 border-gray-500 rounded"
              />

              <input
                type="date"
                name="dob"
                value={user.dob}
                onChange={handleChange}
                className="border p-2 border-gray-500 rounded"
              />

              <input
                type="text"
                name="website"
                placeholder="Website"
                value={user.website}
                onChange={handleChange}
                className="border p-2 border-gray-500 rounded col-span-1 md:col-span-2"
              />

              <input
                type="email"
                disabled
                value={user.email}
                className="border p-2 border-gray-500 rounded cursor-not-allowed col-span-1 md:col-span-2"
              />
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition"
              >
                Delete Account
              </button>
            </div>
          </>
        )}


        {message && (
          <div
            className={`mb-4 text-center ${message.includes("✅")
              ? "text-green-600"
              : "text-red-600"
              }`}
          >
            {message}
          </div>
        )}

        {activeTab === "billing" && (
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-4">Billing Information</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditAccountDetails;
