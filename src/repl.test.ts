import { describe, test, expect } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  // Concurrent test for add and get
  test.concurrent("should add and retrieve a cached value", async () => {
    const cache = new Cache(1000); 
    cache.add("key1", "value1");

    const result = cache.get<string>("key1");
    expect(result).toBe("value1");
  });

  // Concurrent test for expiration
  test.concurrent("should expire cached values after the interval", async () => {
    const cache = new Cache(10); // 50ms expiration
    cache.add("key2", "value2");
   setTimeout(() => {
    expect(cache.get<string>("key2")).toBeUndefined();
    }, 1000);
  });
});
