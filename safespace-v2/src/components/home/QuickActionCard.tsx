-import type { ReactNode } from "react";

type QuickActionCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
  disabled?: boolean;
};

export function QuickActionCard({
  icon,
  title,
  description,
  onClick,
  disabled = false,
}: QuickActionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={title}
      className="flex w-full items-start gap-4 rounded-xl border border-gray-200 bg-white p-4 text-left transition hover:border-indigo-600 focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 sm:p-6"
    >
      <span aria-hidden="true" className="text-2xl leading-none">
        {icon}
      </span>
      <span className="flex flex-col gap-1">
        <span className="font-semibold text-gray-900">{title}</span>
        <span className="text-sm text-gray-600">{description}</span>
      </span>
    </button>
  );
}
  