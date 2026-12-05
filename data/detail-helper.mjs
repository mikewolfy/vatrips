// Compact constructor for place detail content.
//   d(time, overview, highlights[], kids, eat, plan[])
// overview: one or two paragraphs separated by a blank line.
export const d = (time, overview, highlights, kids, eat, plan) => ({
  time,
  overview: overview.split(/\n\n+/),
  highlights,
  kids,
  eat,
  plan,
});
