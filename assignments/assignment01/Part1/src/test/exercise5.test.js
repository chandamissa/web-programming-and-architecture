 import { expect } from "chai";
import { timeExecution } from "../exercise5.mjs";

describe("Exercise 5 - timeExecution", function () {
  it("assignment example of timeExecution function", function () {
  const obj = {
  compute(x) {
     return x * 2; 
  }
};

  timeExecution(obj, 'compute');

    expect(obj.compute(5)).to.deep.equal(10);
    expect(obj.compute(10)).to.deep.equal(20);
  });
});
