// Test processes close cooperatively, including when their parent disappears.
import type { Server } from "node:http";
import type { Socket } from "node:net";

export function browserLifecycle(server: Server, closeApplication = async () => {}) {
  const sockets = new Set<Socket>();
  server.on("connection", socket => {
    sockets.add(socket); socket.once("close", () => sockets.delete(socket));
  });
  server.once("listening", () => process.send?.("ready"));
  let closing: Promise<void> | undefined;
  function shutdown() {
    closing ??= (async () => {
      const closed = new Promise<void>((resolve, reject) => {
        if (!server.listening) return resolve();
        server.close(error => error ? reject(error) : resolve());
      });
      for (const socket of sockets) socket.destroy();
      await Promise.all([closed, closeApplication()]);
      if (process.connected) process.disconnect?.();
    })();
    void closing.catch(() => {
      process.exitCode = 1;
      if (process.connected) process.disconnect?.();
    });
    return closing;
  }
  process.on("message", message => { if (message === "shutdown") void shutdown(); });
  process.once("disconnect", () => { void shutdown(); });
  process.once("SIGTERM", () => { void shutdown(); });
  process.once("SIGINT", () => { void shutdown(); });
}
