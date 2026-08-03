"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="max-w-md w-full bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Something went wrong
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              An unexpected error occurred. Our engineers are already working on solving the problem.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => reset()} variant="default">
                Try again
              </Button>
              <Button 
                onClick={() => window.location.href = "/"} 
                variant="outline"
              >
                Go to home
              </Button>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
