// Results & performance: how progress is reported, with example metrics.
//
// THE METRICS BELOW ARE ILLUSTRATIVE (demo: true). They show the kind of numbers a
// client report tracks; they are not Nat's results. Replace with verified, aggregated
// figures (and remove `demo`) or leave site.showDemoContent false to hide them.

export type Metric = { id: string; label: string; value: string; from?: string; to?: string; description: string; demo?: boolean; hidden?: boolean };

export const results = {
  heading: "Results you can see, in numbers you understand.",
  intro:
    "Every engagement starts with goals we agree together. Progress is reported against them in plain language: what moved, why, and what we do next.",
  demoNote: "Illustrative data. Example metrics showing how performance is reported, not real client results.",
  metrics: [
    { id: "leads", label: "Leads generated", value: "+120%", from: "35 / month", to: "77 / month", description: "Enquiries from forms, calls and messages.", demo: true },
    { id: "conversion", label: "Conversion rate", value: "4.8%", from: "2.1%", to: "4.8%", description: "Visitors who take the action you care about.", demo: true },
    { id: "revenue", label: "Revenue growth", value: "+32%", description: "Revenue attributed to marketing, compared with the same period before.", demo: true },
    { id: "cpl", label: "Cost per lead", value: "−38%", from: "$24", to: "$15", description: "What each new enquiry costs to acquire.", demo: true },
    { id: "engagement", label: "Engagement growth", value: "+85%", description: "Saves, shares, comments and replies across channels.", demo: true },
    { id: "roas", label: "Return on ad spend", value: "4.2×", description: "Revenue earned for every unit spent on ads.", demo: true },
  ] satisfies Metric[] as Metric[],
};
