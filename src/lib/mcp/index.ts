import { defineMcp } from "@lovable.dev/mcp-js";
import aboutSevra from "./tools/about-sevra";
import capabilities from "./tools/capabilities";
import echo from "./tools/echo";

export default defineMcp({
  name: "sevra-mcp",
  title: "Sevra MCP",
  version: "0.1.0",
  instructions:
    "Public tools describing the Sevra crisis-communications platform. Use `about_sevra` for a product overview, `list_capabilities` for feature areas, and `echo` to verify connectivity. This server exposes only public product information — no per-user incident, asset, or social data.",
  tools: [aboutSevra, capabilities, echo],
});
