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

    // Pick the latest subscription
    setSubscription(res.data.subscriptions[0]);
  };

  if (!subscription) {
    return (
      <div className="">No subscription found</div>
    );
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
          {subscription.startDate
            ? new Date(subscription.startDate).toLocaleDateString()
            : "-"}
        </p>

        <p>
          <span className="font-semibold">End Date:</span>{" "}
          {subscription.endDate
            ? new Date(subscription.endDate).toLocaleDateString()
            : "-"}
        </p>

        <p>
          <span className="font-semibold">Renews On:</span>{" "}
          {subscription.nextBillingDate
            ? new Date(subscription.nextBillingDate).toLocaleDateString()
            : "—"}
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Upgrade Plan
        </button>

        <button className="px-4 py-2 bg-red-600 text-white rounded-lg">
          Cancel Subscription
        </button>
      </div>
    </div>
  );
};

export default UserSubscriptionPanel;
