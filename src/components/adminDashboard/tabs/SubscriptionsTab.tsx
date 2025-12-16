import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import { baseUrl } from "../../../common/constant";
import { Search } from "react-feather";

const SubscriptionsTab = () => {
    const { token } = useAuth();

    const [subs, setSubs] = useState<any>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: "",
        plan: "",
        status: "",
    });

    const fetchSubscriptions = async () => {
        try {
            setLoading(true);

            const query = new URLSearchParams(filters).toString();

            const res = await axios.get(`${baseUrl}/subscription/all?${query}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            console.log(res.data.subscriptions);
            setSubs(res.data.subscriptions);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubscriptions();
    }, [filters]);

    return (
        <div className="w-full h-full flex flex-col">
            {/* Top Filters */}
            <div className="flex items-center justify-between mb-4 shrink-0">

                {/* Search Box */}
                <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-xl px-2 py-1">
                    <input
                        type="text"
                        placeholder="Search by name / email"
                        value={filters.search}
                        onChange={(e) =>
                            setFilters({ ...filters, search: e.target.value })
                        }
                        className="px-2 py-1 text-lg bg-transparent focus:outline-none"
                    />
                    <Search size={20} className="text-gray-500 mr-2" />
                </div>

                {/* Filters */}
                <div className="flex gap-3">

                    <select
                        className="bg-white border border-gray-300 rounded-xl px-3 py-2"
                        onChange={(e) => setFilters({ ...filters, plan: e.target.value })}
                    >
                        <option value="">All Plans</option>
                        <option value="free">Free</option>
                        <option value="pro">Pro</option>
                        <option value="premium">Premium</option>
                    </select>

                    <select
                        className="bg-white border border-gray-300 rounded-xl px-3 py-2"
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    >
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="pending_payment">Pending</option>
                        <option value="renewed">Renewed</option>
                        <option value="payment_failed">Payment Failed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </div>

            {/* Main List */}
            <div className="overflow-y-auto pr-3 space-y-4 grow mt-2 custom-scrollbar">
                {loading ? (
                    <p>Loading...</p>
                ) : subs.length === 0 ? (
                    <p>No subscriptions found.</p>
                ) : (
                    subs.map((sub: any) => (
                        <div
                            key={sub._id}
                            className="bg-white rounded-xl shadow px-6 py-4 items-center"
                        >
                            <div className="flex flex-row justify-between   ">
                                <div>
                                    <h3 className="text-xl font-bold">{sub.userId?.n}</h3>
                                    <p className="text-sm text-gray-600">{sub.userId?.email}</p>
                                    <p className="text-xs text-gray-400 mt-2">
                                        Start:{" "}
                                        {sub.startDate
                                            ? new Date(sub.startDate).toLocaleDateString()
                                            : "-"}
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        End:{" "}
                                        {sub.endDate
                                            ? new Date(sub.endDate).toLocaleDateString()
                                            : "-"}
                                    </p>
                                </div>

                                <div className="flex flex-col items-end">
                                    <span
                                        className={`inline-block mt-1 px-3 py-1 rounded-lg text-white text-sm ${sub.status === "active"
                                            ? "bg-green-600"
                                            : sub.status === "pending_payment"
                                                ? "bg-yellow-500"
                                                : sub.status === "renewed"
                                                    ? "bg-blue-600"
                                                    : sub.status === "payment_failed"
                                                        ? "bg-red-600"
                                                        : "bg-gray-500"
                                            }`}
                                    >
                                        {sub.status}
                                    </span>

                                    <p className="text-sm font-semibold text-blue-600 capitalize mt-1">
                                        Plan: {sub.plan}
                                    </p>

                                    <p className="text-sm font-semibold text-blue-600 capitalize mt-1">
                                        Duration: {sub.billingCycle}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SubscriptionsTab;
