import { useState } from "react";
import axios from "axios";
import { baseUrl } from "../../common/constant";
import { useAuth } from "../../context/AuthContext";

const plans = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    annual: 0,
    features: ["5 QR Codes", "Basic Analytics", "Static QR"],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 300,
    annual: 3000,
    features: ["Unlimited QR Codes", "Dynamic QR", "Advanced Analytics"],
  },
  {
    id: "premium",
    name: "Premium",
    monthly: 600,
    annual: 6000,
    features: ["White-label QR", "API Access", "24/7 Support"],
  },
];

const PricingForm = () => {
  const { token } = useAuth();
  const [cycle, setCycle] = useState<"monthly" | "annual">("monthly");

  const handleCheckout = async (plan: string, amount: number) => {
    const res = await axios.post(
      `${baseUrl}/payment/checkout`,
      { plan, billingCycle: cycle },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // Free plan:
    if (res.data.freePlanActivated) {
      window.location.href = "/payment/success";
      return;
    }

    const getKey = await axios.get(`${baseUrl}/payment/getRazorpayKey`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // const { id: order_id, amount: order_amount, currency } = res.data.order;
    const { id: subscription_id } = res.data.subscription;

    const options = {
      key: getKey.data.key,
      subscription_id,
      name: "QRSONLY - Subscription",
      description: "Autopay Subscription",
      callback_url: `${baseUrl}/payment/paymentVerification`,
      prefill: { name: "User", email: "user@gmail.com", number: "9999999999" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="bg-[#F5F5F5]/80 p-4 md:p-8 mt-4 md:mt-8 rounded-2xl">
      {/* Toggle Monthly/Annual */}
      <div className="flex justify-center mb-6">
        <button
          className={`px-4 py-2 rounded-l-lg ${cycle === "monthly" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          onClick={() => setCycle("monthly")}
        >
          Monthly
        </button>
        <button
          className={`px-4 py-2 rounded-r-lg ${cycle === "annual" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          onClick={() => setCycle("annual")}
        >
          Annual
        </button>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow">
            <h2 className="text-2xl font-bold mb-2">{p.name}</h2>
            <p className="text-3xl font-semibold">
              ₹{cycle === "monthly" ? p.monthly : p.annual}
            </p>

            <ul className="mt-4 space-y-2">
              {p.features.map((f) => (
                <li key={f}>✔ {f}</li>
              ))}
            </ul>

            <button
              className={`${p.id == 'free' ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 cursor-pointer"} text-white mt-4 px-4 py-2 rounded-lg w-full`}
              onClick={() =>
                handleCheckout(
                  p.id,
                  cycle === "monthly" ? p.monthly : p.annual
                )
              }
              disabled={p.id == "free"}
            >
              {p.id == "free" ? "Activated" : "Choose Plan"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingForm;
