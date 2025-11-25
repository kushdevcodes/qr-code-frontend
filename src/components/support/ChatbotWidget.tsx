import { useState } from "react";
import SupportChat from "./SupportChat";
import { MessageSquare, X } from "react-feather";

const ChatbotWidget = () => {
  const [open, setOpen] = useState(false);
  const [sessionSelectorOpen, setSessionSelectorOpen] = useState(false);

  return (
    <>
      {/* Chat button (when closed) */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-2 right-2 md:bottom-4 md:right-4 bg-blue-600 p-4 rounded-full border-2 border-gray-300 hover:shadow-[0_0_20px_rgba(100,100,100,0.5)] cursor-pointer"
        >
          {/* <img src="/main-logo.png" alt="logo" className="w-10 h-10 object-contain" /> */}
          <MessageSquare className="size-7 text-white" strokeWidth={3} />
        </button>
      )}

      {/* Chat Popup */}
      {open && (
        <div className="fixed bottom-2 right-2 md:bottom-4 md:right-4 w-[350px] h-[500px] bg-white shadow-xl rounded-xl border border-gray-300 flex flex-col z-500">

          {/* Header */}
          <div className="flex justify-between items-center p-3 bg-blue-600 text-white rounded-t-xl">
            <div className="flex gap-2">
              <span className="font-bold">Support Chat</span>
              <button
                className="bg-gray-400 text-white px-3 py-1 rounded text-sm cursor-pointer"
                onClick={() => setSessionSelectorOpen(!sessionSelectorOpen)}
              >
                Sessions
              </button>
            </div>

            <button
              className="cursor-pointer"
              onClick={() => setOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {/* Chat Component */}
          <SupportChat sessionSelectorOpen={sessionSelectorOpen} setSessionSelectorOpen={setSessionSelectorOpen} />
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
