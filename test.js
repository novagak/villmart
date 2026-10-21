const cart = { total: 0, Shoes: { name: "Shoes", price: 80 } };

x = { name: "Andy", age: 15 };

if (cart[x.name]) {
  console.log("in cart");
} else {
  cart[x.name] = x;
  cart[x.name].qty = 1;
  console.log(cart);
}
