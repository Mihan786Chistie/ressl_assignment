import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "fs";

const server = new McpServer({
  name: "ressl_mcp",
  version: "1.0.0",
  capabilities: {
    tools: {},
  },
});

server.tool(
  "file-search",
  "Search keyword within a file",
  {
    keyword: z
      .string()
      .min(1, "Keyword is required")
      .max(20, "Keyword too long"),
    file: z.string().min(1, "File path is required"),
  },
  ({ keyword, file }) => {
    if (!fs.existsSync(file)) {
      throw new Error(`File not found: ${file}`);
    }
    const lines = fs.readFileSync(file, "utf-8").split("\n");
    const matches = lines.filter((line) =>
      line.toLowerCase().includes(keyword.toLowerCase())
    );
    return {
      content: [
        { type: "text", text: `'${keyword}' is found in "${matches}"` },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
