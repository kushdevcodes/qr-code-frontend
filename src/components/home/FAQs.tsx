import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronUp } from "react-feather";
import { useNavigate } from "react-router-dom";
// import { ChevronDown, ChevronUp } from "lucide-react";

const FAQs = () => {
    const navigate = useNavigate();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: "What is QR'S ONLY?",
            answer: `QR'S ONLY is a powerful platform that allows you to create fully customizable QR codes - complete with colors, patterns, and logos - in just a few clicks. Whether you're a business owner, marketer, or creator, you can generate static or dynamic QR codes and gain valuable insights through our built-in analytics dashboard.`,
        },
        {
            question: "Are QR Codes Free?",
            answer: `Yes! You can generate basic static QR codes for free on QR'S ONLY. These codes are perfect for one-time or simple uses, such as linking to a website, contact info, or social media profile. If you want advanced features like analytics tracking, editable URLs, and design customization, you can upgrade to our dynamic QR code options.`,
        },
        {
            question: "Can I use Generated QR Codes for commercial purposes?",
            answer: `Absolutely. All QR codes created on QR'S ONLY can be used freely for commercial or personal purposes. You can include them on product packaging, marketing materials, business cards, menus, posters, or any other medium to connect with your customers instantly.`,
        },
        {
            question: "Do the QR Codes expire?",
            answer: `Static QR codes generated through QR'S ONLY never expire — once created, they remain active forever. Dynamic QR codes, however, may depend on your plan or subscription level. As long as your account remains active, your dynamic QR codes will continue to function and can be edited anytime.`,
        },
        {
            question: "What is Static and Dynamic QR Code?",
            answer: `A Static QR Code stores information directly within the code itself. Once generated, its content cannot be changed — great for permanent links like social handles or WiFi credentials.  
      A Dynamic QR Code, on the other hand, redirects to a short URL hosted by QR'S ONLY, allowing you to update the destination or content later without reprinting your QR code. It also provides scan analytics such as location, device type, and total scans.`,
        },
        {
            question: "Can my QR code be edited / changed?",
            answer: `Static QR codes cannot be edited once generated since the data is hardcoded into the pattern. However, Dynamic QR codes are completely flexible — you can change their destination URLs, customize their design, or manage them through your QR'S ONLY dashboard without having to recreate or redistribute the printed code.`,
        },
    ];

    return (
        <div className="bg-[#F5F5F5]/80 rounded-2xl p-8 mt-12 shadow-sm">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                Frequently Asked Questions
            </h2>

            <div className="max-w-4xl mx-auto border-1 rounded-2xl p-6 border-gray-300 divide-y divide-gray-300">
                {faqs.map((faq, index) => (
                    <div key={index} className="py-8">
                        <button
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            className="w-full flex justify-between items-center text-left cursor-pointer"
                        >
                            <span className="text-xl font-medium text-gray-900">
                                {faq.question}
                            </span>
                            {openIndex === index ? (
                                <ChevronUp className="w-5 h-5 text-gray-600" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-gray-600" />
                            )}
                        </button>

                        <div
                            className={`overflow-hidden transition-all duration-600 ${openIndex === index ? "max-h-40 mt-2" : "max-h-0"
                                }`}
                        >
                            <p className="text-gray-600 text-xl font-light leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center mt-8">
                <button
                    onClick={() => navigate("/faq")}
                    className="px-6 py-2 bg-white text-blue-600 hover:shadow-lg border-2 border-blue-600 font-medium rounded-xl transition-all duration-300 shadow-md cursor-pointer"
                >
                    More FAQs
                </button>
            </div>
        </div>
    );
};

export default FAQs;
