"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dictionary } from "@/types/shared/locale";

interface CategoryErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
  dict: Dictionary;
}

export default function CategoryError({
  error,
  reset,
  dict,
}: CategoryErrorProps) {
  useEffect(() => {
    console.error("Category page error:", error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        {dict.errors.category_load_failed}
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        {dict.errors.category_load_description}
      </p>
      <Button onClick={reset} variant="default">
        {dict.errors.retry_button}
      </Button>
    </div>
  );
}
