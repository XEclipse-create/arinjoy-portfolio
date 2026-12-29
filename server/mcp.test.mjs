import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { McpToolSource } from "@tensorpass/aiconnect/mcp";
import { createServer } from "vite";

// Runs the chat's own MCP client against the endpoint the dev server exposes.
let vite;
let cacheDir;
let url;
let tools;

before(async () => {
  // A cache of its own, so a running dev server keeps its dependencies.
  cacheDir = await mkdtemp(join(tmpdir(), "portfolio-mcp-"));
  vite = await createServer({
    cacheDir,
    server: { port: 0, host: "127.0.0.1", hmr: false },
    optimizeDeps: { noDiscovery: true },
    logLevel: "error",
  });
  await vite.listen();
  url = `http://127.0.0.1:${vite.httpServer.address().port}/api/mcp`;
  tools = new McpToolSource(url, "Portfolio", { announce: false });
});

after(async () => {
  await vite?.close();
  await rm(cacheDir, { recursive: true, force: true });
});

const read = async (name, args = {}) => String(await tools.callTool(name, args));

test("lists the four read-only tools", async () => {
  const names = (await tools.listTools()).map((tool) => tool.name).sort();
  assert.deepEqual(names, [
    "get_background",
    "get_case_study",
    "get_profile",
    "list_projects",
  ]);
});

test("every listed project has a case study", async () => {
  const projects = JSON.parse(await read("list_projects"));
  assert.ok(projects.length > 0);
  for (const { id, title } of projects) {
    const study = JSON.parse(await read("get_case_study", { id }));
    assert.equal(study.title, title);
    assert.ok(study.outcome);
  }
});

test("an unknown project id names the valid ones", async () => {
  const outcome = await read("get_case_study", { id: "99" }).catch((e) => e.message);
  assert.match(outcome, /Valid ids: 01/);
});

test("answers with contact details but never the phone number", async () => {
  const profile = JSON.parse(await read("get_profile"));
  assert.ok(profile.email && profile.linkedin);
  const everything = (await read("get_profile")) + (await read("get_background"));
  assert.doesNotMatch(everything, /\+91|phone/i);
});

test("refuses an oversized body", async () => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "x".repeat(70_000) }),
  });
  assert.equal(response.status, 413);
});
