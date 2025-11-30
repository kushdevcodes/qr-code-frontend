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
    <div className="mx-auto mt-4 md:mt-8 p-6 bg-[#F5F5F5]/80 shadow rounded-2xl">
      <h1 className="text-2xl font-semibold mb-4">Contact Us</h1>

      {success && <p className="text-green-600 mb-3">{success}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          name="name"
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          name="email"
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <button className="bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Submit
        </button>
      </form>
    </div>
  );
}
