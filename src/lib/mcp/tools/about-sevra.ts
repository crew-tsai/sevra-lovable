import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "about_sevra",
  title: "About Sevra",
  description:
    "Return a short public description of Sevra — the crisis communications and incident management platform.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [
      {
        type: "text",
        text: [
          "Sevra is a crisis communications and incident management platform for aviation and other high-stakes industries.",
          "",
          "Core capabilities:",
          "- Incident intake with crisis-level classification (L0–L4) and risk scoring",
          "- AI-generated press releases, social posts, and stakeholder emails",
          "- Two-stage approval workflow (team edit/approve → admin final approval)",
          "- Distribution via email lists (with RACI responsibility matrix) and WhatsApp share",
          "- Social monitoring with AI risk analysis and auto-linking to incidents",
          "- Audit log of every change, and a configurable workflow builder",
          "- Agent Stripes — an in-app AI assistant scoped to Aurora Skylines incidents",
          "",
          "Website: https://sevra.lovable.app",
        ].join("\n"),
      },
    ],
  }),
});
