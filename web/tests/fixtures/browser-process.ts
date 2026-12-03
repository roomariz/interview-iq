import { createServer } from "node:http";
import { browserLifecycle } from "../browser-lifecycle";
const server = createServer((_req, res) => res.end("synthetic"));
browserLifecycle(server, process.argv.includes("hang") ? () => new Promise(() => {}) : undefined);
server.once("listening", () => {
  const address = server.address();
  if (address && typeof address !== "string") process.send?.({ port: address.port });
});
server.listen(0, "127.0.0.1");
