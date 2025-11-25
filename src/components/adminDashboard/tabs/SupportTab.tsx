import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import { baseUrl } from "../../../common/constant";

const SupportTab = () => {
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState<any>(null);
  const [adminMessage, setAdminMessage] = useState("");

  const { token } = useAuth();

  // Fetch all sessions
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await axios.get(`${baseUrl}/support/sessions/all`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setSessions(res.data.sessions);
      } catch (err) {
        console.log(err);
      }
    };

    fetchSessions();
  }, [token]);

  // Load messages when clicking a session
  const loadSessionMessages = async (session: any) => {
    setActiveSession(null);

    try {
      const res = await axios.get(
        `${baseUrl}/support/chat/history/${session._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setActiveSession({
        ...session,
        messages: res.data.messages,
      });
    } catch (err) {
      console.log(err);
    }
  };

  // Admin sends reply
  const sendAdminReply = async () => {
    if (!adminMessage.trim() || !activeSession) return;

    try {
      await axios.post(
        `${baseUrl}/support/chat/admin-reply`,
        {
          sessionId: activeSession._id,
          userId: activeSession.userId._id,
          message: adminMessage,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const newMsg = {
        role: "admin",
        message: adminMessage,
      };

      setActiveSession((prev: any) => ({
        ...prev,
        messages: [...prev.messages, newMsg],
      }));

      setAdminMessage("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex h-full">
      {/* Left sidebar */}
      <div className="flex flex-col w-1/4 pr-4 border-r-4 border-gray-300 overflow-y-auto gap-4">
        {sessions.map((s: any) => (
          <div
            key={s._id}
            className={`p-3 cursor-pointer bg-white rounded-lg ${
              activeSession?._id === s._id ? "border-2 border-gray-200" : ""
            }`}
            onClick={() => loadSessionMessages(s)}
          >
            <h4 className="font-semibold text-gray-900">
              {s.userId.firstName} {s.userId.lastName}
            </h4>
            <h3 className="text-gray-700 text-sm">{s.userId.email}</h3>
          </div>
        ))}
      </div>

      {/* Chat Viewer */}
      <div className="flex-1 p-0 pl-4 flex flex-col overflow-y-auto">
        {activeSession ? (
          <>
            <div className="flex-1 overflow-y-auto pr-2">
              {activeSession.messages.map((msg: any, i: any) => (
                <div
                  key={i}
                  className={`p-2 my-2 max-w-[70%] rounded-lg ${
                    msg.role === "user"
                      ? "bg-blue-500 text-white ml-auto"
                      : msg.role === "assistant"
                      ? "bg-gray-300 text-black mr-auto"
                      : "bg-green-500 text-white mr-auto"
                  }`}
                >
                  <strong>
                    {msg.role === "admin"
                      ? "Admin"
                      : msg.role === "user"
                      ? "User"
                      : "Support"}
                    :
                  </strong>{" "}
                  {msg.message}
                </div>
              ))}
            </div>

            {/* Admin Input */}
            <div className="flex mt-3">
              <input
                className="flex-1 border border-gray-500 rounded-l-lg p-2"
                placeholder="Type admin reply..."
                value={adminMessage}
                onChange={(e) => setAdminMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendAdminReply()}
              />
              <button
                className="bg-green-600 text-white px-4 rounded-r-lg cursor-pointer"
                onClick={sendAdminReply}
              >
                Reply
              </button>
            </div>
          </>
        ) : (
          <p className="text-gray-500 text-center mt-10">
            Select a session to view messages
          </p>
        )}
      </div>
    </div>
  );
};

export default SupportTab;
