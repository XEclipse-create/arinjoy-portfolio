import type { IncomingMessage, ServerResponse } from "node:http";
import { Readable } from "node:stream";
import type { ReadableStream } from "node:stream/web";
import type { Connect, Plugin } from "vite";
import { handleMcp } from "./mcp";

async function serve(req: IncomingMessage, res: ServerResponse) {
  const headers = new Headers();
  for (const [name, value] of Object.entries(req.headers)) {
    if (value !== undefined) headers.set(name, String(value));
  }
  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  const closed = new AbortController();
  res.on("close", () => closed.abort());

  const response = await handleMcp(
    new Request(`http://${req.headers.host ?? "localhost"}/api/mcp`, {
      method: req.method,
      headers,
      signal: closed.signal,
      ...(hasBody && { body: Readable.toWeb(req) as globalThis.ReadableStream, duplex: "half" }),
    })
  );

  res.writeHead(response.status, Object.fromEntries(response.headers));
  if (!response.body) {
    res.end();
    return;
  }
  Readable.fromWeb(response.body as ReadableStream)
    .on("error", () => res.destroy())
    .pipe(res);
}

/** Serves /api/mcp from `vite dev` and `vite preview`, as api/mcp.ts does on Vercel. */
export function mcpPlugin(): Plugin {
  const middleware: Connect.NextHandleFunction = (req, res, next) => {
    serve(req, res).catch(next);
  };
  return {
    name: "portfolio-mcp",
    configureServer(server) {
      server.middlewares.use("/api/mcp", middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use("/api/mcp", middleware);
    },
  };
}
