import assert from "node:assert/strict";
import { partitionBy } from "../exercise3.mjs";

describe("Exercise 3 - partitionBy (Node assert)", function () {
  it("corrects the numbers from the assignment example", function () {
    const numbers = [1, 2, 3, 4, 5, 6];

    const [evens, odds] = 
      partitionBy(numbers, n => n % 2 === 0);

    assert.deepStrictEqual(evens, ([2, 4, 6]));
    assert.deepStrictEqual(odds, ([1, 3, 5]));
  });

  it("corrects the users from the assignment example ", function () {
    const users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 17 },
    { name: "Charlie", age: 30 }
  ];
    const [adults, minors] = 
      partitionBy(users, u => u.age >= 18);

    assert.deepStrictEqual(adults, [
      users[0],
      users[2]
    ]);
    assert.deepStrictEqual(minors, [users[1]]);
  });
});
