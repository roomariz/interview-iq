import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { connect } from "node:net";
import { resolve } from "node:path";
import { createInterface } from "node:readline";
import { existsSync } from "node:fs";

type OwnedServer = { child: ChildProcess; exited: Promise<number | null>; port: number; shutdown?: () => void };
const limit = <T>(promise: Promise<T>, ms: number, message: string) => {
  let timer: ReturnType<typeof setTimeout>;
  return Promise.race([promise, new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), ms);
  })]).finally(() => clearTimeout(timer));
};
function listening(port: number) {
  return new Promise<boolean>(resolve => {
    const socket = connect({ host: "127.0.0.1", port });
    socket.once("connect", () => { socket.destroy(); resolve(true); });
    socket.once("error", () => resolve(false));
  });
}
export async function stopOwnedServer({ child, exited, port, shutdown }: OwnedServer, grace = 15000) {
  try {
    if (shutdown) shutdown();
    if (child.connected) await new Promise<void>((resolve, reject) => {
      child.send("shutdown", error => error ? reject(error) : resolve());
    });
    const code = await limit(exited, grace, `Test server ${port} did not stop`);
    if (code !== 0) throw new Error(`Test server ${port} exited unsuccessfully`);
    if (await listening(port)) throw new Error(`Test server port ${port} remains open`);
    console.log(`Test server ${port}: process exited and port closed.`);
  } catch (error) {
    // Kill only the directly owned process; report cleanup failure instead of hiding it.
    if (child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
    await limit(exited, 5000, `Owned test process ${port} could not be stopped`);
    if (await listening(port)) throw new Error(`Test port ${port} remains open after forced cleanup`);
    throw error;
  }
}
export default async function browserServers() {
  const owned: OwnedServer[] = [];
  const environment = { ...process.env, NEXT_TELEMETRY_DISABLED: "1",
    BACKEND_API_URL: "http://127.0.0.1:8001", BACKEND_API_SECRET: "local-test-auth-".repeat(3),
    BACKEND_VISITOR_SIGNING_KEY: "local-test-signing-".repeat(3), BACKEND_PROTECTION_BYPASS_SECRET: "" };
  const teardown = async () => {
    const results = await Promise.allSettled(owned.reverse().map(server => stopOwnedServer(server)));
    const failures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
    if (failures.length) throw new AggregateError(failures.map(r => r.reason), "Browser server teardown failed");
  };
  try {
    if (await listening(8002)) throw new Error("Refusing to reuse occupied test port 8002");
    const localPython = resolve(process.platform === "win32" ? "../.venv/Scripts/python.exe" : "../.venv/bin/python");
    const python = spawn(process.env.PYTHON || (existsSync(localPython) ? localPython : "python"), ["-m", "tests.browser_fastapi"], {
      cwd: resolve(".."), windowsHide: true, stdio: ["pipe", "pipe", "inherit"],
      env: { ...environment, BROWSER_API_TRACE: process.env.BROWSER_API_TRACE || resolve("../.verification-local/cleanup/acceptance/fastapi-browser.jsonl") },
    });
    const pythonExit = once(python, "exit").then(([code]) => code as number | null);
    owned.push({ child: python, exited: pythonExit, port: 8002, shutdown: () => python.stdin!.end("shutdown\n") });
    const lines = createInterface({ input: python.stdout! });
    await limit(Promise.race([new Promise<void>(resolveReady => {
      lines.on("line", line => { if (line === "ready") resolveReady(); });
    }), pythonExit.then(() => { throw new Error("FastAPI stopped before readiness"); })]), 60000, "FastAPI did not start");
    lines.close();
    for (const [entry, port] of [["tests/mock-backend.ts", 8001], ["tests/browser-frontend.ts", 3001]] as const) {
      if (await listening(port)) throw new Error(`Refusing to reuse occupied test port ${port}`);
      const child = spawn(process.execPath, ["--import", "tsx", entry], {
        cwd: process.cwd(), env: environment, windowsHide: true, stdio: ["ignore", "inherit", "inherit", "ipc"],
      });
      const exited = once(child, "exit").then(([code]) => code as number | null);
      owned.push({ child, exited, port });
      await limit(Promise.race([
        once(child, "message").then(([message]) => {
          if (message !== "ready") throw new Error(`Unexpected test server handshake on ${port}`);
        }), exited.then(() => { throw new Error(`Test server ${port} stopped before readiness`); }),
      ]), 60000, `Test server ${port} did not become ready`);
    }
    if (await listening(3002)) throw new Error("Refusing to reuse occupied test port 3002");
    const child = spawn(process.execPath, ["--import", "tsx", "tests/browser-frontend.ts"], {
      cwd: process.cwd(), windowsHide: true, stdio: ["ignore", "inherit", "inherit", "ipc"],
      env: { ...environment, BACKEND_API_URL: "http://127.0.0.1:8002", BROWSER_FRONTEND_PORT: "3002" },
    });
    const exited = once(child, "exit").then(([code]) => code as number | null);
    owned.push({ child, exited, port: 3002 });
    await limit(Promise.race([once(child, "message"), exited.then(() => {
      throw new Error("Integration frontend stopped before readiness");
    })]), 60000, "Integration frontend did not start");
    return teardown;
  } catch (error) {
    try { await teardown(); } catch (cleanupError) {
      throw new AggregateError([error, cleanupError], "Browser setup and cleanup failed");
    }
    throw error;
  }
}
