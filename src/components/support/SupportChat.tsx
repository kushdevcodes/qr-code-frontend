import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { baseUrl } from "../../common/constant";
import { useAuth } from "../../context/AuthContext";

const SupportChat = ({sessionSelectorOpen, setSessionSelectorOpen}: any) => {
  const [messages, setMessages] = useState<any>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessions, setSessions] = useState<any[]>([]);

  const messagesEndRef = useRef<any>(null);
  const { token } = useAuth();

  // Fetch all user sessions
  const loadSessions = async () => {
    if (!token) return;

    try {
      const res = await axios.get(`${baseUrl}/support/sessions/user`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSessions(res.data.sessions || []);
    } catch (err) {
      console.log("Session load error", err);
    }
  };

  // Load messages of a selected session
  const loadSessionMessages = async (id: string) => {
    try {
      const res = await axios.get(`${baseUrl}/support/chat/history/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessages(res.data.messages);
      setSessionId(id);
      setSessionSelectorOpen(false);
    } catch (err) {
      console.log("History load error", err);
    }
  };

  // Initial load
  useEffect(() => {
    loadSessions();
  }, [token]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Start new session
  const startNewSession = () => {
    setSessionId(null);
    setMessages([]);
    setSessionSelectorOpen(false);
  };

  // Send message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", message: input };
    setMessages((prev: any) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await axios.post(
        `${baseUrl}/support/chat`,
        { message: input, sessionId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!sessionId) {
        await loadSessions();
        setSessionId(res.data.sessionId);
      }

      setMessages((prev: any) => [
        ...prev,
        { role: "assistant", message: res.data.reply },
      ]);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full p-3 min-h-0 relative">

      {/* === SESSION SELECTOR POPUP (TAKES FULL SPACE) === */}
      {sessionSelectorOpen && (
        <div className="absolute inset-0 bg-white z-50 p-4 overflow-y-auto rounded shadow-lg">
          <h2 className="text-xl font-bold mb-4">Select a Session</h2>

          {sessions.length === 0 && (
            <p className="text-gray-500 mb-4">No sessions found.</p>
          )}

          {sessions.map((s) => (
            <div
              key={s._id}
              className="p-3 bg-gray-100 rounded mb-2 cursor-pointer hover:bg-gray-200"
              onClick={() => loadSessionMessages(s._id)}
            >
              Session: {s._id.substring(0, 10)}...
            </div>
          ))}

          <button
            className="w-full bg-green-600 text-white p-3 rounded my-4"
            onClick={startNewSession}
          >
            + Start New Session
          </button>

          <button
            className="w-full bg-gray-400 text-white p-2 rounded"
            onClick={() => setSessionSelectorOpen(false)}
          >
            Back to Chat
          </button>
        </div>
      )}

      {/* === CHAT WINDOW === */}
      <div className="flex-1 flex flex-col min-h-0 overflow-y-auto space-y-3 p-2 bg-gray-100 rounded">
        {messages.map((msg: any, i: any) => (
          <div
            key={i}
            className={`p-2 max-w-[80%] rounded-lg ${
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
                : msg.role === "assistant"
                ? "Support"
                : "You"}:
            </strong>{" "}
            {msg.message}
          </div>
        ))}

        {loading && (
          <div className="bg-gray-300 text-black p-2 rounded-lg w-fit mr-auto">
            typing...
          </div>
        )}

        <div ref={messagesEndRef}></div>
      </div>

      {/* === INPUT AREA === */}
      <div className="flex mt-3">
        <input
          className="flex-1 border border-gray-500 rounded-l-lg p-2"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          className="bg-blue-600 text-white px-4 rounded-r-lg"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default SupportChat;
