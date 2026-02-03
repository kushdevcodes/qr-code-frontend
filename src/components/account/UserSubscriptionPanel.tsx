import { useEffect, useState } from "react";
import axios from "axios";
import { baseUrl } from "../../common/constant";
import { useAuth } from "../../context/AuthContext";

const UserSubscriptionPanel = () => {
  const { token } = useAuth();
  const [subscription, setSubscription] = useState<any>(null);

  useEffect(() => {
    fetchMySubscription();
  }, []);

  const fetchMySubscription = async () => {
    const res = await axios.get(`${baseUrl}/subscription/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setSubscription(res.data.subscriptions[0]);
  };

  // Helper function for descriptive dates
  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const cancelSubscription = async () => {
    try {
      await axios.post(`${baseUrl}/payment/cancel`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("Subscription will cancel at end of cycle");
      fetchMySubscription();

    } catch (err) {
      alert("Failed to cancel subscription");
    }
  };

  if (!subscription) {
    return <div className="">No subscription found</div>;
  }

  return (
    <div className="mt-6">
      <div className="space-y-3">
        <p>
          <span className="font-semibold">Plan:</span>{" "}
          {subscription.plan.toUpperCase()}
        </p>

        <p>
          <span className="font-semibold">Billing Cycle:</span>{" "}
          {subscription.billingCycle}
        </p>

        <p>
          <span className="font-semibold">Status:</span>{" "}
          <span
            className={`px-3 py-1 rounded-lg text-white ${subscription.status === "active"
              ? "bg-green-600"
              : subscription.status === "pending_payment"
                ? "bg-yellow-500"
                : "bg-red-600"
              }`}
          >
            {subscription.status}
          </span>
        </p>

        <p>
          <span className="font-semibold">Start Date:</span>{" "}
          {formatDate(subscription.startDate)}
        </p>

        <p>
          <span className="font-semibold">End Date:</span>{" "}
          {formatDate(subscription.endDate)}
        </p>

        <p>
          <span className="font-semibold">Renews On:</span>{" "}
          {formatDate(subscription.nextBillingDate)}
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Upgrade Plan
        </button>

        <button
          onClick={cancelSubscription}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Cancel Subscription
        </button>
      </div>
    </div>
  );
};

export default UserSubscriptionPanel;