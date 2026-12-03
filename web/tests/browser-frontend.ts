// Test-only Next.js entrypoint; production entrypoints are unchanged.
import { createServer } from "node:http";
import next from "next";
import { browserLifecycle } from "./browser-lifecycle";

async function start() {
  const port = Number(process.env.BROWSER_FRONTEND_PORT || 3001);
  const app = next({ dev: false, dir: process.cwd(), hostname: "127.0.0.1", port });
  const server = createServer(app.getRequestHandler());
  let preparing: Promise<void> = Promise.resolve();
  // Own shutdown before preparation: a lost parent must never leave a later listener.
  browserLifecycle(server, async () => {
    await preparing.catch(() => {});
    await app.close();
  });
  preparing = app.prepare();
  await preparing;
  if (!process.connected) { await app.close(); return; }
  server.on("upgrade", app.getUpgradeHandler());
  server.listen(port, "127.0.0.1");
}
void start().catch(() => { process.exitCode = 1; });
