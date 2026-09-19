import clsx from "clsx";

interface StatusBadgeProps {
  status: string;
}

const STATUS_STYLES: Record<string, string> = {
  // Orders
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  
  // Newsletter
  active: "bg-green-100 text-green-800",
  unsubscribed: "bg-gray-100 text-gray-800",
  
  // General
  default: "bg-gray-100 text-gray-800"
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const normalizedStatus = status?.toLowerCase() || 'default';
  const style = STATUS_STYLES[normalizedStatus] || STATUS_STYLES.default;

  return (
    <span className={clsx(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
      style
    )}>
      {status}
    </span>
  );
}
