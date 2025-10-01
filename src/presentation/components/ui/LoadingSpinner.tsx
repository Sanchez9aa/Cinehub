interface LoadingSpinnerProps {
  message?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "h-8 w-8",
  md: "h-12 w-12",
  lg: "h-16 w-16",
};

export function LoadingSpinner({
  message = "Loading...",
  size = "md",
}: LoadingSpinnerProps) {
  return (
    <div className="flex justify-center items-center py-12" aria-live="polite">
      <output
        className={`animate-spin rounded-full border-b-2 border-blue-500 ${sizeClasses[size]}`}
        aria-label={message}
      >
        <span className="sr-only">{message}</span>
      </output>
    </div>
  );
}
