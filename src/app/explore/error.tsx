"use client";

import { ErrorState } from "@/components/ui";

export default function ExploreError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="public-section public-page">
      <ErrorState
        title="Public content could not be loaded"
        text="Please try again. No private workspace information is shown here."
        onRetry={reset}
      />
    </main>
  );
}
