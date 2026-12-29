import { handleMcp } from "../server/mcp.js";

/** Vercel Function that serves the portfolio's MCP server at /api/mcp. */
export const GET = handleMcp;
export const POST = handleMcp;
export const DELETE = handleMcp;
