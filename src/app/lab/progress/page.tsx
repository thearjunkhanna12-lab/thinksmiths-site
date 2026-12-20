import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { ProgressClient } from "./ProgressClient";

export const metadata: Metadata = {
  title: "My progress",
  description: "Projects you have started and completed in ThinkSmiths Lab.",
};

export default function ProgressPage() {
  return (
    <>
      <PageHeader
        eyebrow="My progress"
        title="What you have built"
        description="Saved in this browser only — no account, no sign-in, nothing sent anywhere. Clearing your browser data will clear this."
      />
      <ProgressClient />
    </>
  );
}
