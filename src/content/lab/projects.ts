import type { LabProject } from "../types";

/**
 * Lab build guides.
 *
 * To add a project: append an object here. The index page, filters, track
 * pages, progress tracking, and the assistant's retrieval all pick it up
 * automatically. Nothing else needs editing.
 *
 * House rules for every project in this file:
 *   - Battery/low-voltage only. Nothing that plugs into mains.
 *   - `approxCostInr` is the realistic total for one build in India.
 *   - `safety.hazards` drives both the on-page banner and the assistant's
 *     refusal rules, so it must be accurate.
 */
export const labProjects: LabProject[] = [
  /* ====================================================================== */
  {
    slug: "night-lamp",
    title: "Light-sensing night lamp",
    summary:
      "A lamp that switches itself on when the room gets dark, built from five components.",
    trackSlug: "electronics",
    difficulty: "beginner",
    estimatedMinutes: 75,
    approxCostInr: 220,
    skills: ["Circuit building", "Voltage dividers", "Sensors", "Debugging", "Soldering-free assembly"],
    materialsSummary: ["LDR", "LED + resistor", "Transistor", "AA battery pack", "Breadboard"],
    featured: true,
    order: 1,
    acceptsSubmissions: true,

    whatYouBuild:
      "A small lamp that turns itself on when the light level in the room drops, and off again when it brightens. No switch, no code, no microcontroller — just five components on a breadboard, arranged so that a change in light becomes a change in current. You will be able to explain exactly why each part is there, which is the actual point.",

    whyItMatters:
      "Almost every automatic device in the world — streetlights, phone screens that dim, taps that run when your hands appear — is doing a version of what this circuit does: measuring something, comparing it against a threshold, and switching accordingly. Building the simplest possible version by hand makes the pattern visible. After this, a lot of technology stops looking like magic and starts looking like a sensor wired to a decision.",

    learningOutcomes: [
      "Build a working circuit on a breadboard from a diagram, without a kit's instructions",
      "Explain what a voltage divider does and why the midpoint voltage changes",
      "Use a transistor as a switch rather than an amplifier",
      "Diagnose a dead circuit by tracing the loop rather than replacing parts at random",
      "Adjust a threshold deliberately, and predict the effect before testing it",
    ],

    materials: [
      { name: "LDR (light-dependent resistor), 5mm", quantity: "1", approxCostInr: 15 },
      { name: "LED, 5mm, any colour", quantity: "1", approxCostInr: 5 },
      { name: "Resistor, 220Ω", quantity: "1", approxCostInr: 2, notes: "Protects the LED. Not optional." },
      { name: "Resistor, 10kΩ", quantity: "1", approxCostInr: 2, notes: "Pairs with the LDR to form the divider." },
      { name: "NPN transistor, BC547", quantity: "1", approxCostInr: 8 },
      { name: "Breadboard, half size", quantity: "1", approxCostInr: 90 },
      { name: "Jumper wires", quantity: "6–8", approxCostInr: 40 },
      { name: "AA battery holder, 3 cells", quantity: "1", approxCostInr: 45 },
      { name: "AA batteries", quantity: "3", approxCostInr: 60, likelyOnHand: true },
    ],

    tools: [
      { name: "Small screwdriver", quantity: "1", likelyOnHand: true },
      { name: "Multimeter", quantity: "optional", notes: "Useful for debugging but not required." },
    ],

    safety: {
      level: "low",
      hazards: ["electricity"],
      instructions: [
        "This project runs on 4.5V from AA batteries only. Never substitute a mains adapter, a phone charger, or a wall socket for the battery pack.",
        "Never connect the battery's positive terminal directly to its negative terminal. If a wire or component ever feels warm, disconnect the battery immediately and ask an adult before continuing.",
        "The LED must always have its 220Ω resistor in series. Without it the LED draws too much current and will fail, sometimes with a small pop.",
        "Take the batteries out whenever you are rewiring. Build with the power disconnected, then connect it last.",
        "Do not use rechargeable lithium cells for this project — AA alkaline or NiMH only.",
      ],
    },

    steps: [
      {
        id: "plan",
        title: "Understand the circuit before touching anything",
        minutes: 10,
        blocks: [
          { type: "paragraph", text: "The circuit has two halves. The first half is a voltage divider: the LDR and the 10kΩ resistor in series across the battery. The point between them produces a voltage that changes with light. The second half is a transistor acting as a switch: when that midpoint voltage is high enough, the transistor turns on and lets current through the LED." },
          {
            type: "diagram",
            title: "Night lamp circuit",
            caption: "LDR and 10kΩ form the divider. Their midpoint drives the transistor base.",
            svg: `<svg viewBox="0 0 360 220" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
  <path d="M30 25 H330" /><path d="M30 195 H330" />
  <text x="32" y="18" font-size="11" stroke="none" fill="currentColor">+4.5V</text>
  <text x="32" y="212" font-size="11" stroke="none" fill="currentColor">GND</text>
  <path d="M100 25 V60" /><rect x="86" y="60" width="28" height="44" rx="3" /><text x="120" y="86" font-size="11" stroke="none" fill="currentColor">LDR</text>
  <path d="M100 104 V140" /><rect x="86" y="140" width="28" height="44" rx="3" /><text x="120" y="166" font-size="11" stroke="none" fill="currentColor">10k</text>
  <path d="M100 184 V195" />
  <path d="M100 122 H190" /><circle cx="100" cy="122" r="3" fill="currentColor" stroke="none" />
  <path d="M250 25 V55" /><rect x="236" y="55" width="28" height="40" rx="3" /><text x="270" y="79" font-size="11" stroke="none" fill="currentColor">220R</text>
  <path d="M250 95 V115" />
  <path d="M238 115 h24 l-12 20 z" /><text x="270" y="130" font-size="11" stroke="none" fill="currentColor">LED</text>
  <path d="M250 135 V150" />
  <path d="M190 110 V190" /><path d="M190 122 h-0" />
  <path d="M190 130 L250 150" /><path d="M190 170 L250 190" /><path d="M250 190 V195" />
  <text x="150" y="118" font-size="11" stroke="none" fill="currentColor">base</text>
  <text x="196" y="152" font-size="11" stroke="none" fill="currentColor">BC547</text>
</svg>`,
          },
          {
            type: "callout",
            variant: "tip",
            title: "Predict first",
            text: "Before building: when the room gets DARKER, does the LDR's resistance go up or down? And does that push the midpoint voltage up or down? Write your answer somewhere. Checking it later against reality is the most useful thing you will do today.",
          },
        ],
      },
      {
        id: "divider",
        title: "Build the voltage divider and test it",
        minutes: 20,
        safetyNote: "Keep the batteries out of the holder while you are placing components.",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Place the LDR across the breadboard's centre channel so its two legs are in different rows.",
              "Connect one LDR leg to the positive rail with a jumper wire.",
              "Place the 10kΩ resistor from the LDR's other leg down to the negative rail.",
              "The row where the LDR and resistor meet is your midpoint. Leave it accessible.",
              "Insert the batteries. Nothing should light up yet — this half has no LED.",
            ],
          },
          { type: "paragraph", text: "If you have a multimeter, measure between the midpoint and the negative rail. Cover the LDR with your hand and watch the reading move. If you do not have one, do not worry — the next step makes the change visible." },
          {
            type: "callout",
            variant: "warning",
            title: "Check before you power up",
            text: "Look at the divider and make sure there is no path from positive straight to negative that does not pass through a component. That is a short circuit and it will heat the batteries fast.",
          },
        ],
      },
      {
        id: "switch",
        title: "Add the transistor and the LED",
        minutes: 25,
        blocks: [
          { type: "paragraph", text: "The BC547 has three legs. With the flat face towards you and the legs pointing down, they are — left to right — collector, base, emitter. Getting these the wrong way round is the most common reason this project does not work, and it does not damage anything, so check it calmly." },
          {
            type: "list",
            ordered: true,
            items: [
              "Place the transistor in the breadboard with each leg in its own row.",
              "Connect the base (middle leg) to your divider midpoint.",
              "Connect the emitter (right leg) to the negative rail.",
              "Put the 220Ω resistor from the positive rail to a free row.",
              "Connect the LED's long leg (anode) to that resistor row, and the short leg (cathode) to the transistor's collector.",
              "Insert the batteries.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            title: "Which way round is the LED?",
            text: "The longer leg is positive and goes towards the battery's positive side through the resistor. The flat notch on the plastic rim marks the negative side. Backwards, it simply will not light — it will not be damaged.",
          },
        ],
      },
      {
        id: "tune",
        title: "Tune the threshold",
        minutes: 20,
        blocks: [
          { type: "paragraph", text: "Your lamp probably switches at the wrong light level — either it stays on all day or never comes on. The threshold is set by the ratio between the LDR's resistance and the fixed resistor, so changing the fixed resistor moves the switch point." },
          {
            type: "table",
            headers: ["Behaviour", "What it means", "Try this"],
            rows: [
              ["Always on, even in daylight", "Threshold too high", "Use a smaller fixed resistor (4.7kΩ)"],
              ["Never comes on, even in the dark", "Threshold too low", "Use a larger fixed resistor (22kΩ)"],
              ["Flickers at dusk", "Signal hovering at the threshold", "Expected — see the extension challenge"],
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "One change at a time",
            text: "Swap one resistor, write down what happened, then decide the next move. Changing two things at once means you learn nothing from either.",
          },
        ],
      },
    ],

    testing: [
      { type: "heading", text: "How to know it actually works" },
      {
        type: "list",
        ordered: true,
        items: [
          "In a normally lit room, the LED should be off.",
          "Cup your hand over the LDR. The LED should come on within about a second.",
          "Remove your hand. It should go off again.",
          "Shine a phone torch at the LDR from across the room — it should stay off.",
          "Leave it running for ten minutes and check nothing is warm to the touch.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Record the switch point",
        text: "If you have a phone with a light meter app, note the lux value at which it switches. That number is a real measurement of your design, and it lets you compare honestly against your next version.",
      },
    ],

    commonMistakes: [
      { mistake: "The LED never lights, whatever you do to the LDR", fix: "Transistor legs are almost certainly swapped. Flat face towards you: collector, base, emitter, left to right. The base must go to the divider midpoint." },
      { mistake: "The LED is on constantly and covering the LDR changes nothing", fix: "The divider is probably wired the other way round — the LDR should be on the positive side, the fixed resistor on the negative side. Swapping them inverts the behaviour." },
      { mistake: "Nothing happens at all, no light in any condition", fix: "Trace the loop from battery positive all the way back to battery negative, naming each connection out loud. There is a gap. Check that components straddle the breadboard's centre channel rather than sitting in the same row." },
      { mistake: "The LED is very dim", fix: "Batteries are low, or you used a much larger resistor than 220Ω. Check the battery voltage and the resistor colour bands." },
      { mistake: "Something feels warm", fix: "Disconnect the battery immediately. There is a short somewhere. Rebuild the divider from scratch with the power disconnected, and ask an adult to look over it before reconnecting." },
    ],

    extensions: [
      { title: "Stop the dusk flicker", description: "Add hysteresis so the lamp uses two thresholds instead of one — on below a lower level, off above a higher one. Doing this without a microcontroller means adding positive feedback with a resistor from the collector back to the base. Work out the value experimentally.", difficulty: "advanced" },
      { title: "Make it dimmable", description: "Replace the fixed resistor with a potentiometer so you can dial the switch point by hand instead of swapping components. Mark the useful range on the dial.", difficulty: "beginner" },
      { title: "Drive more light", description: "One LED is a proof of concept. Work out how many you can add in parallel before the transistor's current limit becomes a problem, then check your answer against the BC547 datasheet.", difficulty: "intermediate" },
      { title: "Log the light level", description: "If you have finished the microcontroller module, read the divider midpoint on an analogue pin and record light level over 24 hours. Plot it and find the exact minute your room gets dark.", difficulty: "advanced" },
    ],
  },

  /* ====================================================================== */
  {
    slug: "cooler-box",
    title: "Insulated cooler box",
    summary:
      "A container that keeps ice frozen for hours, built from packaging and tested against a control.",
    trackSlug: "materials",
    difficulty: "beginner",
    estimatedMinutes: 120,
    approxCostInr: 120,
    skills: ["Experimental design", "Data collection", "Thermal reasoning", "Iteration", "Graphing"],
    materialsSummary: ["Cardboard box", "Aluminium foil", "Cotton / newspaper", "Thermometer", "Ice"],
    featured: true,
    order: 2,
    acceptsSubmissions: true,

    whatYouBuild:
      "An insulated container built from materials that are almost free, tested properly against an identical uninsulated control. You will measure temperature at fixed intervals, plot both curves, then change exactly one thing and test again. The output is not really the box — it is the graph.",

    whyItMatters:
      "Keeping things cold without continuous electricity is a genuine problem for a large number of households, for vaccine transport, and for anyone whose power supply is unreliable. It is also the cleanest possible introduction to controlled experimentation: the variable is obvious, the measurement is easy, and the result is undeniable. Students who argue about which design is better stop arguing the moment the two curves are on the same axes.",

    learningOutcomes: [
      "Distinguish conduction, convection, and radiation, and identify which your design blocks",
      "Run a controlled experiment with a genuine control, not just a second attempt",
      "Record temperature at fixed intervals and plot a decay curve",
      "Change one variable, predict the effect in writing, and test the prediction",
      "Explain why layer order matters as much as layer material",
    ],

    materials: [
      { name: "Cardboard boxes, roughly identical", quantity: "2", approxCostInr: 0, likelyOnHand: true, notes: "One is the control. Shoe boxes work well." },
      { name: "Aluminium foil", quantity: "1 small roll", approxCostInr: 40, likelyOnHand: true },
      { name: "Cotton wool, newspaper, or cloth scraps", quantity: "enough to line one box", approxCostInr: 30, likelyOnHand: true },
      { name: "Bubble wrap or foam packaging", quantity: "if available", approxCostInr: 0, likelyOnHand: true },
      { name: "Tape", quantity: "1 roll", approxCostInr: 25, likelyOnHand: true },
      { name: "Thermometer", quantity: "2", approxCostInr: 0, notes: "Kitchen or aquarium thermometers. Two identical ones matter more than accurate ones." },
      { name: "Ice cubes", quantity: "equal amount for each box", approxCostInr: 0, likelyOnHand: true },
      { name: "Small identical containers for the ice", quantity: "2", approxCostInr: 20, likelyOnHand: true },
    ],

    tools: [
      { name: "Scissors", quantity: "1", likelyOnHand: true, notes: "Adult supervision for younger builders." },
      { name: "Ruler", quantity: "1", likelyOnHand: true },
      { name: "Timer or phone", quantity: "1", likelyOnHand: true },
    ],

    safety: {
      level: "low",
      hazards: ["sharp-tools"],
      instructions: [
        "Cutting cardboard needs scissors or a craft knife. If you are using a craft knife, have an adult present and cut onto a proper cutting surface, away from your other hand.",
        "Cut away from your body, never towards it.",
        "Do not put the box or its contents in an oven, microwave, or near a flame to test the opposite direction.",
        "Wash your hands after handling the ice containers if you have been cutting cardboard.",
      ],
    },

    steps: [
      {
        id: "control",
        title: "Set up the control first",
        minutes: 15,
        blocks: [
          { type: "paragraph", text: "The control is the box you do nothing to. It is not a waste of time — without it you have no way to tell whether your insulation worked or the room was just cool that day. Set it up before you build anything, so you are not tempted to skip it later." },
          {
            type: "list",
            ordered: true,
            items: [
              "Take both boxes and check they are roughly the same size.",
              "Put an identical small container in each, with the same amount of ice in each. Weigh it if you can.",
              "Put a thermometer in each container, positioned the same way.",
              "Close both lids. Record the starting temperature and the time.",
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Both boxes, same place",
            text: "Put them side by side, same distance from windows and doors. If one sits in sunlight you have accidentally tested sunlight rather than insulation.",
          },
        ],
      },
      {
        id: "build",
        title: "Build the insulated version",
        minutes: 45,
        safetyNote: "Adult supervision if you are using a craft knife rather than scissors.",
        blocks: [
          { type: "paragraph", text: "Layer order matters. Working from the inside out: reflective layer first to bounce radiated heat away, then a thick still-air layer to stop conduction, then a sealed outer surface to stop air circulating. Reversing this loses most of the benefit." },
          {
            type: "list",
            ordered: true,
            items: [
              "Line the inside of the box completely with foil, shiny side facing inward.",
              "Pack cotton, crumpled newspaper, or bubble wrap around the sides and base — thick and even, and not compressed flat.",
              "Line the lid the same way. Most heat gets in through a badly insulated lid.",
              "Tape every seam. Air moving through a gap defeats all the insulation around it.",
              "Cut a small hole for the thermometer and seal around it.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            title: "Do not compress the padding",
            text: "The insulation is the trapped air, not the cotton. Squashing it flat removes the air and most of the benefit with it. Fluffy and even beats thick and packed.",
          },
        ],
      },
      {
        id: "measure",
        title: "Run the test",
        minutes: 40,
        blocks: [
          { type: "paragraph", text: "Take a reading from both boxes every ten minutes for at least two hours. Do not open the lids to look — opening the lid is a bigger thermal event than anything else you will do, and it destroys the comparison." },
          {
            type: "table",
            headers: ["Time (min)", "Control (°C)", "Insulated (°C)", "Notes"],
            rows: [
              ["0", "", "", "Start — record room temperature too"],
              ["10", "", "", ""],
              ["20", "", "", ""],
              ["30", "", "", ""],
              ["…", "…", "…", "Continue to at least 120"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Do not open the lid",
            text: "If your thermometer cannot be read without opening the box, that is a design problem to fix before starting, not something to work around during the run.",
          },
        ],
      },
      {
        id: "iterate",
        title: "Change one thing, predict, and test again",
        minutes: 20,
        blocks: [
          { type: "paragraph", text: "Plot both curves on the same axes — time on the x-axis, temperature on the y. The gap between them is your result. Now pick exactly one change, write down what you expect it to do and by roughly how much, and run the whole test again." },
          {
            type: "list",
            items: [
              "Double the padding thickness",
              "Remove the foil layer entirely and see how much it was contributing",
              "Add a second sealed lid layer",
              "Replace cotton with crumpled newspaper and compare directly",
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Being wrong is the useful part",
            text: "If your prediction was wrong, that is the single most informative outcome available to you. Write down why you think it was wrong before you test the next change.",
          },
        ],
      },
    ],

    testing: [
      { type: "heading", text: "What a good result looks like" },
      {
        type: "list",
        items: [
          "Both curves start at the same temperature — if not, something was wrong with your setup.",
          "The control warms steadily towards room temperature.",
          "The insulated box's curve is visibly flatter, especially in the first hour.",
          "You can state the difference as a number: 'held below 5°C for 55 minutes longer than the control'.",
        ],
      },
      { type: "paragraph", text: "If the two curves are nearly identical, the most likely cause is air leaking through unsealed seams rather than insufficient insulation. Check the lid seal first — it is almost always the lid." },
    ],

    commonMistakes: [
      { mistake: "Both boxes warm at the same rate", fix: "Air is leaking. Tape every seam and check the lid seals fully. A single finger-width gap can undo the entire build." },
      { mistake: "The insulated box starts warmer than the control", fix: "You handled it more while building. Let both boxes and their contents sit in the room for 20 minutes before adding ice, so everything starts at the same temperature." },
      { mistake: "Readings jump around unpredictably", fix: "The thermometer is probably touching the ice directly, or moving between readings. Fix it in one position, measuring air rather than ice." },
      { mistake: "Padding is thick but performance is poor", fix: "It has been compressed. The insulation is the trapped air — loosen the packing so it is fluffy and even." },
      { mistake: "Only one box was built, with no control", fix: "There is no result yet, only a story. Build the control and run both together, at the same time, in the same place." },
    ],

    extensions: [
      { title: "Add evaporative cooling", description: "Wrap the outside in a damp cloth and test again. You are now cooling actively rather than only insulating. Compare the effect on a humid day against a dry one and explain the difference.", difficulty: "intermediate" },
      { title: "Find the cost-performance sweet spot", description: "Cost every version you build and plot rupees against minutes-held-cold. Somewhere there is a point where extra spending stops buying much. Find it and justify it.", difficulty: "intermediate" },
      { title: "Automate the logging", description: "If you have done the electronics track, use a temperature sensor and a microcontroller to log readings every 30 seconds instead of every 10 minutes by hand.", difficulty: "advanced" },
      { title: "Design for a real constraint", description: "Redesign it to fit a bicycle carrier and survive a one-hour ride. Weight, shape, and durability now matter as much as thermal performance.", difficulty: "advanced" },
    ],
  },

  /* ====================================================================== */
  {
    slug: "gravity-filter",
    title: "Layered gravity water filter",
    summary:
      "A filter that turns muddy water clear — and a hard lesson in what that does not mean.",
    trackSlug: "environment",
    difficulty: "intermediate",
    estimatedMinutes: 90,
    approxCostInr: 150,
    skills: ["Filtration", "Turbidity comparison", "System limits", "Scientific honesty"],
    materialsSummary: ["Plastic bottle", "Sand", "Gravel", "Activated charcoal", "Cloth"],
    featured: true,
    order: 3,
    acceptsSubmissions: true,

    whatYouBuild:
      "A layered gravity filter in a cut plastic bottle: cloth, then activated charcoal, then fine sand, then coarse sand, then gravel. Deliberately muddied water goes in the top and comes out visibly clear at the bottom. You will then document, in writing, everything your filter has not removed.",

    whyItMatters:
      "The visual result is genuinely dramatic, and that is exactly the danger. Clear water is not safe water — bacteria, viruses, and dissolved contaminants pass straight through sand. Real treatment uses filtration as a preparation step before disinfection, not as a replacement for it. Learning to state the limits of your own design as clearly as its capabilities is a skill that transfers to every engineering problem you will ever meet.",

    learningOutcomes: [
      "Build a multi-stage filter and explain the role of each layer",
      "Compare turbidity before and after using a repeatable method",
      "State precisely which contaminants your filter does and does not remove",
      "Explain why municipal treatment includes a disinfection stage",
      "Write an honest limitations statement for your own design",
    ],

    materials: [
      { name: "Clear plastic bottle, 1–2 litre", quantity: "1", approxCostInr: 0, likelyOnHand: true },
      { name: "Coarse gravel, washed", quantity: "1 cup", approxCostInr: 20 },
      { name: "Coarse sand, washed", quantity: "1 cup", approxCostInr: 20 },
      { name: "Fine sand, washed", quantity: "1 cup", approxCostInr: 20 },
      { name: "Activated charcoal", quantity: "half cup", approxCostInr: 60, notes: "Aquarium-grade. Not barbecue briquettes." },
      { name: "Cotton cloth or coffee filter", quantity: "1 piece", approxCostInr: 10, likelyOnHand: true },
      { name: "Collection jars, identical", quantity: "3", approxCostInr: 20, likelyOnHand: true },
      { name: "Soil or mud for the test water", quantity: "2 spoons", approxCostInr: 0, likelyOnHand: true },
    ],

    tools: [
      { name: "Scissors or craft knife", quantity: "1", likelyOnHand: true, notes: "Adult supervision required for cutting the bottle." },
      { name: "Measuring cup", quantity: "1", likelyOnHand: true },
      { name: "Stopwatch or phone", quantity: "1", likelyOnHand: true },
    ],

    safety: {
      level: "adult-required",
      hazards: ["sharp-tools"],
      instructions: [
        "DO NOT DRINK THE FILTERED WATER. Not a sip, not a taste, not to prove a point. This filter does not remove bacteria, viruses, or dissolved chemicals.",
        "Do not let anyone else drink it either. Label your output jar clearly as NOT DRINKING WATER.",
        "Cutting the bottle requires an adult. The plastic edge is sharp and bottles slip when cut. Use a craft knife on a proper surface, with an adult holding or supervising.",
        "Wash your hands thoroughly after handling soil, mud, and the filtered output.",
        "Do not use water from a drain, sewer, or standing pond. Use clean tap water that you have deliberately muddied with garden soil.",
        "Dispose of the used filter media in the bin, not down a sink — it will block the drain.",
      ],
    },

    steps: [
      {
        id: "safety-first",
        title: "Read this before you build",
        minutes: 5,
        safetyNote: "The output of this project is never safe to drink, at any stage.",
        blocks: [
          {
            type: "callout",
            variant: "safety",
            title: "This is not a drinking water project",
            text: "You are building a demonstration of how particle filtration works. The water that comes out will look clean and will not be clean. Label the output jar NOT DRINKING WATER before you start, so nobody makes a mistake later.",
          },
          { type: "paragraph", text: "If you want to make water genuinely safe at home, the answer is boiling it for one minute at a rolling boil, or using a certified filter with a disinfection stage. That is worth knowing and worth saying when you present this project." },
        ],
      },
      {
        id: "prepare",
        title: "Prepare the bottle and wash the media",
        minutes: 25,
        safetyNote: "An adult must do or directly supervise the bottle cutting.",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "With an adult, cut the bottom off the bottle. Keep the cap end intact.",
              "Make a small hole in the cap, or leave the cap off and cover the neck with cloth.",
              "Turn the bottle upside down so the neck points into your collection jar.",
              "Wash the gravel and both sands in clean water until the rinse water runs clear. This takes longer than you expect.",
              "Rinse the activated charcoal briefly — it produces black dust that will ruin your result otherwise.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Washing the media is not optional",
            text: "Unwashed sand carries its own fine dust. Skip this and your filter will output water dirtier than what went in, and you will spend an hour blaming the design.",
          },
        ],
      },
      {
        id: "layer",
        title: "Build the layers",
        minutes: 25,
        blocks: [
          { type: "paragraph", text: "Layer order runs coarse at the bottom to fine at the top of the flow path. Water enters at the wide cut end and exits at the neck, so as it travels it meets progressively finer material. Getting this backwards clogs the filter immediately." },
          {
            type: "list",
            ordered: true,
            items: [
              "Push the cloth down into the neck first. It stops media escaping into your jar.",
              "Add the activated charcoal on top of the cloth, about 3cm deep.",
              "Add fine sand, about 5cm.",
              "Add coarse sand, about 5cm.",
              "Add gravel on top, about 4cm. This spreads incoming water so it does not dig a channel.",
              "Pour clean water through until the output runs clear. Discard this — it is rinse water.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            title: "What each layer is doing",
            text: "Gravel spreads the flow and catches large debris. Coarse sand catches medium particles. Fine sand catches the small ones. Charcoal adsorbs some dissolved organics and odour. The cloth stops the media falling through. None of them kill anything living.",
          },
        ],
      },
      {
        id: "test",
        title: "Test it properly",
        minutes: 35,
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Mix two spoons of garden soil into a litre of clean tap water. Stir and let the largest particles settle for two minutes.",
              "Fill jar 1 with the muddy water and set it aside as your 'before' sample. Do not filter this one.",
              "Pour a measured amount of the muddy water into the filter. Time how long it takes to come through.",
              "Collect the output in jar 2. Label it NOT DRINKING WATER.",
              "Hold jar 1 and jar 2 side by side against a printed page and compare how easily you can read the text through each.",
              "Run the output through the filter a second time into jar 3 and compare again.",
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "A repeatable turbidity test",
            text: "Print a line of text, tape it behind each jar, and photograph both from the same distance under the same light. Whether you can read the text through the water is crude but genuinely repeatable — far better than 'looks clearer'.",
          },
        ],
      },
    ],

    testing: [
      { type: "heading", text: "What to record" },
      {
        type: "list",
        items: [
          "Flow rate: millilitres per minute, first pass versus second pass",
          "Turbidity comparison photographs, same distance and lighting",
            "Whether text is readable through each jar",
          "How the flow rate changes as the filter clogs over repeated runs",
        ],
      },
      { type: "heading", text: "The written limitations statement" },
      { type: "paragraph", text: "Finish the project by writing a short paragraph stating exactly what your filter removed, what it did not remove, and what you would need to add to make the water safe. This is the deliverable that matters most, and it is the part we look at first in submissions." },
      {
        type: "callout",
        variant: "safety",
        title: "Still not drinkable",
        text: "Two passes, three passes, or a perfectly clear result changes nothing. Bacteria and viruses are far smaller than the gaps between sand grains.",
      },
    ],

    commonMistakes: [
      { mistake: "Output is dirtier than the input", fix: "The media was not washed properly, or the charcoal was rinsed insufficiently. Rebuild with thoroughly washed media." },
      { mistake: "Water sits on top and will not flow through", fix: "Layers are in the wrong order — fine sand near the inlet clogs immediately. Rebuild coarse-to-fine along the flow path." },
      { mistake: "Sand comes through into the jar", fix: "The cloth at the neck is missing, torn, or not pushed down firmly enough." },
      { mistake: "Water channels down one side without filtering", fix: "The gravel layer on top is too thin to spread the flow, or you poured too fast in one spot. Add more gravel and pour gently across the whole surface." },
      { mistake: "Claiming the water is now safe", fix: "It is not, and this is the mistake that matters. Filtration removes particles. Making water safe requires disinfection — boiling, chlorination, or UV." },
    ],

    extensions: [
      { title: "Measure the flow-rate decay", description: "Run the same volume through ten times, timing each. Plot flow rate against run number and find where the filter becomes impractically slow. That point is its real service life.", difficulty: "intermediate" },
      { title: "Test the layers individually", description: "Build four filters, each with only one media type. Which layer is doing most of the work? The answer is usually not the one students predict.", difficulty: "intermediate" },
      { title: "Compare against boiling", description: "Research what boiling removes that filtration does not, and vice versa. Present both as a single honest comparison table with a recommendation.", difficulty: "beginner" },
      { title: "Design for a real household", description: "Scale the design for a family of four using only materials available in one local market, and cost it. What has to change when it needs to run every day rather than once?", difficulty: "advanced" },
    ],
  },

  /* ====================================================================== */
  {
    slug: "waste-bridge",
    title: "Load-bearing bridge from waste",
    summary:
      "A structure made only from packaging, loaded until it fails — with the failure predicted first.",
    trackSlug: "materials",
    difficulty: "beginner",
    estimatedMinutes: 90,
    approxCostInr: 40,
    skills: ["Structural reasoning", "Triangulation", "Prediction", "Failure analysis"],
    materialsSummary: ["Cardboard", "Newspaper", "Tape", "String", "Weights"],
    featured: false,
    order: 4,
    acceptsSubmissions: true,

    whatYouBuild:
      "A bridge spanning 40cm between two tables, built entirely from packaging waste, designed to carry as much weight as possible. Before testing, you mark on the structure where you think it will fail. Then you load it until it does.",

    whyItMatters:
      "Material properties stop being abstract the moment you have to make something out of rubbish carry a load. A sheet of newspaper is useless; a tight newspaper tube is remarkably strong. Discovering that shape often matters more than material is a genuine engineering insight, and it arrives fastest when your only material is free. Predicting the failure point before testing turns a fun activity into an actual experiment.",

    learningOutcomes: [
      "Distinguish compression and tension members in a structure you built",
      "Explain why triangulated structures resist deformation",
      "Predict a failure location and check the prediction against reality",
      "Calculate a strength-to-weight ratio and use it to compare designs",
      "Redesign in response to an observed failure rather than a guess",
    ],

    materials: [
      { name: "Cardboard sheets", quantity: "2–3", approxCostInr: 0, likelyOnHand: true },
      { name: "Newspaper", quantity: "10–15 sheets", approxCostInr: 0, likelyOnHand: true },
      { name: "Masking or cello tape", quantity: "1 roll", approxCostInr: 30, likelyOnHand: true },
      { name: "String", quantity: "2 m", approxCostInr: 10, likelyOnHand: true },
      { name: "Plastic bottles or containers", quantity: "as available", approxCostInr: 0, likelyOnHand: true },
      { name: "Weights for testing", quantity: "books, water bottles, or a bag of coins", approxCostInr: 0, likelyOnHand: true },
    ],

    tools: [
      { name: "Scissors", quantity: "1", likelyOnHand: true },
      { name: "Ruler", quantity: "1", likelyOnHand: true },
      { name: "Kitchen scale", quantity: "1", likelyOnHand: true, notes: "For weighing the bridge and the load." },
    ],

    safety: {
      level: "moderate",
      hazards: ["sharp-tools"],
      instructions: [
        "Load testing means something will collapse suddenly. Keep faces and hands clear of the structure while adding weight.",
        "Never put your hand under a loaded bridge to steady it. If it needs steadying, the test is over.",
        "Use weights that will not shatter or hurt anyone when they drop. Books and sealed water bottles are ideal; glass and metal weights are not.",
        "Test over a low table with a clear floor beneath, not over your lap.",
        "Cutting cardboard needs care. Cut away from your body, and ask an adult for help with a craft knife.",
      ],
    },

    steps: [
      {
        id: "explore",
        title: "Find out what your materials can do",
        minutes: 20,
        blocks: [
          { type: "paragraph", text: "Before designing anything, spend fifteen minutes destroying small samples. This feels like a detour and it is the most valuable part of the session." },
          {
            type: "list",
            ordered: true,
            items: [
              "Try to tear a strip of newspaper by pulling its ends apart. Note how hard it is.",
              "Stand the same strip on edge and press down. Note how easily it folds.",
              "Roll a sheet tightly into a tube and repeat both tests.",
              "Fold a piece of cardboard into a corrugated zigzag and press on it.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            title: "The insight to look for",
            text: "Flat paper is strong in tension and useless in compression. Rolled into a tube, the same paper becomes a decent compression member. You have changed the shape, not the material — and that is most of structural engineering.",
          },
        ],
      },
      {
        id: "design",
        title: "Design on paper first",
        minutes: 20,
        blocks: [
          { type: "paragraph", text: "Sketch your bridge before building. Mark every member with a C for compression or a T for tension. If you cannot tell, trace the load path: push down where the weight goes and follow where that force has to travel to reach the table edges." },
          {
            type: "callout",
            variant: "tip",
            title: "Triangles, not squares",
            text: "A square frame can be pushed sideways into a diamond without any member changing length. A triangle cannot deform without a side stretching or breaking. Every square in your design is a hinge waiting to happen.",
          },
          { type: "paragraph", text: "Decide where the weight will be applied and design for that specific case. A bridge optimised for a point load in the centre is a different shape from one optimised for a distributed load." },
        ],
      },
      {
        id: "build",
        title: "Build it and weigh it",
        minutes: 35,
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Roll newspaper tubes tightly. Loose tubes buckle at a fraction of the load.",
              "Keep compression members short — long thin members buckle sideways rather than crushing.",
              "Tape joints generously. In a structure this crude, joints fail before members do.",
              "Build the deck last, once the supporting structure holds its own shape.",
              "Weigh the finished bridge and write the number down.",
            ],
          },
          {
            type: "callout",
            variant: "tip",
            title: "Strength-to-weight is the real score",
            text: "A heavy bridge holding a lot is less impressive than a light bridge holding nearly as much. Dividing load held by bridge weight is how the comparison is actually made in engineering.",
          },
        ],
      },
      {
        id: "predict-and-test",
        title: "Predict the failure, then test to destruction",
        minutes: 15,
        safetyNote: "Keep hands and faces clear once loading begins. Something will collapse suddenly.",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Mark an X on the exact spot where you think it will fail. Do this before loading anything.",
              "Span the bridge between two tables, 40cm apart.",
              "Add weight gradually in known increments, recording the running total.",
              "Watch the structure rather than the weights. Note the first member that visibly moves.",
              "Keep loading until it fails. Record the load at failure and where it actually broke.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            title: "Let it fall",
            text: "Do not catch it. Do not reach under it. The collapse is data, and a hand under a collapsing structure is how people get hurt.",
          },
        ],
      },
    ],

    testing: [
      { type: "heading", text: "Record all four numbers" },
      {
        type: "list",
        items: [
          "Bridge mass in grams",
          "Maximum load held, in grams",
          "Strength-to-weight ratio — load divided by bridge mass",
          "Predicted failure point versus actual failure point",
        ],
      },
      { type: "paragraph", text: "The prediction comparison is the most useful line in your record. If you were right, your model of the structure was sound. If you were wrong, you have just learned something specific about where forces actually went — which is more useful than a high score." },
    ],

    commonMistakes: [
      { mistake: "It collapsed sideways rather than downwards", fix: "There is no lateral bracing. Add cross-members between the two sides so the structure cannot fold like a book." },
      { mistake: "The joints came apart before anything broke", fix: "Normal on a first build. Use more tape, and increase the contact area at each joint by flattening tube ends before taping." },
      { mistake: "A long member folded suddenly in the middle", fix: "That is buckling. Shorten the member by adding an intermediate support, or use a wider-diameter tube." },
      { mistake: "It held almost nothing despite being heavy", fix: "Material is in the wrong places. Trace the load path and check that material sits along it — mass away from the load path is dead weight." },
      { mistake: "No prediction was made before testing", fix: "Then it is a demonstration, not an experiment. Rebuild, predict in writing, and test again." },
    ],

    extensions: [
      { title: "Beat your own ratio", description: "Rebuild with the explicit goal of doubling your strength-to-weight ratio. You will have to remove material, not add it, which is a harder and more interesting problem.", difficulty: "intermediate" },
      { title: "Design for a moving load", description: "Roll a weighted toy car across the deck instead of placing a static load. Moving loads stress different members, and structures that survive static tests often fail here.", difficulty: "advanced" },
      { title: "Span further", description: "Increase the gap to 60cm with the same material budget. Work out what has to change structurally — the answer is rarely 'more of the same'.", difficulty: "intermediate" },
      { title: "Document the failure properly", description: "Film the collapse in slow motion and identify the first member that moved. Compare it against your prediction and write up what your mental model got wrong.", difficulty: "beginner" },
    ],
  },
];

export const sortedLabProjects = [...labProjects].sort((a, b) => a.order - b.order);
export const featuredLabProjects = labProjects.filter((p) => p.featured);

export function getLabProject(slug: string) {
  return labProjects.find((p) => p.slug === slug);
}

export const projectsForTrack = (trackSlug: string) =>
  sortedLabProjects.filter((p) => p.trackSlug === trackSlug);
