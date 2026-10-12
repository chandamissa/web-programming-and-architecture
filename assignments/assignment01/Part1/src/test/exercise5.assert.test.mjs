import assert from "node:assert/strict";
import { timeExecution } from "../exercise5.mjs";

describe("Exercise 5 - timeExecution (Node assert)", function () {
 
  it("assignment example of timeExecution function", function () {
    const obj = {
    compute(x) {
     return x * 2; 
  }
};

  timeExecution(obj, 'compute');

  assert.deepStrictEqual(obj.compute(5), 10);
  assert.deepStrictEqual(obj.compute(10), 20);
  });
});
