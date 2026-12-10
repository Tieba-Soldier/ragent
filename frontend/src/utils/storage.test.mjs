import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const ts = require("typescript");

function makeStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
    clear: () => values.clear()
  };
}

function loadStorage() {
  const source = readFileSync(new URL("./storage.ts", import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const localStorage = makeStorage();
  const sessionStorage = makeStorage();
  const exports = {};
  vm.runInNewContext(compiled, {
    exports,
    window: { localStorage, sessionStorage }
  });
  return { storage: exports.storage, localStorage, sessionStorage };
}

test("remembered login persists locally; unchecked login lasts only for the browser session", () => {
  const { storage, localStorage, sessionStorage } = loadStorage();
  storage.setToken("remembered", true);
  storage.setUser({ username: "old" });
  assert.equal(localStorage.getItem("ragent_token"), "remembered");

  storage.setToken("session", false);
  storage.setUser({ username: "current" });
  assert.equal(localStorage.getItem("ragent_token"), null);
  assert.equal(localStorage.getItem("ragent_user"), null);
  assert.equal(sessionStorage.getItem("ragent_token"), "session");
  assert.equal(storage.getToken(), "session");
  assert.equal(storage.getUser().username, "current");

  sessionStorage.clear();
  assert.equal(storage.getToken(), null);
  assert.equal(storage.getUser(), null);

  storage.clearAuth();
  assert.equal(storage.getToken(), null);
  assert.equal(sessionStorage.getItem("ragent_user"), null);
});
