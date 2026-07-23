import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "list_capabilities",
  title: "List Sevra capabilities",
  description:
    "List the public feature areas of the Sevra platform an assistant can talk about.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: "See structuredContent." }],
    structuredContent: {
      areas: [
        { key: "incidents", label: "Incident intake & crisis-level classification (L0–L4)" },
        { key: "assets", label: "AI-generated press releases, social posts, and emails" },
        { key: "approvals", label: "Two-stage approval flow with admin comments" },
        { key: "distribution", label: "Email lists, RACI matrix, WhatsApp share" },
        { key: "social", label: "Social monitoring with AI risk analysis" },
        { key: "workflows", label: "Custom incident workflow builder" },
        { key: "audit", label: "Immutable audit log of every change" },
        { key: "agent-stripes", label: "In-app AI assistant for Aurora Skylines" },
      ],
    },
  }),
});
