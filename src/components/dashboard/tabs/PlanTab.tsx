// ./tabs/PlanTab.tsx
const ProgressBar = ({
  used,
  limit,
}: {
  used: number;
  limit: number;
}) => {
  if (limit === Infinity) {
    return (
      <div className="text-sm text-green-600 font-semibold">
        Unlimited
      </div>
    );
  }

  const percentage = Math.min((used / limit) * 100, 100);

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs mb-1">
        <span>{used} used</span>
        <span>{limit}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-black h-2 rounded-full transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

const PlanTab = ({ usage }: { usage: any }) => {
  const plan = usage.plan.toUpperCase();

  return (
    <div className="flex flex-col gap-8 max-w-xl">
      {/* Plan Card */}
      <div className="bg-white rounded-2xl p-6 shadow flex flex-col gap-6">
        <div>
          <p className="text-sm text-gray-500">Current Plan</p>
          <h2 className="text-2xl font-bold">{plan}</h2>
        </div>

        {/* QR Usage */}
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-sm">QR Codes</p>
          <ProgressBar
            used={usage.qrCodes.used}
            limit={usage.qrCodes.limit}
          />
        </div>

        {/* Scan Usage */}
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-sm">Scans this month</p>
          <ProgressBar
            used={usage.scans.used}
            limit={usage.scans.limit}
          />
        </div>
      </div>

      {/* CTA */}
      {plan === "FREE" && (
        <button className="self-start px-8 py-3 bg-black text-white rounded-xl font-semibold hover:opacity-90 transition">
          Upgrade Plan
        </button>
      )}
    </div>
  );
};

export default PlanTab;
