import { CheckCircle2, AlertCircle } from "lucide-react";

export default function Toast({ message, type = "success" }) {
  const isSuccess = type === "success";
  return (
    <div
      role="status"
      className="animate-slideUp flex items-center gap-3 rounded-xl bg-primary dark:bg-darkbg-card border border-gold/30 shadow-gold px-5 py-4 min-w-[260px] max-w-sm"
    >
      {isSuccess ? (
        <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />
      ) : (
        <AlertCircle className="w-5 h-5 text-gold flex-shrink-0" />
      )}
      <p className="text-sm font-medium text-white">{message}</p>
    </div>
  );
}
