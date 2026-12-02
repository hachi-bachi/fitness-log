import test from "node:test";
import assert from "node:assert/strict";
import { loadFilter, saveFilter, FILTER_KEY } from "../src/preferences.js";

class MemoryStorage {
  constructor() { this.data = {}; }
  getItem(key) { return key in this.data ? this.data[key] : null; }
  setItem(key, value) { this.data[key] = String(value); }
}

class BrokenStorage {
  getItem() { throw new Error("blocked"); }
  setItem() { throw new Error("full"); }
}

test("loadFilter gives all exercises when nothing is saved", () => {
  assert.equal(loadFilter(new MemoryStorage()), "");
});

test("a saved filter is loaded back", () => {
  const storage = new MemoryStorage();
  assert.equal(saveFilter(storage, "bench press"), true);
  assert.equal(storage.data[FILTER_KEY], "bench press");
  assert.equal(loadFilter(storage), "bench press");
});

test("saving all exercises is remembered as an empty filter", () => {
  const storage = new MemoryStorage();
  saveFilter(storage, "squat");
  saveFilter(storage, "");
  assert.equal(loadFilter(storage), "");
});

test("a new storage object on the same data still sees the filter", () => {
  const storage = new MemoryStorage();
  saveFilter(storage, "squat");
  assert.equal(loadFilter(storage), "squat");
});

test("broken storage never throws: load gives all exercises and save reports failure", () => {
  const storage = new BrokenStorage();
  assert.equal(loadFilter(storage), "");
  assert.equal(saveFilter(storage, "squat"), false);
});
