import { expect } from "chai";
import { checkItemsExist } from "../exercise4.mjs";

describe("Exercise 4 - checkItemsExist", function () {
  it("corrects the valid products from the assignment example", function () {
    const validProducts = [
   { sku: "A123", name: "Laptop" },
   { sku: "B456", name: "Mouse" },
   { sku: "C789", name: "Keyboard" }
];

  const checkProducts = checkItemsExist(validProducts, "sku");

    expect(checkProducts([{ sku: "A123" }, { sku: "B456" }])).to.deep.equal(true);
    expect(checkProducts([{ sku: "A123" }, { sku: "X999" }])).to.deep.equal(false);
  });
});
