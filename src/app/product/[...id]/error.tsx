"use client";

import { useEffect } from "react";

export default function ProductError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center">
      <h2 className="text-xl font-semibold">Could not load this product.</h2>
      <p>Please check your connection and try again.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
      >
        Try again
      </button>
    </div>
  );
}
