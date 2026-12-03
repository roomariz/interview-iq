import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import test from "node:test";
import { stopOwnedServer } from "./browser-servers";

async function fixture(hang = false) {
  const child = spawn(process.execPath, ["--import", "tsx", "tests/fixtures/browser-process.ts", ...(hang ? ["hang"] : [])],
    { windowsHide: true, stdio: ["ignore", "ignore", "inherit", "ipc"] });
  const exited = once(child, "exit").then(([code]) => code as number | null);
  const port = await new Promise<number>((resolve, reject) => {
    const timeout = setTimeout(() => { child.kill("SIGKILL"); reject(new Error("Fixture startup timed out")); }, 5000);
    child.on("message", message => {
      if (message && typeof message === "object" && "port" in message) {
        clearTimeout(timeout); resolve(Number(message.port));
      }
    });
  });
  return { child, exited, port };
}

test("managed servers stop and release their ports without taskkill", { timeout: 10000 }, async () => {
  const owned = await fixture();
  await stopOwnedServer(owned);
  assert.equal(owned.child.exitCode, 0);
});

test("a disappeared parent triggers cooperative child cleanup", { timeout: 10000 }, async () => {
  const owned = await fixture();
  owned.child.disconnect();
  await stopOwnedServer(owned);
  assert.equal(owned.child.exitCode, 0);
});

test("hung cleanup fails visibly but force-stops only the owned child", { timeout: 10000 }, async () => {
  const owned = await fixture(true);
  await assert.rejects(stopOwnedServer(owned, 50), /did not stop/);
  assert.notEqual(owned.child.signalCode, null);
});
