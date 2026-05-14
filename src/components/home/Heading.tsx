import { useNavigate } from "react-router-dom";

const Heading = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#F5F5F5]/80 mt-4 md:mt-8 rounded-2xl p-6 md:p-8">
            <h1 className="flex items-center justify-center font-bold text-3xl md:text-4xl text-gray-800">
                Create free custom QR codes
            </h1>
            <div className="flex items-center justify-center align-center text-lg md:text-xl text-gray-800 mt-6">
                Generate custom QR Codes instantly for websites, text, email, phone numbers,
                PDFs, social media profiles, WiFi access, and more.
            </div>
            <div className="flex items-center justify-center mt-10">
                <button
                    onClick={() => navigate("/register")}
                    className="text-4xl font-extrabold bg-white text-[#036AFF] border-2 px-5 py-2 rounded-xl shadow transition-all cursor-pointer hover:shadow-[0_0_20px_rgba(100,100,100,0.5)]"
                >
                    GET STARTED
                </button>
            </div>
        </div>
    )
}

export default Heading;