interface ErrorMessageProps {
  message: string;
  title?: string;
}

export function ErrorMessage({ message, title = "Oops!" }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="bg-red-100 dark:bg-red-900/20 border border-red-400 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded relative mb-6"
    >
      <span className="sr-only">Error: </span>
      <strong className="font-bold">{title} </strong>
      <span className="block sm:inline">{message}</span>
    </div>
  );
}
