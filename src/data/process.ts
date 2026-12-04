// How a project runs, step by step. Add, remove or reorder steps freely.
// Nat should confirm the final steps.

export const workProcess = {
  heading: "How we work together",
  intro: "A clear path from first conversation to measurable progress. Nothing starts until you have approved the scope, timeline and price.",
  steps: [
    { title: "Discovery call", description: "We talk about your business, your goals and what is getting in the way. You leave with a clearer picture, whether or not we work together." },
    { title: "Research & strategy", description: "I look at your audience, your market and your competitors, and shape the direction that gives you the best chance of results." },
    { title: "Planning & proposal", description: "You receive a proposal with the deliverables, timeline and price. You decide whether to go ahead." },
    { title: "Execution", description: "We put the plan into action: identity, content, campaigns or events, with regular check-ins along the way." },
    { title: "Reporting & optimisation", description: "We review results against the goals we agreed, keep what works and improve what doesn't." },
  ],
} as const;
