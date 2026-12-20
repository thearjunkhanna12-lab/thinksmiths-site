/** What every ThinkSmiths kit is meant to contain. */
export const kitParts = [
  { icon: "target", title: "A real problem", text: "Each kit starts from something that happens around students, not a toy with no context." },
  { icon: "rupee", title: "Affordable parts", text: "Materials are chosen for cost and for being easy to find locally." },
  { icon: "book", title: "A guide that explains why", text: "The companion guide covers the thinking and the trade-offs, not only the assembly steps." },
  { icon: "shield", title: "Safety and limits", text: "What to watch for, when an adult is needed, and what the build cannot do." },
  { icon: "gauge", title: "Test it", text: "A way to check whether the build behaves as expected." },
  { icon: "refresh", title: "Change one thing", text: "A prompt that turns following instructions into running an experiment." },
];

/** Documented workshop builds. `kit` is only true where a kit is being prepared. */
export const kitBuilds = [
  { icon: "wind", title: "Air purifier", kit: true, text: "Fan, filter fabric and a frame, designed to a target of under ₹400.", href: "/projects/low-cost-air-purifier" },
  { icon: "thermometer", title: "Bottle insulation sleeve", kit: false, text: "Compare materials, then test which one keeps water cold longest.", href: "/projects/cooling-and-insulation" },
  { icon: "flask", title: "Matka cooling", kit: false, text: "Evaporation you can feel, and the reasons it slows down.", href: "/projects/cooling-and-insulation" },
  { icon: "zap", title: "Wind to electricity", kit: false, text: "Turn motion into a small current with a dynamo.", href: "/projects/wind-to-electricity" },
  { icon: "sparkles", title: "Vibration drawing robot", kit: false, text: "Shift the weight or a leg and the drawing changes.", href: "/projects/vibration-drawing-robot" },
];
