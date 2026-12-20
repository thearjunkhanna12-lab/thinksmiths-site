import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { resources } from "@/content/lab/challenges";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Reference material, templates, and safety checklists for ThinkSmiths Lab projects.",
};

const kindIcons: Record<string, string> = {
  guide: "book",
  reference: "file",
  template: "download",
  datasheet: "file",
  video: "video",
  tool: "wrench",
  reading: "book",
};

/** Reference content that lives on this page rather than as a download. */
const resistorColours = [
  ["Black", "0"],
  ["Brown", "1"],
  ["Red", "2"],
  ["Orange", "3"],
  ["Yellow", "4"],
  ["Green", "5"],
  ["Blue", "6"],
  ["Violet", "7"],
  ["Grey", "8"],
  ["White", "9"],
];

export default function ResourcesPage() {
  const grouped = resources.reduce<Record<string, typeof resources>>((acc, resource) => {
    (acc[resource.kind] ??= []).push(resource);
    return acc;
  }, {});

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Reference and templates"
        description="The things you need alongside a project rather than inside it — component guides, printable sheets, and the safety checklist to run before you start anything."
      />

      {/* --- Safety checklist ---------------------------------------------- */}
      <Section
        eyebrow="Before you start"
        title="Pre-build safety checklist"
        description="Two minutes, every time. It is short because a long checklist gets skipped."
      >
        <Reveal>
          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              "An adult knows what I am building and where I am.",
              "This project is battery-powered. I am not using a wall socket for anything.",
              "I have read the safety section on the project page, all of it.",
              "If the project needs an adult present, one is here now.",
              "My workspace is clear, and I am not building on my lap or a bed.",
              "I know what I will do if something gets hot, smokes, or smells burnt.",
              "Sharp tools are being used away from my body, on a proper surface.",
              "I am not going to drink, taste, or eat anything I make.",
            ].map((item, i) => (
              <li key={item} className="surface-card flex gap-3.5 rounded-xl p-5">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-500/12 font-mono text-xs font-semibold text-brand-700 ring-1 ring-brand-500/25">
                  {i + 1}
                </span>
                <span className="text-sm leading-relaxed text-ink-200">{item}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-6 flex gap-4 rounded-2xl border border-signal-rose/30 bg-signal-rose/8 p-6">
            <Icon name="shield-alert" className="size-6 shrink-0 text-signal-rose" />
            <div>
              <h3 className="font-display text-base font-bold text-ink-50">
                If something goes wrong
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-200">
                Disconnect the battery first, then get an adult. Do not try to fix a circuit
                that is hot, smoking, or smells burnt. A swollen or leaking battery should not be
                touched with bare hands — tell an adult straight away.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* --- Resistor colour code ------------------------------------------- */}
      <Section
        className="border-y border-ink-800 bg-ink-950/50"
        eyebrow="Quick reference"
        title="Resistor colour code"
        description="First two bands are digits, third is the number of zeros, fourth is tolerance."
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-ink-800">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ink-800 bg-ink-950">
                    <th className="px-4 py-3 text-label text-ink-400">Colour</th>
                    <th className="px-4 py-3 text-label text-ink-400">Digit</th>
                  </tr>
                </thead>
                <tbody>
                  {resistorColours.map(([colour, digit]) => (
                    <tr key={colour} className="border-b border-ink-800/70 last:border-0">
                      <td className="px-4 py-2.5 font-medium text-ink-100">{colour}</td>
                      <td className="px-4 py-2.5 text-ink-300 tnum">{digit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="surface-card rounded-2xl p-7">
              <h3 className="font-display text-lg font-bold text-ink-50">
                The values you actually need
              </h3>
              <p className="mt-2 text-sm text-ink-400">
                Six values cover almost every project in the Lab.
              </p>
              <dl className="mt-5 divide-y divide-ink-800">
                {[
                  ["220Ω", "Red · Red · Brown", "LED current limiting"],
                  ["1kΩ", "Brown · Black · Red", "General purpose, transistor base"],
                  ["4.7kΩ", "Yellow · Violet · Red", "Sensitive divider"],
                  ["10kΩ", "Brown · Black · Orange", "Standard divider, pull-up"],
                  ["22kΩ", "Red · Red · Orange", "Less sensitive divider"],
                  ["100kΩ", "Brown · Black · Yellow", "High-impedance sensing"],
                ].map(([value, bands, use]) => (
                  <div key={value} className="py-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="font-mono text-sm font-semibold text-brand-700">{value}</dt>
                      <dd className="text-xs text-ink-400">{bands}</dd>
                    </div>
                    <p className="mt-1 text-xs text-ink-500">{use}</p>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* --- Resource library ------------------------------------------------ */}
      {Object.entries(grouped).map(([kind, items], groupIndex) => (
        <Section
          key={kind}
          eyebrow={groupIndex === 0 ? "Library" : undefined}
          title={`${kind.charAt(0).toUpperCase()}${kind.slice(1)}s`}
          className={groupIndex % 2 === 1 ? "border-y border-ink-800 bg-ink-950/50" : undefined}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((resource, i) => (
              <Reveal key={resource.id} delay={i * 60}>
                <div className="surface-card h-full rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-3">
                    <Icon
                      name={kindIcons[resource.kind] ?? "file"}
                      className="size-5.5 text-brand-700"
                    />
                    <Badge className="text-[0.625rem]">{resource.kind}</Badge>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-ink-50">
                    {resource.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">
                    {resource.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {resource.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[0.6875rem] text-ink-500">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      ))}

      <Section className="border-t border-ink-800">
        <Reveal>
          <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-ink-700 p-8 text-center">
            <Icon name="info" className="mx-auto size-7 text-ink-600" />
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-400">
              {/* TODO(content): replace with real downloadable files in /public/resources/. */}
              Downloadable versions of these templates are being prepared. In the meantime, the
              Lab assistant can walk you through any of them.
            </p>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
