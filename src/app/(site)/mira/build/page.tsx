import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { MiraNotebook } from "./MiraNotebook";

export const metadata: Metadata = {
  title: "Build an idea",
  description: "Tell Mira what you noticed, then work it into an idea you can test. Speak or type.",
};

export default function BuildPage() {
  return (
    <div className="container-page py-10 md:py-16">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-display-sm text-ink-50 md:text-display-md">Build an idea</h1>
        <Badge tone="amber">Beta</Badge>
      </div>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-300">
        Answer one question at a time. Your notebook is saved in this browser only, so download a copy
        if you share this device.
      </p>
      <MiraNotebook />
    </div>
  );
}
