import clsx from "clsx";

const colorMap: Record<string, string> = {
  "Tier 1": "bg-amber-100 text-amber-800 border-amber-200",
  "Tier 2": "bg-blue-100 text-blue-800 border-blue-200",
  "Tier 3": "bg-gray-100 text-gray-800 border-gray-200",
  High: "bg-green-100 text-green-800 border-green-200",
  Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Low: "bg-red-100 text-red-800 border-red-200",
  Accelerator: "bg-purple-100 text-purple-800 border-purple-200",
  Incubator: "bg-indigo-100 text-indigo-800 border-indigo-200",
  "Venture Studio": "bg-pink-100 text-pink-800 border-pink-200",
  Fellowship: "bg-teal-100 text-teal-800 border-teal-200",
  "Grant Program": "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Corporate Program": "bg-orange-100 text-orange-800 border-orange-200",
  Equity: "bg-red-50 text-red-700 border-red-200",
  Grant: "bg-green-50 text-green-700 border-green-200",
  Hybrid: "bg-blue-50 text-blue-700 border-blue-200",
};

export default function Badge({
  children,
  variant,
  className,
}: {
  children: React.ReactNode;
  variant?: string;
  className?: string;
}) {
  const colorClass = variant ? colorMap[variant] || "bg-gray-100 text-gray-700 border-gray-200" : "bg-gray-100 text-gray-700 border-gray-200";

  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        colorClass,
        className
      )}
    >
      {children}
    </span>
  );
}
