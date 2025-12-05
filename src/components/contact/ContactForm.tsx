import { useState } from "react";
import axios from "axios";
import { baseUrl } from "../../common/constant";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      await axios.post(`${baseUrl}/contact`, form);
      setSuccess("Your message has been sent!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setSuccess("Something went wrong!");
    }
  };

  return (
    <div className="mx-auto bg-[#F5F5F5]/80 mt-4 md:mt-8 p-6 md:p-8 rounded-2xl border max-w-3xl border-gray-100">
      <div className="">
        <h1 className="text-3xl font-bold mb-2 text-gray-900">Contact Us</h1>
        <p className="text-gray-600 mb-6">
          Have questions? Fill out the form below or reach us directly.
        </p>

        {/* Success Message */}
        {success && (
          <p
            className={`mb-4 p-3 rounded-lg text-sm ${success.includes("sent")
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
              }`}
          >
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="border border-gray-300 p-3 rounded-xl focus:ring-none focus:outline-none transition"
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="border border-gray-300 p-3 rounded-xl focus:ring-none focus:outline-none transition"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            rows={5}
            className="border border-gray-300 p-3 rounded-xl focus:ring-none focus:outline-none transition"
          />

          <button className="bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md">
            Send Message
          </button>
        </form>

        {/* Alternate Contact Option */}
        <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-xl text-center">
          <p className="text-gray-700">
            Or email us directly at:{" "}
            <a
              href="mailto:contact@qrsonly.com"
              className="text-blue-700 font-semibold underline hover:text-blue-900"
            >
              contact@qrsonly.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
