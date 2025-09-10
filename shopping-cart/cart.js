// cart.js

function addItem(cart, name, quantity) {
  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Item name must be a non-empty string");
  }
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error("Quantity must be a non-negative integer");
  }
  if (quantity === 0) return cart;

  name = name.trim();
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += quantity;
    console.log(`Updated ${name}: now has quantity ${existing.quantity}`);
  } else {
    cart.push({ name, quantity });
    console.log(`Added ${quantity} ${name}(s) to cart`);
  }
  return cart;
}

function removeItem(cart, name) {
  if (typeof name !== "string" || !name.trim()) {
    throw new Error("Item name must be a non-empty string");
  }

  const index = cart.findIndex(item => item.name === name.trim());
  if (index === -1) {
    console.log(`${name} not found in cart`);
    return false;
  }

  const removed = cart.splice(index, 1);
  console.log(`Removed ${removed[0].name} from cart`);
  return true;
}

function getTotalItems(cart) {
  const total = cart.reduce((sum, item) => {
    if (!Number.isInteger(item.quantity) || item.quantity < 0) {
      throw new Error("Invalid quantity in cart");
    }
    return sum + item.quantity;
  }, 0);

  console.log(`Total items in cart: ${total}`);
  return total;
}

module.exports = { addItem, removeItem, getTotalItems };

// Demo runner
if (require.main === module) {
  const cart = [];
  addItem(cart, "apple", 2);
  addItem(cart, "banana", 3);
  addItem(cart, "apple", 1);
  removeItem(cart, "banana");
  getTotalItems(cart);
  console.log("Final cart:", cart);
}