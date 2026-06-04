import type { OrderStatus } from "@/store/ordersStore";

const styles: Record<OrderStatus, { dot: string; text: string; bg: string }> = {
  "En attente":    { dot: "bg-orange-500", text: "text-orange-700", bg: "bg-orange-50" },
  "Confirmée":     { dot: "bg-blue-500",   text: "text-blue-700",   bg: "bg-blue-50" },
  "En préparation":{ dot: "bg-purple-500", text: "text-purple-700", bg: "bg-purple-50" },
  "Prête":         { dot: "bg-green-500",  text: "text-green-700",  bg: "bg-green-50" },
  "Servie":        { dot: "bg-gray-500",   text: "text-gray-700",   bg: "bg-gray-100" },
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  const s = styles[status];
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${s.bg} ${s.text}`}>
      <span className={`w-2 h-2 rounded-full ${s.dot}`} />
      {status}
    </span>
  );
}
