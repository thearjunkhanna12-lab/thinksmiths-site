import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/site/PageHeader";
import { GetInvolvedClient } from "./GetInvolvedClient";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Seven ways to work with ThinkSmiths — as a student, volunteer, school, NGO, mentor, corporate partner, or donor.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get involved"
        title="There is a way in for you"
        description="Pick the one that fits. Each route has its own form and its own answer time — we tell you upfront how long we will take."
      />
      <Suspense fallback={null}>
        <GetInvolvedClient />
      </Suspense>
    </>
  );
}
