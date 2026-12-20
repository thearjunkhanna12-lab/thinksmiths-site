import type { LabTrack, LabModule } from "../types";

/**
 * Learning tracks — ordered paths through the Lab.
 *
 * A track is just an ordered list of module slugs and project slugs. To add a
 * track, append here and make sure every slug it references exists.
 */
export const tracks: LabTrack[] = [
  {
    slug: "electronics",
    title: "Electronics & circuits",
    summary: "From closing your first circuit to reading a sensor and acting on it.",
    description:
      "Everything in this track runs on batteries at low voltage — nothing here touches mains electricity. You start by making a bulb light up, learn why it sometimes does not, and finish with a circuit that responds to the world around it. If you have never built anything, start here.",
    accent: "brand",
    icon: "zap",
    moduleSlugs: ["what-is-a-circuit", "reading-a-circuit-diagram", "sensors-and-thresholds"],
    projectSlugs: ["night-lamp", "soil-moisture-alarm"],
    order: 1,
  },
  {
    slug: "materials",
    title: "Materials & structures",
    summary: "Why things hold, why they fail, and how to keep heat where you want it.",
    description:
      "This track is about physical stuff: what materials do under load, how heat moves through them, and how to choose between options using measurements rather than guesses. Almost everything here can be built from packaging, scrap, and things already in your house.",
    accent: "blueprint",
    icon: "layers",
    moduleSlugs: ["how-heat-moves", "load-paths-and-failure"],
    projectSlugs: ["cooler-box", "waste-bridge"],
    order: 2,
  },
  {
    slug: "environment",
    title: "Environment & systems",
    summary: "Water, air, and waste — and the honest limits of simple solutions.",
    description:
      "Real environmental engineering is mostly about knowing what your solution does not do. This track teaches filtration, measurement, and system thinking, with a heavy emphasis on testing claims rather than trusting them.",
    accent: "violet",
    icon: "recycle",
    moduleSlugs: ["what-filtration-actually-does", "measuring-instead-of-guessing"],
    projectSlugs: ["gravity-filter"],
    order: 3,
  },
];

export const sortedTracks = [...tracks].sort((a, b) => a.order - b.order);

export function getTrack(slug: string) {
  return tracks.find((t) => t.slug === slug);
}

/* ==========================================================================
   Modules — short conceptual lessons that sit between projects.
   ========================================================================== */

export const modules: LabModule[] = [
  {
    slug: "what-is-a-circuit",
    trackSlug: "electronics",
    title: "What a circuit actually is",
    summary: "A loop, a push, and something in the way. Everything else is detail.",
    minutes: 12,
    difficulty: "beginner",
    concepts: ["Closed loop", "Voltage", "Current", "Resistance", "Short circuit"],
    order: 1,
    sections: [
      { type: "paragraph", text: "A circuit is a loop that electricity can travel all the way around. If there is a gap anywhere in the loop, nothing happens. That is genuinely the whole idea, and most circuits that do not work are circuits with a gap somewhere the builder cannot see." },
      { type: "heading", text: "The three things worth naming" },
      {
        type: "list",
        items: [
          "Voltage is the push. A 1.5V cell pushes gently; four of them in a row push harder.",
          "Current is how much is actually flowing. It depends on the push and on what is in the way.",
          "Resistance is what is in the way. A bulb resists; a plain wire barely does.",
        ],
      },
      {
        type: "callout",
        variant: "safety",
        title: "Why a short circuit is dangerous",
        text: "If you connect a battery's two ends with just wire — no bulb, no resistor — there is almost nothing resisting the flow. Current spikes, the wire heats up fast, and batteries can vent or burst. Always have a component in the loop. If a wire ever feels warm, disconnect it immediately and ask an adult before continuing.",
      },
      { type: "heading", text: "Series and parallel, without the jargon" },
      { type: "paragraph", text: "In series, everything sits on one loop, one after another. Break any part and the whole thing stops. In parallel, the loop splits into branches — break one branch and the others carry on. This is why one dead bulb in old fairy lights killed the whole string, and why modern ones do not." },
      {
        type: "table",
        headers: ["", "Series", "Parallel"],
        rows: [
          ["Wiring", "One loop, components in a row", "Loop splits into branches"],
          ["One part fails", "Everything stops", "Others keep working"],
          ["Bulb brightness", "Dimmer as you add bulbs", "Stays about the same"],
          ["Battery life", "Lasts longer", "Drains faster"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Debugging a dead circuit",
        text: "Work around the loop with your finger and name each connection out loud. Nine times out of ten you will find the gap before you reach the end — usually a wire touching insulation instead of metal, or a battery in backwards.",
      },
    ],
  },
  {
    slug: "reading-a-circuit-diagram",
    trackSlug: "electronics",
    title: "Reading a circuit diagram",
    summary: "Translating the symbols into the thing on your table.",
    minutes: 10,
    difficulty: "beginner",
    concepts: ["Schematic symbols", "Nodes", "Ground", "Polarity"],
    order: 2,
    sections: [
      { type: "paragraph", text: "A circuit diagram is a map, not a picture. It does not care where components physically sit — only what connects to what. Two diagrams that look completely different can describe the same circuit." },
      { type: "heading", text: "The symbols you will meet first" },
      {
        type: "table",
        headers: ["Component", "What it does", "Polarity matters?"],
        rows: [
          ["Cell / battery", "Provides the push", "Yes — long line is positive"],
          ["Resistor", "Limits current", "No"],
          ["LED", "Emits light, one-way only", "Yes — burns out backwards without a resistor"],
          ["Switch", "Makes or breaks the loop", "No"],
          ["LDR", "Resistance changes with light", "No"],
        ],
      },
      {
        type: "callout",
        variant: "warning",
        title: "LEDs always need a resistor",
        text: "An LED connected straight across a battery draws far more current than it can survive and will fail, sometimes instantly. Put a resistor in series with it, every time. 220Ω is a safe default for a 3–6V supply.",
      },
      { type: "paragraph", text: "When a diagram shows two wires crossing with a dot at the junction, they are connected. Crossing without a dot means they pass over each other with no connection. Missing this is the single most common reason a copied circuit does not work." },
    ],
  },
  {
    slug: "sensors-and-thresholds",
    trackSlug: "electronics",
    title: "Sensors and thresholds",
    summary: "How a circuit decides that something has changed.",
    minutes: 15,
    difficulty: "intermediate",
    concepts: ["Transducers", "Voltage divider", "Threshold", "Hysteresis"],
    order: 3,
    sections: [
      { type: "paragraph", text: "A sensor turns something physical — light, moisture, temperature — into something electrical. An LDR's resistance falls when light hits it. A pair of probes in soil conducts better when the soil is wet. On their own these do nothing useful; you need a way to turn a changing resistance into a decision." },
      { type: "heading", text: "The voltage divider" },
      { type: "paragraph", text: "Put your sensor and a fixed resistor in series across the battery. The voltage at the point between them shifts as the sensor's resistance changes. That midpoint voltage is your signal — feed it to a transistor or a microcontroller pin and you have something that can act on it." },
      {
        type: "diagram",
        title: "Voltage divider with an LDR",
        caption: "As light falls, the LDR's resistance rises and the midpoint voltage drops.",
        svg: `<svg viewBox="0 0 320 180" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
  <path d="M40 30 H280" /><path d="M40 150 H280" />
  <path d="M40 30 V150" />
  <path d="M160 30 V60" /><rect x="146" y="60" width="28" height="42" rx="3" /><path d="M160 102 V118" />
  <circle cx="160" cy="118" r="0" />
  <path d="M160 118 V150" /><rect x="146" y="118" width="28" height="0" />
  <rect x="146" y="118" width="28" height="0" />
  <path d="M146 118 h28" />
  <rect x="146" y="118" width="28" height="0" />
  <path d="M280 30 V150" />
  <path d="M174 110 h34" /><text x="212" y="114" font-size="11" stroke="none" fill="currentColor">signal out</text>
  <text x="182" y="86" font-size="11" stroke="none" fill="currentColor">LDR</text>
  <text x="182" y="142" font-size="11" stroke="none" fill="currentColor">fixed R</text>
  <text x="44" y="24" font-size="11" stroke="none" fill="currentColor">+V</text>
  <text x="44" y="166" font-size="11" stroke="none" fill="currentColor">GND</text>
</svg>`,
      },
      { type: "heading", text: "Thresholds and the flickering problem" },
      { type: "paragraph", text: "A threshold is the value at which your circuit changes its mind. The trouble is that real signals wobble. If your light level sits right on the threshold, the output flips on and off rapidly — annoying in a lamp, useless in an alarm." },
      {
        type: "callout",
        variant: "tip",
        title: "Hysteresis fixes flicker",
        text: "Use two thresholds instead of one: switch ON below a lower value, switch OFF above a higher one. The gap between them means a wobbling signal cannot flip the output back and forth. In code this is three extra lines and it transforms how the device feels.",
      },
      {
        type: "code",
        language: "cpp",
        filename: "hysteresis.ino",
        code: `const int ON_BELOW  = 400;   // darker than this -> turn on
const int OFF_ABOVE = 500;   // brighter than this -> turn off
bool lampOn = false;

void loop() {
  int light = analogRead(A0);

  if (!lampOn && light < ON_BELOW)  lampOn = true;
  if ( lampOn && light > OFF_ABOVE) lampOn = false;

  digitalWrite(LED_PIN, lampOn ? HIGH : LOW);
  delay(50);
}`,
      },
    ],
  },
  {
    slug: "how-heat-moves",
    trackSlug: "materials",
    title: "How heat actually moves",
    summary: "Three routes in, and what each one needs to be blocked.",
    minutes: 12,
    difficulty: "beginner",
    concepts: ["Conduction", "Convection", "Radiation", "Evaporation"],
    order: 1,
    sections: [
      { type: "paragraph", text: "If you are trying to keep something cold, you are trying to stop heat getting in. Heat has three ways in, and blocking one does nothing about the other two. This is why a single layer of anything rarely works well." },
      {
        type: "table",
        headers: ["Route", "What it is", "What blocks it"],
        rows: [
          ["Conduction", "Heat travelling through touching material", "Low-conductivity material: foam, wool, still air"],
          ["Convection", "Warm air moving and carrying heat with it", "Sealing gaps so air cannot circulate"],
          ["Radiation", "Heat arriving as infrared, needing no contact", "A reflective surface: foil, shiny film"],
        ],
      },
      { type: "paragraph", text: "Trapped air is an excellent insulator — but only if it is trapped. Air that can circulate carries heat efficiently. This is the whole trick behind wool, foam, and double glazing: they are mostly air, held still." },
      {
        type: "callout",
        variant: "info",
        title: "Evaporation is the fourth trick",
        text: "Evaporating water takes a large amount of energy with it, which is why a wet cloth over a clay pot cools the contents. It is not insulation — it is active cooling, and it stops working when the cloth dries or the air is already humid.",
      },
      { type: "quote", text: "A good insulated box is a reflective layer, then a thick still-air layer, then a well-sealed lid. Miss any one and you have undone the other two.", attribution: "What students work out for themselves, usually by round three" },
    ],
  },
  {
    slug: "load-paths-and-failure",
    trackSlug: "materials",
    title: "Load paths and why things break",
    summary: "Following the force from where it is applied to the ground.",
    minutes: 14,
    difficulty: "intermediate",
    concepts: ["Compression", "Tension", "Buckling", "Triangulation", "Failure point"],
    order: 2,
    sections: [
      { type: "paragraph", text: "Every load has to get to the ground somehow. The path it takes is the load path, and structures fail at the weakest point along it. If you can trace that path with your finger, you can usually predict where the thing will break." },
      { type: "heading", text: "Two ways material carries force" },
      {
        type: "list",
        items: [
          "Compression — being squashed. Paper is terrible at this until you roll it into a tube.",
          "Tension — being pulled. Paper is surprisingly good at this; a strip is hard to snap by pulling.",
        ],
      },
      { type: "paragraph", text: "Long thin things in compression do not crush — they buckle sideways, suddenly and completely. This is why a drinking straw holds a book briefly and then folds all at once. Shorter is stronger, and a tube is stronger than a solid rod of the same material." },
      {
        type: "callout",
        variant: "tip",
        title: "Triangles do not deform",
        text: "A square made of four joined struts can be pushed into a diamond without any strut changing length. A triangle cannot change shape unless a side actually stretches or breaks. Every strong lightweight structure you have seen is triangles.",
      },
      { type: "paragraph", text: "When you load-test something to failure, watch it rather than the weight. The moment before failure tells you far more than the number does — you will see which member moved first, and that is what to reinforce." },
    ],
  },
  {
    slug: "what-filtration-actually-does",
    trackSlug: "environment",
    title: "What filtration actually does",
    summary: "Clear is not the same as safe, and the difference matters.",
    minutes: 12,
    difficulty: "beginner",
    concepts: ["Turbidity", "Sedimentation", "Adsorption", "Pathogens", "Solution limits"],
    order: 1,
    sections: [
      {
        type: "callout",
        variant: "safety",
        title: "Read this before anything else",
        text: "No filter you build in this Lab makes water safe to drink. Do not drink filtered water from any project here, and do not let anyone else. These builds are for understanding how filtration works, not for producing drinking water.",
      },
      { type: "paragraph", text: "A sand and gravel filter is dramatically effective at one thing: removing suspended particles. Water goes in brown and comes out clear, and that transformation is genuinely impressive to watch. It is also the source of the most dangerous misunderstanding in this whole topic." },
      { type: "heading", text: "What gets removed, and what does not" },
      {
        type: "table",
        headers: ["Contaminant", "Removed by a sand filter?"],
        rows: [
          ["Silt, sand, visible particles", "Yes — very effectively"],
          ["Some larger organic matter", "Mostly"],
          ["Odour and some chemicals", "Partly, if activated charcoal is used"],
          ["Bacteria and viruses", "No — they pass straight through"],
          ["Dissolved salts and metals", "No"],
        ],
      },
      { type: "paragraph", text: "Municipal treatment does filtration too — but it is one stage among several, and the ones that actually make water safe are disinfection steps: chlorination, UV, or ozone. Boiling does the same job at home. Filtration comes first because it makes disinfection work better, not because it replaces it." },
      {
        type: "callout",
        variant: "info",
        title: "The transferable lesson",
        text: "Being able to say precisely what your solution does not do is a core engineering skill. It applies well beyond water. A design you can describe the limits of is a design you actually understand.",
      },
    ],
  },
  {
    slug: "measuring-instead-of-guessing",
    trackSlug: "environment",
    title: "Measuring instead of guessing",
    summary: "Controls, variables, and why your first result probably means nothing.",
    minutes: 13,
    difficulty: "intermediate",
    concepts: ["Control", "Variables", "Repeatability", "Bias"],
    order: 2,
    sections: [
      { type: "paragraph", text: "You changed something and the result got better. That is not evidence yet. It becomes evidence when you can show the improvement was caused by your change and not by something else that happened at the same time." },
      { type: "heading", text: "Three habits that fix most of it" },
      {
        type: "list",
        ordered: true,
        items: [
          "Keep a control. Run an unmodified version alongside your modified one, in the same conditions, at the same time.",
          "Change one thing at a time. Two changes at once tell you the combination worked, not which one did.",
          "Repeat it. A result you got once might be a fluke. A result you got three times probably is not.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Write your prediction down first",
        text: "Predict the result before you test, in writing. It is uncomfortable and it is the fastest way to find out what you actually believe. It also stops you quietly rewriting your expectation after seeing the data — which everyone does without noticing.",
      },
      { type: "paragraph", text: "Record raw numbers, not conclusions. 'Held at 8°C for 40 minutes' can be re-examined later. 'Worked well' cannot be compared against anything, including your own next attempt." },
    ],
  },
];

export const modulesForTrack = (trackSlug: string) =>
  modules.filter((m) => m.trackSlug === trackSlug).sort((a, b) => a.order - b.order);

export function getModule(slug: string) {
  return modules.find((m) => m.slug === slug);
}
