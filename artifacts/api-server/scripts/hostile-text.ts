// Free text that a visitor can type into the wizard, or plant in someone
// else's wizard through a ?config= share link. Every value contains a double
// quote, braces and angle brackets, so it is never valid to emit it verbatim
// into Astro markup, Markdown or JavaScript. `{7*6}` would render as "42" if
// it were evaluated as an Astro expression; `{dev}` would throw at runtime.
export const HOSTILE_TEXT = {
  name: `Ada "Ace" <O'Neil> {dev}`,
  role: `Engineer <b>{7*6}</b> & "ops"`,
  tagline: `I write <script>alert("x")</script> & {braces} for 'fun'.`,
  location: `Brooklyn {NY} <i>"here"</i>`,
  domain: `evil.example", vite: { x: (await import("node:fs")) }, y: "`,
  project: {
    id: "hostile-project",
    title: `Atlas {v2} <beta> "quoted"`,
    summary: `Maps <script>alert("p")</script> & {data} [click](javascript:alert(1)) for 'all'.`,
    stack: [`C++ <T>`, `{json}`],
  },
} as const;

// Decode the entities Astro, rehype and our escaping can emit, so a page can
// be compared against the literal text the user typed.
export function decodeEntities(html: string): string {
  return html.replace(
    /&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g,
    (_, e: string) => {
      if (e[0] === "#") {
        const code = e[1] === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return String.fromCodePoint(code);
      }
      return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[e] as string;
    },
  );
}
