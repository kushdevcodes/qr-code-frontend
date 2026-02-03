import PricingForm from "../../pricing/PricingForm";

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
    <div>
      {plan === "FREE" && (
        <PricingForm />
      )}
    </div>
  );
};

export default PlanTab;
