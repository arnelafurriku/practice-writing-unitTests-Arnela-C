// cart.test.js
const { addItem, removeItem, getTotalItems } = require("../cart");

describe("shopping cart", () => {
  let cart;

  beforeEach(() => {
    cart = [];
  });

  test("adds a new item", () => {
    addItem(cart, "apple", 2);
    expect(cart).toEqual([{ name: "apple", quantity: 2 }]);
  });

  test("increments quantity if item exists", () => {
    addItem(cart, "apple", 2);
    addItem(cart, "apple", 3);
    expect(cart).toEqual([{ name: "apple", quantity: 5 }]);
  });

  test("removeItem deletes an existing item", () => {
    addItem(cart, "banana", 1);
    const result = removeItem(cart, "banana");
    expect(result).toBe(true);
    expect(cart).toEqual([]);
  });

  test("removeItem returns false for non-existent item", () => {
    expect(removeItem(cart, "pear")).toBe(false);
  });

  test("getTotalItems calculates total", () => {
    addItem(cart, "apple", 2);
    addItem(cart, "banana", 3);
    expect(getTotalItems(cart)).toBe(5);
  });
});
