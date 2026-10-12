import assert from "node:assert/strict";
import { checkItemsExist } from "../exercise4.mjs";

describe("Exercise 4 - checkItemsExist (Node assert)", function () {
 
  it("corrects the valid products from the assignment example", function () {
    const validProducts = [
   { sku: "A123", name: "Laptop" },
   { sku: "B456", name: "Mouse" },
   { sku: "C789", name: "Keyboard" }
];

  const checkProducts = checkItemsExist(validProducts, "sku");

  assert.deepStrictEqual(checkProducts([{ sku: "A123" }, { sku: "B456" }]), true
  );
  assert.deepStrictEqual(checkProducts([{ sku: "A123" }, { sku: "X999" }]), false);
  });
});
