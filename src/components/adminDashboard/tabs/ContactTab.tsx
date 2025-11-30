import { useEffect, useState } from "react";
import axios from "axios";
import { baseUrl } from "../../../common/constant";
import { CheckCircle, Mail, User } from "react-feather";

const ContactTab = () => {
  const [messages, setMessages] = useState<any>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseUrl}/contact`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setMessages(res.data);
    } finally {
      setLoading(false);
    }
  };

  const resolveMessage = async (id: string) => {
    await axios.put(
      `${baseUrl}/contact/${id}/resolve`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    fetchMessages();
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div className="w-full h-full flex flex-col">

      {/* Content */}
      <div className="overflow-y-auto pr-3 space-y-4 grow mt-2 custom-scrollbar">
        {loading ? (
          <p>Loading...</p>
        ) : messages.length === 0 ? (
          <p>No messages found.</p>
        ) : (
          messages.map((msg: any) => (
            <div
              key={msg._id}
              className="bg-white rounded-xl shadow px-6 py-4 flex justify-between items-start"
            >
              {/* Left side content */}
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <User size={18} className="text-gray-500" />
                  {msg.name}
                </h3>

                <p className="text-sm flex items-center gap-2 text-blue-600 font-medium">
                  <Mail size={18} /> {msg.email}
                </p>

                <p className="text-gray-700 mt-2">{msg.message}</p>

                <p className="text-xs text-gray-400 mt-1">
                  Received:{" "}
                  {new Date(msg.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>

                <div className="mt-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      msg.status === "resolved"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {msg.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Right side action */}
              <div>
                {msg.status === "open" ? (
                  <button
                    onClick={() => resolveMessage(msg._id)}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 shadow transition"
                  >
                    Mark Resolved
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <CheckCircle size={20} /> Resolved
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ContactTab;
